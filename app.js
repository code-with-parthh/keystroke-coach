// Typing Coach with Error Analytics
// All application logic lives here in small, readable functions.

const STORAGE_KEY = "typing_coach_history";

// 3 short practice passages
const PASSAGES = [
  "Practice makes progress. Keep your eyes on the screen and let your fingers find each key with a steady rhythm.",
  "Small daily habits build lasting skills. Focus on accuracy first, and typing speed will naturally follow over time.",
  "Clean code is easy to read and simple to maintain. Write small functions, name them clearly, and test your work."
];

// DOM elements
const passageDisplay = document.getElementById("passage-display");
const typingInput = document.getElementById("typing-input");
const tryAgainBtn = document.getElementById("try-again-btn");
const resultsSection = document.getElementById("results-section");
const resultWpm = document.getElementById("result-wpm");
const resultAccuracy = document.getElementById("result-accuracy");
const resultStreak = document.getElementById("result-streak");
const mistakeList = document.getElementById("mistake-list");
const wpmChart = document.getElementById("wpm-chart");
const historyList = document.getElementById("history-list");
const clearHistoryBtn = document.getElementById("clear-history-btn");

// App state
let currentPassage = "";
let startTime = null;

/**
 * Pick one passage at random from PASSAGES.
 */
function pickRandomPassage() {
  const index = Math.floor(Math.random() * PASSAGES.length);
  return PASSAGES[index];
}

/**
 * Render each character of the passage as its own <span>
 * so we can color it green, red, or show the cursor.
 */
function renderPassage(text) {
  passageDisplay.innerHTML = "";
  for (let i = 0; i < text.length; i++) {
    const span = document.createElement("span");
    span.textContent = text[i];
    if (i === 0) {
      span.classList.add("current");
    }
    passageDisplay.appendChild(span);
  }
}

/**
 * Calculate Words Per Minute (standard: 5 characters = 1 word).
 */
function calculateWPM(charCount, elapsedMs) {
  if (elapsedMs <= 0 || charCount <= 0) return 0;
  const minutes = elapsedMs / 60000;
  return Math.round((charCount / 5) / minutes);
}

/**
 * Calculate accuracy percentage (0 to 100).
 */
function calculateAccuracy(correctCount, totalTyped) {
  if (totalTyped <= 0) return 0;
  return Math.round((correctCount / totalTyped) * 100);
}

/**
 * Find the longest run of consecutive correct characters.
 */
function calculateLongestStreak(passage, typed) {
  let currentStreak = 0;
  let longestStreak = 0;
  const length = Math.min(passage.length, typed.length);

  for (let i = 0; i < length; i++) {
    if (typed[i] === passage[i]) {
      currentStreak++;
      if (currentStreak > longestStreak) {
        longestStreak = currentStreak;
      }
    } else {
      currentStreak = 0;
    }
  }
  return longestStreak;
}

/**
 * Count how many times each expected character was mistyped.
 */
function collectMistakes(passage, typed) {
  const mistakes = {};
  const length = Math.min(passage.length, typed.length);

  for (let i = 0; i < length; i++) {
    if (typed[i] !== passage[i]) {
      const expected = passage[i] === " " ? "Space" : passage[i].toLowerCase();
      mistakes[expected] = (mistakes[expected] || 0) + 1;
    }
  }
  return mistakes;
}

/**
 * Safely load saved attempts from localStorage.
 * Returns an empty array if storage is empty or corrupted.
 */
function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn("Could not read history from localStorage:", error);
    return [];
  }
}

/**
 * Save a new attempt at the front of the history list (most recent first).
 */
function saveAttempt(attempt) {
  const history = loadHistory();
  history.unshift(attempt);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (error) {
    console.warn("Could not save history to localStorage:", error);
  }
}

/**
 * Aggregate per-letter mistakes across all attempts and return the top N.
 */
function getTopMistakes(history, limit = 5) {
  const totals = {};
  for (const attempt of history) {
    if (!attempt.mistakes) continue;
    for (const [letter, count] of Object.entries(attempt.mistakes)) {
      totals[letter] = (totals[letter] || 0) + count;
    }
  }

  return Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}

/**
 * Render the Top 5 Most-Mistyped Letters list.
 */
function renderTopMistakes(history) {
  const top = getTopMistakes(history, 5);
  mistakeList.innerHTML = "";

  if (top.length === 0) {
    mistakeList.innerHTML = '<li class="muted-text">No mistakes recorded yet.</li>';
    return;
  }

  for (const [letter, count] of top) {
    const li = document.createElement("li");
    li.className = "mistake-item";
    li.innerHTML = `<span class="mistake-key">${letter}</span><span class="mistake-count">${count}x</span>`;
    mistakeList.appendChild(li);
  }
}

/**
 * Render a simple bar chart for the last 10 WPM scores.
 */
function renderWpmChart(history) {
  wpmChart.innerHTML = "";
  const recent = history.slice(0, 10).reverse();

  if (recent.length === 0) {
    wpmChart.innerHTML = '<p class="muted-text">No scores yet.</p>';
    return;
  }

  const maxWpm = Math.max(...recent.map((item) => item.wpm), 1);

  for (const item of recent) {
    const heightPercent = Math.max(10, Math.round((item.wpm / maxWpm) * 100));
    const barWrapper = document.createElement("div");
    barWrapper.className = "wpm-bar-wrapper";
    barWrapper.innerHTML = `
      <span class="wpm-bar-label">${item.wpm}</span>
      <div class="wpm-bar" style="height: ${heightPercent}%" title="${item.wpm} WPM"></div>
    `;
    wpmChart.appendChild(barWrapper);
  }
}

/**
 * Render the past attempts list (most recent first).
 */
function renderHistory(history) {
  historyList.innerHTML = "";

  if (history.length === 0) {
    historyList.innerHTML = '<li class="muted-text">Complete a passage to see your history.</li>';
    return;
  }

  for (const item of history) {
    const li = document.createElement("li");
    li.className = "history-item";
    const dateStr = new Date(item.date).toLocaleString([], {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
    li.innerHTML = `
      <span class="history-date">${dateStr}</span>
      <span class="history-stats">${item.wpm} WPM · ${item.accuracy}% · Streak ${item.streak}</span>
    `;
    historyList.appendChild(li);
  }
}

/**
 * Refresh all analytics and history panels from localStorage.
 */
function refreshAnalytics() {
  const history = loadHistory();
  renderTopMistakes(history);
  renderWpmChart(history);
  renderHistory(history);
}

/**
 * Clear all saved history after user confirmation.
 */
function clearHistory() {
  if (!confirm("Clear all saved typing history?")) return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn("Could not clear localStorage:", error);
  }
  refreshAnalytics();
}

/**
 * Compare what the user typed so far against the passage
 * and update each character's class (correct, wrong, current).
 */
function handleTypingInput() {
  const typed = typingInput.value;

  // Start the timer on the very first character typed
  if (startTime === null && typed.length > 0) {
    startTime = Date.now();
  }

  const spans = passageDisplay.querySelectorAll("span");
  let correctCount = 0;

  for (let i = 0; i < spans.length; i++) {
    const span = spans[i];
    span.classList.remove("correct", "wrong", "current");

    if (i < typed.length) {
      if (typed[i] === currentPassage[i]) {
        span.classList.add("correct");
        correctCount++;
      } else {
        span.classList.add("wrong");
      }
    } else if (i === typed.length) {
      span.classList.add("current");
    }
  }

  // Finish the attempt once the user reaches the end of the passage
  if (typed.length >= currentPassage.length) {
    finishAttempt(typed, correctCount);
  }
}

/**
 * Compute final metrics, save the attempt, and update the UI.
 */
function finishAttempt(typed, correctCount) {
  const elapsedMs = Date.now() - (startTime || Date.now());
  const wpm = calculateWPM(currentPassage.length, elapsedMs);
  const accuracy = calculateAccuracy(correctCount, currentPassage.length);
  const streak = calculateLongestStreak(currentPassage, typed);
  const mistakes = collectMistakes(currentPassage, typed);

  resultWpm.textContent = `${wpm} WPM`;
  resultAccuracy.textContent = `${accuracy}%`;
  resultStreak.textContent = `${streak}`;
  resultsSection.classList.remove("hidden");

  typingInput.disabled = true;

  saveAttempt({
    date: new Date().toISOString(),
    wpm,
    accuracy,
    streak,
    mistakes
  });
  refreshAnalytics();
}

/**
 * Reset the practice area with a new random passage.
 */
function resetPractice() {
  currentPassage = pickRandomPassage();
  startTime = null;
  renderPassage(currentPassage);
  resultsSection.classList.add("hidden");
  typingInput.value = "";
  typingInput.disabled = false;
  typingInput.focus();
}

// Event listeners
typingInput.addEventListener("input", handleTypingInput);
tryAgainBtn.addEventListener("click", resetPractice);
clearHistoryBtn.addEventListener("click", clearHistory);

// Start the app
resetPractice();
refreshAnalytics();
