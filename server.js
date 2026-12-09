// Life Science Showdown — game server
// One server runs the game: it keeps the score, the timer, and the student photos,
// and passes scanned answers from the phones to the projector in real time.
const express = require('express');
const http = require('http');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { WebSocketServer } = require('ws');
// Files can sit in a "public" folder or right next to server.js — either upload layout works.
const findFile = name => [path.join(__dirname, 'public', name), path.join(__dirname, name)].find(f => fs.existsSync(f));
const missing = ['questions.js', 'cv.js', 'aruco.js', 'app.html', 'login.html'].filter(n => !findFile(n));
if (missing.length) { console.error('MISSING FILES — upload these to GitHub next to server.js: ' + missing.join(', ')); process.exit(1); }
const { buildQuestions, STUDENTS, TOPICS } = require(findFile('questions.js'));

const PORT = process.env.PORT || 3000;
const PASSWORDS = { game: process.env.GAME_PASSWORD || '', scanner: process.env.SCANNER_PASSWORD || '' };
const DATA_DIR = process.env.RAILWAY_VOLUME_MOUNT_PATH || path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'game.json');
const Q = buildQuestions();
const QMAP = Object.fromEntries(Q.all.map(q => [q.id, q]));
const LET = ['A', 'B', 'C', 'D'];
const KEYS = STUDENTS.map(([n]) => 's' + n);

/* ---------------- saved game ---------------- */
let G = freshGame();
function freshGame(avatars) {
  return {
    state: { phase: 'lobby', round: Date.now(), list: [], idx: 0, dur: 30, startAt: 0 },
    answers: { lobby: {} },
    scores: { total: {}, streak: {}, last: {}, prevRank: {}, scored: '' },
    avatars: avatars || {},
  };
}
try { if (fs.existsSync(DATA_FILE)) G = { ...freshGame(), ...JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')) }; } catch (e) { console.error('Could not read saved game, starting fresh.', e.message); }
let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { fs.mkdirSync(DATA_DIR, { recursive: true }); fs.writeFileSync(DATA_FILE + '.tmp', JSON.stringify(G)); fs.renameSync(DATA_FILE + '.tmp', DATA_FILE); }
    catch (e) { console.error('Save failed', e.message); }
  }, 500);
}

/* ---------------- logins ---------------- */
const sessions = new Map(); // token -> { role, exp }
const SESSION_MS = 14 * 60 * 60 * 1000;
function cookies(req) {
  const out = {}; (req.headers.cookie || '').split(';').forEach(p => { const i = p.indexOf('='); if (i > 0) out[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim()); });
  return out;
}
function sessionOf(req) {
  const t = cookies(req).lss; const s = t && sessions.get(t);
  if (!s || s.exp < Date.now()) return null;
  return s;
}
function samePassword(a, b) {
  const x = crypto.createHash('sha256').update(String(a)).digest(), y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '50kb' }));

app.get('/', (req, res) => res.sendFile(findFile('login.html')));
app.get('/health', (req, res) => res.send('ok'));
const tries = new Map();
app.post('/api/login', (req, res) => {
  const ip = req.ip || 'x'; const t = tries.get(ip) || { n: 0, at: Date.now() };
  if (Date.now() - t.at > 10 * 60 * 1000) { t.n = 0; t.at = Date.now(); }
  if (t.n >= 20) return res.status(429).json({ error: 'Too many tries. Wait 10 minutes.' });
  const role = req.body && req.body.role, pw = req.body && req.body.password;
  if (!['game', 'scanner'].includes(role)) return res.status(400).json({ error: 'Choose a job for this device.' });
  if (!PASSWORDS[role]) return res.status(503).json({ error: `The ${role === 'game' ? 'GAME_PASSWORD' : 'SCANNER_PASSWORD'} variable is not set on the server yet.` });
  if (!samePassword(pw || '', PASSWORDS[role])) { t.n++; tries.set(ip, t); return res.status(401).json({ error: 'That password is not right.' }); }
  const token = crypto.randomBytes(24).toString('hex');
  sessions.set(token, { role, exp: Date.now() + SESSION_MS });
  res.setHeader('Set-Cookie', `lss=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_MS / 1000}${req.secure ? '; Secure' : ''}`);
  res.json({ ok: true, go: role === 'game' ? '/game' : '/scan' });
});
app.post('/api/logout', (req, res) => { const t = cookies(req).lss; if (t) sessions.delete(t); res.setHeader('Set-Cookie', 'lss=; Path=/; Max-Age=0'); res.json({ ok: true }); });

// Everything below needs a login.
app.use((req, res, next) => {
  const s = sessionOf(req);
  if (!s) return req.accepts('html') ? res.redirect('/?next=' + encodeURIComponent(req.path)) : res.status(401).end();
  req.role = s.role; next();
});
app.get('/api/me', (req, res) => res.json({ role: req.role }));
app.get(['/game', '/scan'], (req, res) => res.sendFile(findFile('app.html')));
['questions.js', 'cv.js', 'aruco.js'].forEach(n => app.get('/' + n, (req, res) => res.type('application/javascript').sendFile(findFile(n))));

/* ---------------- game rules ---------------- */
const curKey = () => (G.state.phase === 'lobby' ? 'lobby' : 'q' + G.state.idx);
const curQ = () => QMAP[G.state.list[G.state.idx]];
function rankMap(total) {
  const r = {}; KEYS.map(k => ({ k, p: total[k] || 0 })).sort((a, b) => b.p - a.p).forEach((x, i) => (r[x.k] = i + 1)); return r;
}
function openQuestion(idx) {
  G.answers['q' + idx] = {};
  G.state = { ...G.state, phase: 'question', idx, startAt: Date.now() };
  allSince = 0;
}
function reveal() {
  if (G.state.phase !== 'question') return;
  const q = curQ(); const ans = G.answers[curKey()] || {};
  const key = G.state.round + '_' + G.state.idx;
  const sc = G.scores;
  if (sc.scored !== key) {
    sc.prevRank = Object.values(sc.total).some(v => v > 0) ? rankMap(sc.total) : {};
    sc.last = {};
    KEYS.forEach(k => {
      const a = LET.includes(ans[k]) ? ans[k] : null; const ok = a === LET[q.ans];
      if (q.practice) { sc.last[k] = { a, ok, pts: 0 }; return; }
      const streak = sc.streak[k] || 0; const pts = ok ? 1000 + Math.min(streak, 5) * 100 : 0;
      sc.total[k] = (sc.total[k] || 0) + pts; sc.streak[k] = ok ? streak + 1 : 0; sc.last[k] = { a, ok, pts };
    });
    sc.scored = key;
  }
  G.state = { ...G.state, phase: 'reveal' };
}
function action(a, data) {
  const st = G.state;
  if (a === 'start' && st.phase === 'lobby') {
    const topics = new Set(Array.isArray(data.topics) ? data.topics.filter(t => TOPICS.includes(t)) : TOPICS);
    const list = [...(data.practice ? Q.practice.map(q => q.id) : []), ...Q.bank.filter(q => topics.has(q.t)).map(q => q.id)];
    if (!list.length) return;
    G.scores = { total: {}, streak: {}, last: {}, prevRank: {}, scored: '' };
    G.state = { ...st, list, dur: [20, 30, 45, 60].includes(+data.dur) ? +data.dur : 30 };
    openQuestion(0);
  } else if (a === 'reveal') reveal();
  else if (a === 'next') {
    if (st.phase === 'question') reveal();
    else if (st.phase === 'reveal') {
      // after a practice question, skip the leaderboard (nobody has points yet)
      if (curQ().practice && st.idx + 1 < st.list.length) openQuestion(st.idx + 1);
      else G.state = { ...st, phase: 'board' };
    } else if (st.phase === 'board') {
      if (st.idx + 1 >= st.list.length) G.state = { ...st, phase: 'end' };
      else openQuestion(st.idx + 1);
    } else if (st.phase === 'end') G = freshGame(G.avatars);
  } else if (a === 'addTime' && st.phase === 'question') G.state = { ...st, startAt: st.startAt + 10000 };
  else if (a === 'end') G = freshGame(G.avatars);
  else if (a === 'clearPhotos') { G.avatars = {}; broadcastAvatars(); }
  else return;
  save(); broadcast();
}

/* ---------------- live connections ---------------- */
const server = http.createServer(app);
const wss = new WebSocketServer({ noServer: true, maxPayload: 400 * 1024 });
server.on('upgrade', (req, socket, head) => {
  const s = sessionOf(req);
  if (!s || !req.url.startsWith('/ws')) { socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n'); socket.destroy(); return; }
  wss.handleUpgrade(req, socket, head, ws => { ws.role = s.role; wss.emit('connection', ws); });
});
function snapshot() {
  return JSON.stringify({ type: 'state', state: G.state, answers: G.answers[curKey()] || {}, scores: G.scores, serverNow: Date.now() });
}
function broadcast() { const m = snapshot(); wss.clients.forEach(c => c.readyState === 1 && c.send(m)); }
function broadcastAvatars() { const m = JSON.stringify({ type: 'avatars', avatars: G.avatars }); wss.clients.forEach(c => c.readyState === 1 && c.send(m)); }
const IMG = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;

wss.on('connection', ws => {
  ws.send(snapshot()); ws.send(JSON.stringify({ type: 'avatars', avatars: G.avatars }));
  ws.on('message', raw => {
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || typeof m !== 'object') return;
    if (m.type === 'action' && ws.role === 'game') return action(String(m.action), m.data || {});
    if (m.type === 'answer' && m.patch && typeof m.patch === 'object') {
      if (!['lobby', 'question'].includes(G.state.phase)) return;
      const cur = G.answers[curKey()] || (G.answers[curKey()] = {});
      let changed = false;
      for (const [k, v] of Object.entries(m.patch)) {
        if (!KEYS.includes(k)) continue;
        if (v === '' ) { if (k in cur) { delete cur[k]; changed = true; } }
        else if (LET.includes(v) && cur[k] !== v) { cur[k] = v; changed = true; }
      }
      if (changed) { save(); broadcast(); }
      return;
    }
    if (m.type === 'avatar' && KEYS.includes(m.key)) {
      if (m.img === null) delete G.avatars[m.key];
      else if (typeof m.img === 'string' && m.img.length < 300000 && IMG.test(m.img)) G.avatars[m.key] = m.img;
      else return;
      save(); broadcastAvatars();
    }
  });
});

// Timer: reveal when time runs out, or 1.5 s after every student has answered.
let allSince = 0;
setInterval(() => {
  if (G.state.phase !== 'question') return;
  const now = Date.now(); const ans = G.answers[curKey()] || {};
  const all = KEYS.every(k => LET.includes(ans[k]));
  allSince = all ? (allSince || now) : 0;
  if (now >= G.state.startAt + G.state.dur * 1000 || (allSince && now - allSince > 1500)) { reveal(); save(); broadcast(); }
}, 250);
setInterval(() => { const now = Date.now(); for (const [t, s] of sessions) if (s.exp < now) sessions.delete(t); }, 60 * 60 * 1000);

server.listen(PORT, () => {
  console.log(`Life Science Showdown is running on port ${PORT}`);
  if (!PASSWORDS.game || !PASSWORDS.scanner) console.log('Reminder: set GAME_PASSWORD and SCANNER_PASSWORD in Railway Variables.');
});
