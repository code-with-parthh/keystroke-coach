# Typing Coach with Error Analytics

A calm, single-page typing practice web app built with plain **HTML**, **CSS**, and **JavaScript** (no frameworks or build tools).

## Features
- **Random Practice Passages:** Picks 1 of 3 short passages on load or when clicking **Try again**.
- **Instant Letter Marking:** Correct letters turn green, wrong letters turn red, and a visible cursor tracks your current position. Backspace works naturally.
- **Results Summary:** Shows speed (WPM), accuracy (%), and longest mistake-free streak.
- **History & Progress Chart:** Saves each attempt in `localStorage` (newest first) and displays a bar chart of your last 10 WPM scores.
- **Top 5 Mistyped Letters:** Aggregates per-letter mistakes across all saved attempts so you know which keys to practice.
- **Dark, Responsive UI:** Designed for both `375px` mobile screens and desktop.

## How to Run
1. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari).
2. Start typing in the text box below the passage.
3. Click **Try again** for a new passage, or **Clear history** to reset saved attempts.
