# Life Science Showdown: setup guide

A classroom game show. Students hold up printed answer cards, assistants' phones read the cards with the live camera, and the projector shows the questions, a green check under each student who has answered, and a leaderboard.

You will put it online once (about 15–20 minutes). After that you just open your link.

---

## What you need

- This folder, unzipped.
- A free **GitHub** account (github.com). It stores the game's files.
- A **Railway** account (railway.com). It runs the game. Sign up with your GitHub account. Railway is a paid service after its trial, so check railway.com/pricing first.
- The printed answer cards (`Answer_Cards_Unit_Review_Game.pdf`).

---

## Step 1: Put the files on GitHub

1. Sign in to github.com and click **New** (or the **+** in the top right, then **New repository**).
2. Name it `life-science-showdown`. Choose **Private**. Click **Create repository**.
3. On the next page, click the link **uploading an existing file**.
4. Open the unzipped folder on your computer. Select all the files inside it (`server.js`, `package.json`, `package-lock.json`, `README.md`, `app.html`, `login.html`, `questions.js`, `cv.js`, `aruco.js`) and drag them into the GitHub page.
5. Wait for the files to finish uploading, then click **Commit changes**.

Check: your repository should list all 9 files. (Older copies with a `public` folder also work.)

## Step 2: Create the game on Railway

1. Go to railway.com and log in with GitHub.
2. Click **New Project**, then **Deploy from GitHub repo**.
3. If Railway asks, allow it to see your GitHub repositories, then pick `life-science-showdown`.
4. Click **Add Variables** (or open the service's **Variables** tab) and add these two:

   | Variable name | What to type |
   |---|---|
   | `GAME_PASSWORD` | a password for the projector laptop (only you know it) |
   | `SCANNER_PASSWORD` | a different password for the assistants' phones |

5. Click **Deploy**. Wait until the deployment says it is active (a minute or two).

## Step 3: Get your link

1. Click your service, open the **Settings** tab, and find **Networking**.
2. Click **Generate Domain**. Railway gives you a link like `https://life-science-showdown-production.up.railway.app`.
3. Save this link. It is your game.

## Step 4: Play

- **Projector laptop:** open your link, choose **Game screen**, type the `GAME_PASSWORD`.
- **Assistant phones:** open your link, choose **Scanner**, type the `SCANNER_PASSWORD`, then tap **Start camera** and allow the camera.
  Tip: send the assistants `your-link/?role=scanner` so Scanner is already picked.
- **Student photos (once):** on a phone, tap **Student photos**, tap a name, take the picture. It becomes their avatar.
- **Check-in:** on the lobby screen, students hold up their cards. Avatars turn green as each card is read.
- **Start game:** pick topics and the timer, keep **Start with 4 card-practice questions** checked, and click **Start game**.

### The card practice round (first 4 questions, no points)

- Card test 1 asks everyone to show **A**, test 2 **B**, test 3 **C**, test 4 **D**.
- When the answer is shown, each student gets a **green ✓** if the card read the right letter, or an **orange !** if it read a different letter. That tells you exactly who is holding the card the wrong way.
- The leaderboard is skipped during practice. Scoring starts with the first real question.

### Scoring

- Correct answer: **1,000 points**.
- Streak bonus: **+100** for each correct answer in a row before this one (up to +500).
- The answer is revealed when the timer ends or 1.5 seconds after all 10 students have answered.

### Keyboard (projector)

- **Space**, **Enter**, or **→** moves to the next step.

---

## Tips for good scanning

- Assistants stand at the front, phone held sideways, and slowly pan across the room.
- The whole black square must be visible: no fingers over it.
- A card counts after it is seen twice in a row, so turning the card does not send a wrong answer by accident.
- If a phone camera will not start, use **Take a photo instead**, or tap a student to enter the answer by hand.

## If something goes wrong

- **“The GAME_PASSWORD variable is not set”**: add the variables in Railway (Step 2.4), then redeploy.
- **Phone says the camera is blocked**: in the phone's settings, allow camera access for the browser, then reload the page.
- **“Reconnecting…” at the top**: the device lost Wi-Fi for a moment. It reconnects by itself and the game keeps going.
- **Start over**: click **End game** twice on the projector. Student photos are kept.

## Keeping student photos after updates (optional)

The game saves photos and the current game in a file on the server. If Railway restarts the server from scratch (for example after you change a variable), that file can be lost and you would retake the photos. To keep it permanently, add a **Volume** to the service in Railway and set its mount path to `/data`. The game finds it automatically.

## Changing questions

Questions are in `questions.js`. Each question lists the correct answer **first**; the game mixes up the order. Edit the file on GitHub (pencil icon) and commit. Railway redeploys by itself.

## Privacy

- Only people with a password can open the game.
- Student photos are stored only on your Railway server. Use **Clear all photos** in the lobby to delete them.
