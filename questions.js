// Life Science Showdown — questions. Used by both the server and the browser.
// In each item the FIRST choice is correct; buildQuestions() shuffles positions with a fixed seed.
const QBANK = [
  // ---------- Scientific Method ----------
  { t: 'Scientific Method', q: 'What is a hypothesis?', c: ['A testable prediction', 'The final answer to an experiment', 'A list of lab materials', 'A graph of the results'], why: 'A hypothesis is a testable prediction, often written “If… then… because…”.' },
  { t: 'Scientific Method', q: '“If I give a plant more water, then it will grow taller.” What is this?', c: ['A hypothesis', 'A conclusion', 'A control group', 'An observation'], why: 'It is an If… then… prediction that can be tested, so it is a hypothesis.' },
  { t: 'Scientific Method', q: 'What is the independent variable (IV)?', c: ['The ONE thing the scientist changes', 'The thing that is measured', 'Things kept the same', 'The normal group'], why: 'The IV is what the scientist changes on purpose. It goes on the x-axis.' },
  { t: 'Scientific Method', q: 'A student tests how the amount of sunlight affects plant height. What is the IV?', c: ['Amount of sunlight', 'Plant height', 'Type of pot', 'The student'], why: 'Sunlight is what the student changes. “How does ___ (IV) affect ___ (DV)?”' },
  { t: 'Scientific Method', q: 'Same experiment: sunlight and plant height. What is the dependent variable (DV)?', c: ['Plant height', 'Amount of sunlight', 'Amount of water', 'Type of soil'], why: 'The DV is what is measured: plant height. It goes on the y-axis.' },
  { t: 'Scientific Method', q: 'What is a control group?', c: ['The normal group that does NOT get the IV', 'The group that gets the most IV', 'The variable that is measured', 'The hypothesis'], why: 'The control group is used to compare. It does not get the thing being tested.' },
  { t: 'Scientific Method', q: 'Plant A gets fertilizer. Plant B gets NO fertilizer. Plant B is the…', c: ['Control group', 'Independent variable', 'Dependent variable', 'Hypothesis'], why: 'Plant B does not get the IV (fertilizer), so it is the control group.' },
  { t: 'Scientific Method', q: 'Testing fertilizer on plant growth: which should be kept the SAME (a constant)?', c: ['Amount of water', 'Amount of fertilizer', 'Plant height', 'The results'], why: 'Constants are kept the same in every group, like water, light, and pot size.' },
  { t: 'Scientific Method', q: 'Which is a TESTABLE question?', c: ['How does temperature affect how fast yeast makes gas?', 'Which flower is the prettiest?', 'Are dogs better than cats?', 'What is your favorite plant?'], why: 'A testable question names something to change and something to measure.' },
  { t: 'Scientific Method', q: 'Why do scientists repeat trials?', c: ['To make the results more reliable', 'To change the IV', 'Because the first trial is always wrong', 'To use up materials'], why: 'Repeated trials (and a large sample) make results more reliable.' },

  // ---------- Cells ----------
  { t: 'Cells', q: 'Which organelle is the control center and holds the DNA?', c: ['Nucleus', 'Ribosome', 'Vacuole', 'Cell wall'], why: 'The nucleus holds DNA and controls the cell’s activities.' },
  { t: 'Cells', q: 'What is the job of the mitochondria?', c: ['Release energy (ATP) from food', 'Make food from sunlight', 'Store water', 'Protect the cell with a wall'], why: 'Mitochondria do cellular respiration and make ATP.' },
  { t: 'Cells', q: 'Muscle cells use LOTS of energy. Which organelle would they have MANY of?', c: ['Mitochondria', 'Chloroplasts', 'Cell walls', 'Vacuoles'], why: 'More energy needed → more mitochondria to make ATP.' },
  { t: 'Cells', q: 'What happens in the chloroplast?', c: ['Photosynthesis', 'Cellular respiration', 'Making proteins', 'Storing DNA'], why: 'Chloroplasts capture light and make glucose: photosynthesis.' },
  { t: 'Cells', q: 'A leaf cell is green and captures sunlight. Which organelle does this?', c: ['Chloroplast', 'Nucleus', 'Mitochondria', 'Cell membrane'], why: 'Chloroplasts contain green chlorophyll that captures light.' },
  { t: 'Cells', q: 'What is the job of the cell membrane?', c: ['Controls what goes in and out of the cell', 'Makes proteins', 'Makes food', 'Stores DNA'], why: 'The cell membrane is the “gatekeeper” of the cell.' },
  { t: 'Cells', q: 'Which organelle makes proteins?', c: ['Ribosome', 'Vacuole', 'Cell wall', 'Chloroplast'], why: 'Ribosomes build proteins.' },
  { t: 'Cells', q: 'Which is found in PLANT cells but NOT in animal cells?', c: ['Cell wall', 'Nucleus', 'Cell membrane', 'Mitochondria'], why: 'Plant cells have a cell wall, chloroplasts, and a large vacuole.' },
  { t: 'Cells', q: 'Which is found in BOTH plant and animal cells?', c: ['Mitochondria', 'Chloroplast', 'Cell wall', 'Large central vacuole'], why: 'Both plants and animals need energy, so both have mitochondria.' },
  { t: 'Cells', q: 'A cell has a cell wall, chloroplasts, and a large vacuole. It most likely came from a…', c: ['Plant', 'Human', 'Dog', 'Fish'], why: 'Those three parts are only in plant cells.' },
  { t: 'Cells', q: 'A plant wilts when it does not get water. Which organelle lost water?', c: ['Vacuole', 'Nucleus', 'Ribosome', 'Mitochondria'], why: 'The large central vacuole stores water and keeps the plant firm.' },

  // ---------- Photosynthesis & Respiration ----------
  { t: 'Photosynthesis & Respiration', q: 'What goes INTO the chloroplast for photosynthesis?', c: ['Carbon dioxide + water + light', 'Glucose + oxygen', 'ATP + heat', 'Carbon dioxide only'], why: 'CO₂ + H₂O + light → glucose + O₂.' },
  { t: 'Photosynthesis & Respiration', q: 'What comes OUT of photosynthesis?', c: ['Glucose + oxygen', 'Carbon dioxide + water', 'ATP + heat', 'Light + water'], why: 'Photosynthesis makes glucose (food) and releases oxygen.' },
  { t: 'Photosynthesis & Respiration', q: 'What goes INTO the mitochondria for cellular respiration?', c: ['Glucose + oxygen', 'Carbon dioxide + water', 'Light + water', 'ATP + light'], why: 'Glucose + O₂ → CO₂ + H₂O + ATP.' },
  { t: 'Photosynthesis & Respiration', q: 'What comes OUT of cellular respiration?', c: ['Carbon dioxide + water + ATP', 'Glucose + oxygen', 'Light + glucose', 'Oxygen only'], why: 'Respiration releases energy as ATP, plus CO₂ and water.' },
  { t: 'Photosynthesis & Respiration', q: 'Which gas do plants TAKE IN for photosynthesis?', c: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Helium'], why: 'Plants take in CO₂ through their leaves.' },
  { t: 'Photosynthesis & Respiration', q: 'An Elodea plant under a lamp makes tiny bubbles. What gas is in the bubbles?', c: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Water vapor'], why: 'Photosynthesis releases oxygen. Bubbles = evidence of photosynthesis.' },
  { t: 'Photosynthesis & Respiration', q: 'Do plants do cellular respiration?', c: ['Yes — all living things need ATP', 'No — only animals do', 'Only plants without leaves', 'Only in the winter'], why: 'Plants do BOTH photosynthesis and cellular respiration.' },
  { t: 'Photosynthesis & Respiration', q: 'You breathe faster when you run because your muscles need more…', c: ['Oxygen for cellular respiration', 'Carbon dioxide', 'Sunlight', 'Chloroplasts'], why: 'More activity → more ATP needed → more respiration → more O₂.' },
  { t: 'Photosynthesis & Respiration', q: 'Photosynthesis changes light energy into…', c: ['Chemical energy in glucose', 'Heat energy', 'Sound energy', 'Electrical energy'], why: 'Light energy is stored as chemical energy in glucose.' },

  // ---------- Ecology (Unit 3, Sections 1–5) ----------
  { t: 'Ecology', q: 'What does BIOTIC mean?', c: ['Living or once living', 'Never living', 'Made by humans', 'Found only in water'], why: 'Bio = life. Biotic factors are living or once-living.' },
  { t: 'Ecology', q: 'Which of these is ABIOTIC?', c: ['Sunlight', 'A dead log', 'A mushroom', 'Bacteria'], why: 'Sunlight was never alive. A dead log was once living, so it is biotic!' },
  { t: 'Ecology', q: 'All the elk living in Yellowstone make up a…', c: ['Population', 'Community', 'Ecosystem', 'Organism'], why: 'A population is all the members of ONE species in an area.' },
  { t: 'Ecology', q: 'A pond’s fish, frogs, algae, water, mud, and sunlight together are a(n)…', c: ['Ecosystem', 'Population', 'Organism', 'Community'], why: 'Living things + non-living factors = an ecosystem.' },
  { t: 'Ecology', q: 'Which order goes from SMALLEST to LARGEST?', c: ['Organism → population → community → ecosystem', 'Population → organism → ecosystem → community', 'Ecosystem → community → population → organism', 'Community → organism → population → ecosystem'], why: '“Only Penguins Can Eat”: Organism, Population, Community, Ecosystem.' },
  { t: 'Ecology', q: 'In mutualism (+ / +)…', c: ['Both organisms benefit', 'One benefits, one is harmed', 'One benefits, one is not affected', 'Both are harmed'], why: 'MUTUAL = both win, like a bee and a flower.' },
  { t: 'Ecology', q: 'A tick feeding on a deer’s blood is an example of…', c: ['Parasitism', 'Mutualism', 'Commensalism', 'Competition'], why: 'The tick benefits and the deer is harmed: parasitism (+ / −).' },
  { t: 'Ecology', q: 'Two wolf packs hunt the SAME elk herd. This is…', c: ['Competition', 'Mutualism', 'Commensalism', 'Parasitism'], why: 'Both need the same limited resource: competition (− / −).' },
  { t: 'Ecology', q: 'On a predator–prey graph, which population usually peaks FIRST?', c: ['The prey', 'The predator', 'Both at the same time', 'Neither one'], why: 'Prey increase first, then predators increase because they have more food.' },
  { t: 'Ecology', q: 'What is carrying capacity?', c: ['The largest population an area can support over time', 'The number of predators', 'How fast a population grows', 'An abiotic factor'], why: 'Like a bus with 40 seats: it can only carry 40 people.' },
  { t: 'Ecology', q: 'On a population graph, the carrying capacity is where the line…', c: ['Levels off', 'Starts', 'Drops to zero', 'Is steepest'], why: 'Find where the line flattens out (the S-curve).' },
  { t: 'Ecology', q: 'Which is a LIMITING FACTOR for a deer population?', c: ['Amount of food', 'The color of the deer', 'The year', 'The name of the park'], why: 'Food, water, space, shelter, predators, and disease limit growth.' },
  { t: 'Ecology', q: 'In “grass → elk → wolf”, what do the arrows show?', c: ['The flow of energy', 'Who is bigger', 'The flow of water', 'What eats what, backwards'], why: 'Arrows show energy flow. They point to the EATER.' },
  { t: 'Ecology', q: 'Grass makes its own food using sunlight. Grass is a…', c: ['Producer', 'Consumer', 'Decomposer', 'Carnivore'], why: 'Producers make their own food by photosynthesis.' },
  { t: 'Ecology', q: 'Mushrooms that break down a dead log are…', c: ['Decomposers', 'Producers', 'Herbivores', 'Carnivores'], why: 'Decomposers break down dead things and recycle nutrients.' },
  { t: 'Ecology', q: 'Producers have 10,000 kcal of energy. About how much reaches the primary consumers?', c: ['1,000 kcal', '10,000 kcal', '100 kcal', '100,000 kcal'], why: '10% rule: divide by 10 for each step up.' },
  { t: 'Ecology', q: 'Grass has 20,000 kcal. In grass → elk → wolf, about how much reaches the wolf?', c: ['200 kcal', '2,000 kcal', '20 kcal', '20,000 kcal'], why: '20,000 ÷ 10 = 2,000 (elk) ÷ 10 = 200 (wolf).' },
  { t: 'Ecology', q: 'Most of the energy that is NOT passed up a food chain is lost as…', c: ['Heat', 'Light', 'Water', 'Soil'], why: 'About 90% is used for life processes and lost as heat.' },
];

// Card practice: the first 4 questions teach students how to turn their cards. No points.
const PRACTICE = ['A','B','C','D'].map((L, i) => ({
  t: 'Card practice', practice: true,
  q: `Card test ${i + 1}: Turn your card so the ${L} side is at the TOP, then hold it up.`,
  c: ['A', 'B', 'C', 'D'].map(x => x === L ? `Turn to ${L}!` : '—'),
  ans: i,
  why: `Look for your picture: a ✓ means your card read ${L}. No ✓? Check which letter is at the top and try again.`,
}));

function buildQuestions() {
  // Balanced answer positions: each of A–D is correct about equally often, in a fixed mixed-up order.
  let seed = 9;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pos = QBANK.map((_, i) => i % 4);
  for (let k = pos.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [pos[k], pos[j]] = [pos[j], pos[k]]; }
  const bank = QBANK.map((it, i) => {
    const wrong = it.c.slice(1);
    for (let k = wrong.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [wrong[k], wrong[j]] = [wrong[j], wrong[k]]; }
    const c = [...wrong]; c.splice(pos[i], 0, it.c[0]);
    return { id: 'q' + i, t: it.t, q: it.q, why: it.why, c, ans: pos[i] };
  });
  const prac = PRACTICE.map((p, i) => ({ id: 'p' + i, ...p }));
  return { bank, practice: prac, all: [...prac, ...bank] };
}

const STUDENTS = [[1, 'Ben Arama'], [2, 'Ben Carye'], [3, 'Joyce Chehebar'], [4, 'Eli Bendayan'], [5, 'Jacob Fields'],
  [6, 'Zourie Halabi'], [7, 'Raymond Matalon'], [8, 'Neil Saadia'], [9, 'Emerson Shemia'], [10, 'Michael Tebele']];

const SHARED = { QBANK, buildQuestions, STUDENTS, TOPICS: ['Scientific Method', 'Cells', 'Photosynthesis & Respiration', 'Ecology'] };
if (typeof window !== 'undefined') window.SHOWDOWN = SHARED;
if (typeof module !== 'undefined') module.exports = SHARED;
