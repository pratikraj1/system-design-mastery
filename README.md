# System Design Mastery

A free study app that helps you get good at **system design interviews**. It runs on your own computer, in your web browser. No account, no sign-up, no internet needed once it is running.

> **New to this?** *System design* means planning how a big software product (like Twitter, WhatsApp or YouTube) should be built so it still works when millions of people use it. Interviews at many tech companies test this skill. This app lets you learn it step by step.

---

## What you can do in the app

| Page | What it is | Good for |
|---|---|---|
| **Dashboard** (`/`) | Your home page: progress, streak, quick links | Seeing what to do next |
| **Topics** (`/topics`) | 18 short lessons, e.g. *CAP Theorem*, *Caching*, *Database Sharding*, *Design: URL Shortener* | Learning the ideas |
| **Flashcards** (`/flashcards`) | 20 question/answer cards you flip and mark right or wrong | Remembering what you learned |
| **Challenges** (`/challenges`) | 5 design problems with a timer, hints, a sample solution outline and a checklist of what interviewers look for | Practising a real problem |
| **Mock Interview** (`/practice`) | A 45-minute interview simulation (e.g. *Design a Video Streaming Platform*). Interviewer questions appear one at a time | Getting ready for the real thing |

Each topic and card is tagged so you can tell what you are looking at:

- **Category:** High-Level Design (the big picture), Low-Level Design (classes and code structure), Distributed Systems (many computers working together), Architecture Patterns (proven ways to organize a system)
- **Difficulty:** beginner, intermediate or advanced

### A good way to use it
1. Open **Topics** and read the *beginner* ones first (start with *CAP Theorem*). Mark each one complete when you are done.
2. Test yourself with **Flashcards**.
3. Try one **Challenge**: read the prompt, set the timer, sketch your answer on paper, then compare it with the solution outline.
4. When you feel ready, do a **Mock Interview** and answer each question out loud.
5. Come back daily. The app tracks your streak.

---

## Run it on your computer

### 1. Install what you need (one time)
- **Node.js** version 20 or newer. Download it from <https://nodejs.org> (choose the "LTS" button). Check it worked by opening a terminal and typing `node --version`.
- **Git**, only if you want to download the project with `git clone`.

> **What is a terminal?** On Mac, open the app called *Terminal*. On Windows, open *PowerShell*. You type the commands below there and press Enter.

### 2. Get the project
```bash
git clone <this-repository-url>
cd system-design-mastery
```
(If you already have the folder, just `cd` into it.)

### 3. Install the project's building blocks
```bash
npm install
```
This downloads the libraries the app needs. It can take a minute or two. Use `bun install` instead if you prefer [Bun](https://bun.sh).

### 4. Start the app
```bash
npm run dev
```
Wait until you see a line saying the app is *Ready*, then open **<http://localhost:3000>** in your browser.

To stop it, go back to the terminal and press `Ctrl + C`.

---

## Your progress and privacy

- Your progress (completed topics, flashcard scores, challenge attempts, streak) is saved **in your own browser** (its *localStorage*, under the key `sdm-progress`).
- Nothing is sent to a server, and there are no accounts.
- Because of this, progress is **per browser and per computer**. Clearing your browser data, using a private window, or switching browsers starts you from zero.

---

## Other commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the app for everyday use. It refreshes when you edit files |
| `npm run build` | Make an optimized production version |
| `npm start` | Run the production version (run `npm run build` first) |
| `npm run lint` | Check the code for common mistakes |

---

## How the project is organized

```
system-design-mastery/
├── src/
│   ├── app/                 # The pages (one folder per page)
│   │   ├── page.tsx         # Dashboard
│   │   ├── topics/          # Topic list + a page for each topic
│   │   ├── flashcards/      # Flashcards
│   │   ├── challenges/      # Challenge list + a page for each challenge
│   │   └── practice/        # Mock interview
│   ├── components/          # Small reusable pieces (navigation bar, badges)
│   ├── data/topics.ts       # ALL the learning content lives here
│   └── lib/progress.ts      # Saves and loads your progress in the browser
├── public/                  # Images and icons
└── package.json             # Project settings and the commands above
```

Built with [Next.js](https://nextjs.org) (a web framework), [React](https://react.dev), [TypeScript](https://www.typescriptlang.org) and [Tailwind CSS](https://tailwindcss.com).

---

## Add or change content

You do not need to understand the whole app to add a lesson. Open **`src/data/topics.ts`**. It holds three lists:

- `topics`: the lessons
- `challenges`: the timed design problems
- `flashcards`: the question/answer cards

To add a topic, copy an existing entry and edit it:

```ts
{
  id: "my-new-topic",            // unique, lowercase, dashes (it becomes part of the URL)
  title: "My New Topic",
  category: "distributed",       // "hld" | "lld" | "distributed" | "patterns"
  difficulty: "beginner",        // "beginner" | "intermediate" | "advanced"
  description: "One or two sentences explaining it.",
  keyPoints: ["Main idea 1", "Main idea 2"],
  realWorldExamples: ["Which real product uses this"],
  interviewTips: ["What to say in an interview"],
},
```

Save the file and the page updates by itself. The mock interviews are written directly in `src/app/practice/page.tsx`.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `npm: command not found` | Node.js is not installed. See step 1 |
| `node --version` shows a number below 20 | Install a newer Node.js |
| "Port 3000 is already in use" | Another app is using it. Stop it, or run `npm run dev -- -p 3001` and open <http://localhost:3001> |
| The page is blank or looks broken | Stop the app (`Ctrl + C`), run `npm install` again, then `npm run dev` |
| My progress disappeared | Progress lives in your browser. See *Your progress and privacy* |

---

## Contributing

Ideas are welcome: more topics, flashcards and challenges, or clearer explanations. Edit `src/data/topics.ts`, run `npm run lint` and `npm run build` to make sure nothing broke, then open a pull request.
