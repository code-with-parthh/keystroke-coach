# TypeSense — Inspection & Priority Upgrade Plan

## 1. Project Inventory & Stack
- **Directory:** `C:\Users\parth\.gemini\antigravity\scratch\typing-coach`
- **Files:**
  - `index.html` (9.0 KB) — Single-page layout, category tabs, settings bar, custom text panel, live stats, passage display, typing textarea, results card, summary analytics, Chart.js canvases, history list, and attempt inspector modal.
  - `style.css` (12.1 KB) — Dark glassmorphism theme using `:root` CSS variables, Grid/Flexbox, `prefers-reduced-motion`, and `375px` responsive rules.
  - `app.js` (28.3 KB) — Vanilla ES6+ JavaScript containing passage bank, typing engine, timer, metrics, `localStorage` persistence, and Chart.js rendering.
  - `README.md` (1.3 KB) — Feature overview and run instructions.
  - `PLAN.md` — Project planning document.
- **Libraries:** Chart.js v4.4.7 via CDN (no other external dependencies or build tools).

---

## 2. How Calculations & Selectors Currently Work
- **Typing Engine (`handleTypingInput` in `app.js`):** Compares `typingInput.value` against `currentPassage` character-by-character, toggling `.correct`, `.wrong`, and `.current` classes on `<span>` elements.
- **Timer (`handleTypingInput`):** Starts `startTime = Date.now()` on first character and runs a `250ms` `setInterval` to update live stats and auto-finish when `selectedDuration > 0` is reached.
- **WPM (`calculateWPM`):** `Math.round((correctCharCount / 5) / (elapsedMs / 60000))`.
- **Accuracy (`calculateAccuracy`):** Currently uses `correctKeystrokes / totalKeystrokes`, which does not decrement on Backspace and returns `100%` when `totalKeystrokes === 0`.
- **Selectors:** Category tabs (`Paragraph`, `Poetry`, `Story`, `Technical`, `Custom Text`), Difficulty (`Easy`, `Medium`, `Hard`), Duration (`30s`, `60s`, `120s`, `Unlimited`), and Length (`Short`, `Medium`, `Long`).

---

## 3. Bugs & Incomplete Features Found
1. **Accuracy & Backspace:** Pressing Backspace does not remove a typed character from the accuracy/total-typed count, and `0` typed characters shows `100%` instead of `0%` (or `—`). Live `Total Typed` stat is also missing.
2. **WPM Edge Cases:** `finishAttempt` can divide by `1ms` on instant/pasted input; live WPM clamps to `1000ms` instead of handling `elapsedMs === 0` cleanly.
3. **Category & Length Content:** `PASSAGE_BANK` only has short 1-sentence samples (~15–22 words), and `applyPassageLength` simply slices to 12 words or repeats the same sentence. It does not meet the required word/line counts or preserve line breaks (`\n`) for Poetry/Technical/Paragraph/Story.
4. **Custom Text:** Missing optional title input and live word count.

---

## 4. Priority Plan (Files to Modify: `index.html`, `style.css`, `app.js`, `README.md`)
1. **Priority 1 — Fix WPM, Accuracy & Core Metrics:**
   - Make `Accuracy = (correctChars / totalAttemptedChars) * 100` using current typed characters so Backspace removes typed characters consistently; show `0%` when nothing is typed.
   - Add `Total Typed` to live stats and results; guard `elapsedMs <= 0` -> `0` WPM.
   - Test with manual scenarios (perfect typing, mistakes, backspace corrections, stopping partway, timer running out).
2. **Priority 2 — Original Category & Length Content:**
   - Replace `PASSAGE_BANK` with original, non-repeating passages for `Paragraph`, `Poetry`, `Story`, and `Technical` across `Easy`, `Medium`, `Hard` and `Short`, `Medium`, `Long` word/line targets.
   - Preserve line breaks (`\n` / `\n\n`) in `.passage` (`white-space: pre-wrap`) and handle `Enter` / newline matching cleanly in the typing engine.
3. **Priority 3 — Custom Text Title & Live Word Count:**
   - Add an optional title field and live word counter to `#custom-text-panel`, and record custom titles in history.
4. **Priority 4 — Polish & Verification:**
   - Verify `:root` palette, neon/glass typing effects, charts, history persistence, `375px` layout, and zero console errors.
