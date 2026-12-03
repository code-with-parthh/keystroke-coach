// Typing Coach with Error Analytics
// All application logic lives here in small, readable functions.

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
 * Compute final metrics, display the results panel, and lock input.
 */
function finishAttempt(typed, correctCount) {
  const elapsedMs = Date.now() - (startTime || Date.now());
  const wpm = calculateWPM(currentPassage.length, elapsedMs);
  const accuracy = calculateAccuracy(correctCount, currentPassage.length);
  const streak = calculateLongestStreak(currentPassage, typed);

  resultWpm.textContent = `${wpm} WPM`;
  resultAccuracy.textContent = `${accuracy}%`;
  resultStreak.textContent = `${streak}`;
  resultsSection.classList.remove("hidden");

  typingInput.disabled = true;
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

// Start the app
resetPractice();
