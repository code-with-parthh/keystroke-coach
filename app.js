// Typing Coach with Error Analytics
// All application logic lives here in small, readable functions.

const STORAGE_KEY = "typing_coach_history";

// Local sample passages organized by category and difficulty
const PASSAGE_BANK = {
  Paragraph: {
    Easy: [
      "Practice makes progress. Keep your eyes on the screen and let your fingers find each key with a steady rhythm.",
      "Small daily habits build lasting skills. Focus on accuracy first, and typing speed will naturally follow over time."
    ],
    Medium: [
      "Consistent effort turns awkward motions into effortless muscle memory. Slow down whenever errors start to appear, then build pace gradually.",
      "Good posture and relaxed wrists help you type longer without strain. Keep both hands balanced near the home row."
    ],
    Hard: [
      "Precision under pressure separates seasoned typists from hurried amateurs: rhythmic cadence, minimal backtracking, and deliberate finger placement yield remarkable velocity.",
      "Deliberate practice requires honest feedback; tracking recurring keystroke slips exposes subtle habits that otherwise persist unnoticed."
    ]
  },
  Poetry: {
    Easy: [
      "Two roads diverged in a yellow wood, and sorry I could not travel both and be one traveler, long I stood.",
      "Hope is the thing with feathers that perches in the soul, and sings the tune without the words, and never stops at all."
    ],
    Medium: [
      "I wandered lonely as a cloud that floats on high o'er vales and hills, when all at once I saw a crowd of golden daffodils.",
      "The woods are lovely, dark and deep, but I have promises to keep, and miles to go before I sleep."
    ],
    Hard: [
      "Do not go gentle into that good night; old age should burn and rave at close of day; rage, rage against the dying of the light.",
      "Because I could not stop for Death, He kindly stopped for me; the carriage held but just ourselves and Immortality."
    ]
  },
  Story: {
    Easy: [
      "The lighthouse keeper climbed the spiral stairs as thunder rolled across the bay, carrying a brass lantern in his hand.",
      "Every morning at six, the baker unlocked the wooden door, letting the warm scent of fresh sourdough drift down the street."
    ],
    Medium: [
      "Maya opened the dusty attic trunk and found a folded map inked in silver, pointing toward an island no modern chart had ever named.",
      "When the train pulled into the quiet mountain station, snow was already dusting the iron roof and the empty wooden benches."
    ],
    Hard: [
      "Beneath the observatory dome, gears whirred in measured synchronization while the astronomer logged celestial coordinates into her leather-bound ledger.",
      "Across the rain-slicked cobblestones, the courier darted between shuttered market stalls, clutching a wax-sealed dispatch against his coat."
    ]
  },
  Technical: {
    Easy: [
      "Clean code is easy to read and simple to maintain. Write small functions, name them clearly, and test your work.",
      "Save your changes often and write short commit messages that explain why a change was made."
    ],
    Medium: [
      "A pure function always returns the same output for the same input and avoids mutating shared application state.",
      "When debugging network requests, inspect status codes, headers, and response payloads before changing client logic."
    ],
    Hard: [
      "Asynchronous pipelines require careful error propagation, idempotent retries, and bounded concurrency to prevent cascading timeouts under heavy load.",
      "Wrapping localStorage reads inside try/catch blocks prevents malformed JSON payloads from crashing client-side initialization."
    ]
  }
};

// DOM elements
const categoryButtons = document.querySelectorAll(".tab-btn");
const difficultySelect = document.getElementById("difficulty-select");
const durationSelect = document.getElementById("duration-select");
const lengthSelect = document.getElementById("length-select");
const lengthSettingGroup = document.getElementById("length-setting-group");
const customTextPanel = document.getElementById("custom-text-panel");
const customTextInput = document.getElementById("custom-text-input");
const useCustomTextBtn = document.getElementById("use-custom-text-btn");
const customTextHint = document.getElementById("custom-text-hint");
const passageDisplay = document.getElementById("passage-display");
const typingInput = document.getElementById("typing-input");
const tryAgainBtn = document.getElementById("try-again-btn");
const liveWpmEl = document.getElementById("live-wpm");
const liveAccuracyEl = document.getElementById("live-accuracy");
const liveCorrectEl = document.getElementById("live-correct");
const liveIncorrectEl = document.getElementById("live-incorrect");
const liveTotalEl = document.getElementById("live-total");
const liveTimeEl = document.getElementById("live-time");
const liveStreakEl = document.getElementById("live-streak");
const resultsSection = document.getElementById("results-section");
const resultWpm = document.getElementById("result-wpm");
const resultAccuracy = document.getElementById("result-accuracy");
const resultStreak = document.getElementById("result-streak");
const resultComparison = document.getElementById("result-comparison");
const mistakeList = document.getElementById("mistake-list");
const wpmChart = document.getElementById("wpm-chart");
const historyList = document.getElementById("history-list");
const clearHistoryBtn = document.getElementById("clear-history-btn");
const attemptModal = document.getElementById("attempt-modal");
const modalBody = document.getElementById("modal-body");
const closeModalBtn = document.getElementById("close-modal-btn");
const statAvgWpm = document.getElementById("stat-avg-wpm");
const statBestWpm = document.getElementById("stat-best-wpm");
const statAvgAcc = document.getElementById("stat-avg-acc");
const statSessions = document.getElementById("stat-sessions");
const statChars = document.getElementById("stat-chars");
const statBestStreak = document.getElementById("stat-best-streak");
const wpmLineCanvas = document.getElementById("wpm-line-chart");
const accuracyLineCanvas = document.getElementById("accuracy-line-chart");
const consistencyCanvas = document.getElementById("consistency-chart");

// Chart.js instances (destroyed before re-rendering)
let wpmChartInstance = null;
let accuracyChartInstance = null;
let consistencyChartInstance = null;

// App state
let currentCategory = "Paragraph";
let selectedDifficulty = "Medium";
let selectedDuration = 0; // seconds (0 = Unlimited)
let selectedLength = "Medium";
let customPassageText = "Paste your own text in Custom Text mode to practice anything you want.";
let currentPassage = "";
let startTime = null;
let liveTimerId = null;
let isFinished = false;
let previousTypedLength = 0;
let totalKeystrokes = 0;
let correctKeystrokes = 0;
let currentStreak = 0;
let longestStreak = 0;
let sessionMistakes = {};

/**
 * Adjust passage length (Short, Medium, Long) for standard categories.
 */
function applyPassageLength(text, lengthMode) {
  const words = text.split(" ");
  if (lengthMode === "Short") {
    return words.slice(0, Math.min(12, words.length)).join(" ");
  }
  if (lengthMode === "Long") {
    // Repeat with a space if needed so Long mode gives a fuller practice run
    return words.length < 28 ? `${text} ${text}` : text;
  }
  return text;
}

/**
 * Pick one passage at random from the active category and difficulty.
 */
function pickRandomPassage() {
  if (currentCategory === "Custom Text") {
    return customPassageText;
  }
  const categoryGroup = PASSAGE_BANK[currentCategory] || PASSAGE_BANK.Paragraph;
  const list = categoryGroup[selectedDifficulty] || categoryGroup.Medium;
  const index = Math.floor(Math.random() * list.length);
  return applyPassageLength(list[index], selectedLength);
}

/**
 * Switch the active practice category and load a matching passage.
 */
function selectCategory(category) {
  currentCategory = category;
  categoryButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });
  const isCustom = category === "Custom Text";
  lengthSettingGroup.classList.toggle("hidden", isCustom);
  customTextPanel.classList.toggle("hidden", !isCustom);
  resetPractice();
}

/**
 * Load user-pasted text into Custom Text mode and start practicing it.
 */
function applyCustomText() {
  const cleaned = customTextInput.value.replace(/\s+/g, " ").trim();
  if (!cleaned) {
    customTextHint.textContent = "Please paste or type at least a few words first.";
    return;
  }
  customTextHint.textContent = "Custom passage loaded!";
  customPassageText = cleaned;
  resetPractice();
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
 * Calculate Net Words Per Minute using correct characters (5 chars = 1 word).
 * Never returns NaN or Infinity; returns 0 if elapsedMs <= 0.
 */
function calculateWPM(correctCharCount, elapsedMs) {
  if (!Number.isFinite(elapsedMs) || elapsedMs <= 0 || !Number.isFinite(correctCharCount) || correctCharCount <= 0) {
    return 0;
  }
  const minutes = elapsedMs / 60000;
  const wpm = Math.round((correctCharCount / 5) / minutes);
  return Number.isFinite(wpm) ? wpm : 0;
}

/**
 * Calculate accuracy percentage (0 to 100).
 * Returns 0 when nothing has been typed yet.
 */
function calculateAccuracy(correctCount, totalTyped) {
  if (!Number.isFinite(totalTyped) || totalTyped <= 0) return 0;
  const pct = Math.round((correctCount / totalTyped) * 100);
  return Math.max(0, Math.min(100, pct));
}

/**
 * Compute longest mistake-free streak from the currently typed text.
 * Backspace naturally updates the streak because it compares current typed chars.
 */
function computeStreakFromTyped(passage, typed) {
  let current = 0;
  let longest = 0;
  const limit = Math.min(typed.length, passage.length);
  for (let i = 0; i < limit; i++) {
    if (typed[i] === passage[i]) {
      current++;
      if (current > longest) longest = current;
    } else {
      current = 0;
    }
  }
  return { current, longest };
}

/**
 * Update the live speed, accuracy, correct/incorrect/total counts, remaining time, and streak.
 */
function updateLiveStats(correctCount, incorrectCount = 0) {
  const totalAttempted = correctCount + incorrectCount;
  const elapsedMs = startTime ? Date.now() - startTime : 0;
  const liveWpm = elapsedMs > 0 ? calculateWPM(correctCount, elapsedMs) : 0;
  const liveAccuracy = calculateAccuracy(correctCount, totalAttempted);

  liveWpmEl.textContent = `${liveWpm} WPM`;
  liveAccuracyEl.textContent = `${liveAccuracy}%`;
  liveCorrectEl.textContent = `${correctCount}`;
  liveIncorrectEl.textContent = `${incorrectCount}`;
  liveTotalEl.textContent = `${totalAttempted}`;
  liveStreakEl.textContent = `${currentStreak}`;

  if (selectedDuration > 0) {
    const remaining = Math.max(0, Math.ceil(selectedDuration - elapsedMs / 1000));
    liveTimeEl.textContent = `${remaining}s`;
  } else {
    liveTimeEl.textContent = "∞";
  }
}

/**
 * Count currently correct and incorrect characters in the passage.
 */
function countCurrentMatches(typed) {
  let correct = 0;
  let incorrect = 0;
  const limit = Math.min(typed.length, currentPassage.length);
  for (let i = 0; i < limit; i++) {
    if (typed[i] === currentPassage[i]) {
      correct++;
    } else {
      incorrect++;
    }
  }
  return { correct, incorrect };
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
 * Render the Top 5 Most-Mistyped Letters as a horizontal bar chart.
 */
function renderTopMistakes(history) {
  const top = getTopMistakes(history, 5);
  mistakeList.innerHTML = "";

  if (top.length === 0) {
    mistakeList.innerHTML = '<li class="muted-text">No mistakes recorded yet.</li>';
    return;
  }

  const maxCount = top[0][1] || 1;
  for (const [letter, count] of top) {
    const widthPercent = Math.max(8, Math.round((count / maxCount) * 100));
    const li = document.createElement("li");
    li.className = "mistake-item";
    li.innerHTML = `
      <span class="mistake-key">${letter}</span>
      <div class="mistake-bar-track" aria-hidden="true">
        <div class="mistake-bar-fill" style="width: ${widthPercent}%"></div>
      </div>
      <span class="mistake-count">${count}x</span>
    `;
    mistakeList.appendChild(li);
  }
}

/**
 * Compute and render overall summary stats from all saved attempts.
 */
function renderSummaryStats(history) {
  if (history.length === 0) {
    statAvgWpm.textContent = "0";
    statBestWpm.textContent = "0";
    statAvgAcc.textContent = "0%";
    statSessions.textContent = "0";
    statChars.textContent = "0";
    statBestStreak.textContent = "0";
    return;
  }

  let totalWpm = 0;
  let bestWpm = 0;
  let totalAcc = 0;
  let totalChars = 0;
  let bestStreak = 0;

  for (const item of history) {
    totalWpm += item.wpm || 0;
    if ((item.wpm || 0) > bestWpm) bestWpm = item.wpm;
    totalAcc += item.accuracy || 0;
    if ((item.streak || 0) > bestStreak) bestStreak = item.streak;
    if (typeof item.correctCount === "number" || typeof item.incorrectCount === "number") {
      totalChars += (item.correctCount || 0) + (item.incorrectCount || 0);
    }
  }

  statAvgWpm.textContent = `${Math.round(totalWpm / history.length)}`;
  statBestWpm.textContent = `${bestWpm}`;
  statAvgAcc.textContent = `${Math.round(totalAcc / history.length)}%`;
  statSessions.textContent = `${history.length}`;
  statChars.textContent = `${totalChars}`;
  statBestStreak.textContent = `${bestStreak}`;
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
 * Open the Attempt Inspector modal with full details for one saved attempt.
 */
function openAttemptModal(item) {
  const dateStr = new Date(item.date).toLocaleString();
  const category = item.category || "Paragraph";
  const correct = typeof item.correctCount === "number" ? item.correctCount : "—";
  const incorrect = typeof item.incorrectCount === "number" ? item.incorrectCount : "—";
  const duration = typeof item.duration === "number" ? `${item.duration}s` : "—";

  const mistakeEntries = item.mistakes ? Object.entries(item.mistakes).sort((a, b) => b[1] - a[1]) : [];
  const mistakesHtml = mistakeEntries.length
    ? mistakeEntries.map(([k, v]) => `<span class="mistake-chip">${k}: ${v}x</span>`).join("")
    : '<span class="muted-text">No mistakes in this attempt!</span>';

  modalBody.innerHTML = `
    <p class="history-date">${dateStr} · <strong>${category}</strong></p>
    <div class="modal-grid">
      <div class="metric"><span class="metric-label">WPM</span><span class="metric-value">${item.wpm}</span></div>
      <div class="metric"><span class="metric-label">Accuracy</span><span class="metric-value">${item.accuracy}%</span></div>
      <div class="metric"><span class="metric-label">Correct / Wrong</span><span class="metric-value">${correct} / ${incorrect}</span></div>
      <div class="metric"><span class="metric-label">Longest Streak</span><span class="metric-value">${item.streak}</span></div>
      <div class="metric"><span class="metric-label">Duration</span><span class="metric-value">${duration}</span></div>
    </div>
    <div>
      <p class="metric-label" style="margin-bottom: 0.4rem;">Mistyped Letters</p>
      <div class="modal-mistakes">${mistakesHtml}</div>
    </div>
  `;
  attemptModal.classList.remove("hidden");
}

function closeAttemptModal() {
  attemptModal.classList.add("hidden");
}

/**
 * Render the past attempts list (most recent first).
 * Clicking any attempt opens its detailed inspector modal.
 */
function renderHistory(history) {
  historyList.innerHTML = "";

  if (history.length === 0) {
    historyList.innerHTML = '<li class="muted-text">No attempts yet. Complete a passage to see your history.</li>';
    return;
  }

  for (const item of history) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "history-item history-item-btn";
    const dateStr = new Date(item.date).toLocaleString([], {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
    const category = item.category || "Paragraph";
    btn.innerHTML = `
      <span class="history-date">${dateStr} · ${category}</span>
      <span class="history-stats">${item.wpm} WPM · ${item.accuracy}% · Streak ${item.streak}</span>
    `;
    btn.addEventListener("click", () => openAttemptModal(item));
    li.appendChild(btn);
    historyList.appendChild(li);
  }
}

/**
 * Refresh all analytics and history panels from localStorage.
 */
/**
 * Create or update a Chart.js line chart with dark glassmorphism styling.
 */
function createLineChart(canvas, existingChart, labels, datasets, yLabel) {
  if (existingChart) {
    existingChart.destroy();
  }
  if (typeof Chart === "undefined" || !canvas) return null;

  return new Chart(canvas, {
    type: "line",
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 450 },
      plugins: {
        legend: {
          labels: { color: "#94A3B8", boxWidth: 12 }
        },
        tooltip: {
          backgroundColor: "rgba(17, 19, 29, 0.92)",
          titleColor: "#F8FAFC",
          bodyColor: "#F8FAFC",
          borderColor: "rgba(139, 92, 246, 0.45)",
          borderWidth: 1
        }
      },
      scales: {
        x: {
          ticks: { color: "#94A3B8" },
          grid: { color: "rgba(248, 250, 252, 0.06)" }
        },
        y: {
          beginAtZero: true,
          title: { display: true, text: yLabel, color: "#94A3B8" },
          ticks: { color: "#94A3B8" },
          grid: { color: "rgba(248, 250, 252, 0.06)" }
        }
      }
    }
  });
}

/**
 * Render WPM over time, Accuracy over time, and Consistency charts from saved attempts.
 */
function renderProgressCharts(history) {
  const ordered = history.slice(0, 15).reverse();
  const labels = ordered.map((_, idx) => `#${idx + 1}`);
  const wpmData = ordered.map((item) => item.wpm || 0);
  const accData = ordered.map((item) => item.accuracy || 0);

  // Consistency: how close each attempt's WPM is to the average WPM (0-100%)
  const avgWpm = wpmData.length
    ? wpmData.reduce((sum, val) => sum + val, 0) / wpmData.length
    : 0;
  const consistencyData = wpmData.map((wpm) => {
    if (avgWpm === 0) return 100;
    const diffRatio = Math.abs(wpm - avgWpm) / avgWpm;
    return Math.max(0, Math.round((1 - diffRatio) * 100));
  });

  wpmChartInstance = createLineChart(
    wpmLineCanvas,
    wpmChartInstance,
    labels,
    [
      {
        label: "WPM",
        data: wpmData,
        borderColor: "#8B5CF6",
        backgroundColor: "rgba(139, 92, 246, 0.16)",
        fill: true,
        tension: 0.3
      }
    ],
    "WPM"
  );

  accuracyChartInstance = createLineChart(
    accuracyLineCanvas,
    accuracyChartInstance,
    labels,
    [
      {
        label: "Accuracy %",
        data: accData,
        borderColor: "#22D3EE",
        backgroundColor: "rgba(34, 211, 238, 0.14)",
        fill: true,
        tension: 0.3
      }
    ],
    "%"
  );

  consistencyChartInstance = createLineChart(
    consistencyCanvas,
    consistencyChartInstance,
    labels,
    [
      {
        label: "Consistency %",
        data: consistencyData,
        borderColor: "#22D3EE",
        backgroundColor: "rgba(34, 211, 238, 0.1)",
        fill: true,
        tension: 0.3
      },
      {
        label: "WPM",
        data: wpmData,
        borderColor: "#8B5CF6",
        backgroundColor: "transparent",
        tension: 0.3
      }
    ],
    "Score"
  );
}

function refreshAnalytics() {
  const history = loadHistory();
  renderSummaryStats(history);
  renderTopMistakes(history);
  renderWpmChart(history);
  renderProgressCharts(history);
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
 * Track keystroke accuracy, streak, and per-letter mistakes as new characters are typed.
 * Using keystrokes ensures mistakes still count even if corrected with Backspace.
 */
function recordNewKeystrokes(typed) {
  if (typed.length <= previousTypedLength) {
    previousTypedLength = typed.length;
    return;
  }

  const limit = Math.min(typed.length, currentPassage.length);
  for (let i = previousTypedLength; i < limit; i++) {
    totalKeystrokes++;
    if (typed[i] === currentPassage[i]) {
      correctKeystrokes++;
      currentStreak++;
      if (currentStreak > longestStreak) {
        longestStreak = currentStreak;
      }
    } else {
      currentStreak = 0;
      const expected = currentPassage[i] === " " ? "Space" : currentPassage[i].toLowerCase();
      sessionMistakes[expected] = (sessionMistakes[expected] || 0) + 1;
    }
  }
  previousTypedLength = typed.length;
}

/**
 * Compare what the user typed so far against the passage
 * and update each character's class (correct, wrong, current).
 */
function handleTypingInput() {
  // Prevent typing past the passage length
  if (typingInput.value.length > currentPassage.length) {
    typingInput.value = typingInput.value.slice(0, currentPassage.length);
  }

  const typed = typingInput.value;

  // Start the timer and live WPM updater on the very first character typed
  if (startTime === null && typed.length > 0) {
    startTime = Date.now();
    liveTimerId = setInterval(() => {
      const { correct, incorrect } = countCurrentMatches(typingInput.value);
      updateLiveStats(correct, incorrect);

      // Auto-finish if a timed duration was selected and time is up
      if (selectedDuration > 0 && !isFinished) {
        const elapsedSec = (Date.now() - startTime) / 1000;
        if (elapsedSec >= selectedDuration) {
          finishAttempt(correct, incorrect);
        }
      }
    }, 250);
  }

  recordNewKeystrokes(typed);

  const spans = passageDisplay.querySelectorAll("span");
  let correctCount = 0;
  let incorrectCount = 0;

  for (let i = 0; i < spans.length; i++) {
    const span = spans[i];
    span.classList.remove("correct", "wrong", "current");

    if (i < typed.length) {
      if (typed[i] === currentPassage[i]) {
        span.classList.add("correct");
        correctCount++;
      } else {
        span.classList.add("wrong");
        incorrectCount++;
      }
    } else if (i === typed.length) {
      span.classList.add("current");
    }
  }

  updateLiveStats(correctCount, incorrectCount);

  // Update current & longest streak from the current typed text (handles Backspace cleanly)
  const streakInfo = computeStreakFromTyped(currentPassage, typed);
  currentStreak = streakInfo.current;
  if (streakInfo.longest > longestStreak) {
    longestStreak = streakInfo.longest;
  }
  liveStreakEl.textContent = `${currentStreak}`;

  // Finish the attempt once the user reaches the end of the passage
  if (typed.length >= currentPassage.length) {
    finishAttempt(correctCount, incorrectCount);
  }
}

/**
 * Compare the latest attempt against the previous attempt and render delta badges.
 */
function renderComparison(currentWpm, currentAcc, previousAttempt) {
  if (!previousAttempt) {
    resultComparison.innerHTML = '<span class="delta-badge delta-neutral">First recorded attempt</span>';
    return;
  }

  const wpmDiff = currentWpm - (previousAttempt.wpm || 0);
  const accDiff = currentAcc - (previousAttempt.accuracy || 0);

  const formatBadge = (diff, unit, label) => {
    const cls = diff > 0 ? "delta-up" : diff < 0 ? "delta-down" : "delta-neutral";
    const sign = diff > 0 ? "+" : "";
    return `<span class="delta-badge ${cls}">${sign}${diff}${unit} ${label}</span>`;
  };

  resultComparison.innerHTML =
    formatBadge(wpmDiff, " WPM", "vs prev") +
    formatBadge(accDiff, "%", "Acc vs prev");
}

/**
 * Compute final metrics, save the attempt, and update the UI.
 */
function finishAttempt(correctCount, incorrectCount = 0) {
  if (isFinished) return;
  isFinished = true;

  if (liveTimerId !== null) {
    clearInterval(liveTimerId);
    liveTimerId = null;
  }

  const elapsedMs = startTime ? Date.now() - startTime : 0;
  const totalAttempted = correctCount + incorrectCount;
  const wpm = calculateWPM(correctCount, elapsedMs);
  const accuracy = calculateAccuracy(correctCount, totalAttempted);

  // Sync live display with final values
  liveWpmEl.textContent = `${wpm} WPM`;
  liveAccuracyEl.textContent = `${accuracy}%`;
  liveCorrectEl.textContent = `${correctCount}`;
  liveIncorrectEl.textContent = `${incorrectCount}`;
  liveTotalEl.textContent = `${totalAttempted}`;
  liveStreakEl.textContent = `${currentStreak}`;

  resultWpm.textContent = `${wpm} WPM`;
  resultAccuracy.textContent = `${accuracy}%`;
  resultStreak.textContent = `${longestStreak}`;
  resultsSection.classList.remove("hidden");

  typingInput.disabled = true;

  const durationSec = elapsedMs > 0 ? Math.max(1, Math.round(elapsedMs / 1000)) : 0;

  const previousAttempt = loadHistory()[0] || null;
  renderComparison(wpm, accuracy, previousAttempt);

  saveAttempt({
    date: new Date().toISOString(),
    category: currentCategory,
    wpm,
    accuracy,
    correctCount,
    incorrectCount,
    streak: longestStreak,
    duration: durationSec,
    mistakes: sessionMistakes
  });
  refreshAnalytics();
}

/**
 * Reset the practice area with a new random passage.
 */
function resetPractice() {
  if (liveTimerId !== null) {
    clearInterval(liveTimerId);
    liveTimerId = null;
  }

  currentPassage = pickRandomPassage();
  startTime = null;
  isFinished = false;
  previousTypedLength = 0;
  totalKeystrokes = 0;
  correctKeystrokes = 0;
  currentStreak = 0;
  longestStreak = 0;
  sessionMistakes = {};

  renderPassage(currentPassage);
  updateLiveStats(0);
  resultsSection.classList.add("hidden");
  typingInput.value = "";
  typingInput.disabled = false;
  typingInput.focus();
}

// Event listeners
categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => selectCategory(btn.dataset.category));
});
difficultySelect.addEventListener("change", (e) => {
  selectedDifficulty = e.target.value;
  resetPractice();
});
durationSelect.addEventListener("change", (e) => {
  selectedDuration = Number(e.target.value);
  resetPractice();
});
lengthSelect.addEventListener("change", (e) => {
  selectedLength = e.target.value;
  resetPractice();
});
useCustomTextBtn.addEventListener("click", applyCustomText);
typingInput.addEventListener("input", handleTypingInput);
tryAgainBtn.addEventListener("click", resetPractice);
clearHistoryBtn.addEventListener("click", clearHistory);
closeModalBtn.addEventListener("click", closeAttemptModal);
attemptModal.addEventListener("click", (e) => {
  if (e.target === attemptModal) closeAttemptModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !attemptModal.classList.contains("hidden")) {
    closeAttemptModal();
  }
});

// Start the app
resetPractice();
refreshAnalytics();
