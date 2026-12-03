# Online Quiz Management System

A simple multiple-choice quiz web application built with **React**, **Vite** and **Tailwind CSS**
as part of the GIT Mini Project. The project is also used to demonstrate a real Git workflow
(branching, merging, history filtering, blame and contributor statistics).

## Features
- Displays multiple-choice questions one at a time
- Accepts the student's answer and gives instant feedback
- Calculates the score automatically
- Displays the final result with a performance message
- Progressive hints (up to 3 attempts) and an explanation for every question

## Getting started
```bash
npm install
npm run dev      # start development server
npm run build    # production build into dist/
```

## Project structure
```
src/
├── App.jsx                  # quiz logic and main screen
├── main.jsx                 # React entry point
├── index.css                # Tailwind + animations
├── data/questions.js        # question bank
└── components/
    ├── Background.jsx       # starfield and floating doodles
    └── ResultScreen.jsx     # final score screen
```

## Git workflow used
1. `main` holds stable code; new work is done on feature branches (e.g. `feature/hints-and-explanations`).
2. Branches are merged into `main` with `git merge --no-ff` to keep history visible.
3. History is explored with `git log --author`, `--since/--until`, `git shortlog -sne --all`,
   `git blame` and `git log -- <file>`.
