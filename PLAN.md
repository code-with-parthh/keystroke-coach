# Typing Coach with Error Analytics — Project Plan

## Goal
Build a calm, single-page typing practice web app using only plain **HTML**, **CSS**, and **JavaScript** (no frameworks or build tools). The app measures typing speed (WPM), accuracy, longest mistake-free streak, and tracks which letters you mistype most often across sessions.

## File Structure
- `index.html` — Page structure: passage display, typing input, results summary, history panel, and top mistyped letters.
- `style.css` — Dark theme styling using CSS variables, readable typography (20px+ passage text), and responsive layout for mobile (375px) and desktop.
- `app.js` — All application logic in small, commented functions.
- `README.md` — How to run, features, and project overview.
- `PLAN.md` — This step-by-step plan.

---

## Milestones

### Milestone 1: Project Structure & Plan
- Create `PLAN.md`, `index.html`, `style.css`, and `app.js` starter files.
- Initialize a Git repository and make the first commit: `"Add project structure and plan"`.

### Milestone 2: Passage Display & Instant Letter Marking
- Hardcode 3 short practice passages in `app.js` and pick one at random on load (and on "Try again").
- Render each character of the passage inside its own `<span>` so we can style it individually.
- Listen to `input` events on the typing box:
  - Mark correct characters green (`--correct`).
  - Mark wrong characters red (`--wrong`).
  - Show a visible cursor on the current character.
  - Support Backspace naturally (since we compare the input box value against the passage).
- Commit: `"Add passage display and letter marking"`.

### Milestone 3: Results Metrics
- Start a timer on the user's first keystroke.
- When the user finishes typing the passage:
  - **WPM (Words Per Minute)**: `(characters / 5) / minutesElapsed`
  - **Accuracy (%)**: `(correctCharacters / totalTypedCharacters) * 100`
  - **Longest Streak**: Longest run of consecutive correct characters without a mistake.
- Display the results summary and a "Try again" button.
- Test the WPM, accuracy, and streak calculation functions with manual examples.
- Commit: `"Add results metrics"`.

### Milestone 4: History Storage & Mistake Analytics
- Save each completed attempt to `localStorage` (date, WPM, accuracy, longest streak, and per-letter mistake counts).
- Wrap `localStorage` reads in `try/catch` so empty or corrupted data never breaks the app.
- Display a **History** panel (most recent first) with a simple WPM progress bar chart for the last 10 attempts.
- Display the **Top 5 Most-Mistyped Letters** aggregated across all saved attempts.
- Add a **"Clear history"** button with a confirmation prompt (`confirm()`).
- Commit: `"Add history storage and mistake analytics"`.

### Milestone 5: Dark UI & Responsive Layout
- Apply the dark theme CSS variables in `:root`:
  - `--bg: #0f1115`, `--surface: #181b22`, `--text: #e6e8ee`, `--muted: #8a90a0`, `--correct: #3ddc97`, `--wrong: #ff5c7a`, `--accent: #7c5cff`
- Ensure passage text is at least `20px`, calm, and free of distracting animations.
- Make the layout responsive for both `375px` mobile screens and desktop.
- Commit: `"Add dark UI and responsive layout"`.

### Milestone 6: Documentation
- Write `README.md` with setup instructions, features, and demo notes.
- Commit: `"Add README"`.
