# Quiz Master

An interactive quiz app built with React (Vite), `useState` and `useEffect`.
No backend is used. Quiz history, theme and sound settings are saved in `localStorage`.

## Requirements
- Node.js 18 or newer (download from https://nodejs.org)

## Install and run
1. Open a terminal in the `quiz-master` folder.
2. Install the packages:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm run dev
   ```
4. Open the address shown in the terminal (usually http://localhost:5173).

## Build for production
```
npm run build
npm run preview
```

## Features
- 6 categories with 10 questions each (questions and answer options are shuffled every time)
- 30-second timer per question, auto-moves to the next question when time is up
- Submit an answer to lock it, then see the explanation
- Result page with score ring, pass/fail (50% to pass) and full answer review
- Quiz history with Clear History
- Dark/light mode, sound toggle, responsive navbar, leave-quiz confirmation

## How the hooks are used
- `useState`: current question, selected answers, locked answers, timer, quiz result, page/status, theme, sound and history
- `useEffect`: countdown timer with cleanup, saving to localStorage, warning before closing the tab

## Folder structure
```
quiz-master/
  public/favicon.svg
  src/
    components/  Navbar, Home, CategoryCard, Quiz, Question, Timer, ProgressBar, Result, History
    data/questions.js
    sound.js     (small Web Audio sound effects)
    App.jsx  main.jsx  App.css  index.css
  index.html  package.json  vite.config.js  README.md
```
