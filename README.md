# TypeSense — Smart Typing Coach & Error Analytics

A calm, dark-glassmorphism typing practice & analytics web app built with plain **HTML**, **CSS**, and **JavaScript** (plus **Chart.js** via CDN for progress charts).

## Features
- **Practice Categories:** Paragraph, Poetry, Story, Technical, and Custom Text.
- **Pre-Start Settings:** Choose Difficulty (`Easy`, `Medium`, `Hard`), Duration (`30s`, `60s`, `120s`, `Unlimited`), and Passage Length (`Short`, `Medium`, `Long`).
- **Instant Letter Marking:** Correct letters turn green, wrong letters turn red, and a purple/cyan highlight marks your current character. Backspace works naturally.
- **Live Typing Stats:** Real-time WPM, Accuracy %, Correct/Incorrect counts, Remaining Time, and Current Streak.
- **Results & Comparison:** Shows WPM, Accuracy, Longest Streak, and delta badges comparing your latest attempt against the previous one.
- **Analytics & Chart.js Graphs:** Overall summary metrics, horizontal Top 5 Most-Mistyped Letters chart, plus WPM Over Time, Accuracy Over Time, and Consistency Across Attempts charts.
- **Attempt History Inspector:** Saves every attempt to `localStorage` (newest first). Click any attempt to inspect full details.

## How to Run
1. Open `index.html` in a browser or serve the folder locally (e.g., `python -m http.server 8080`).
2. Pick a category and settings, then start typing.
