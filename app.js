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

// App state
let currentPassage = "";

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
 * Compare what the user typed so far against the passage
 * and update each character's class (correct, wrong, current).
 */
function handleTypingInput() {
  const typed = typingInput.value;
  const spans = passageDisplay.querySelectorAll("span");

  for (let i = 0; i < spans.length; i++) {
    const span = spans[i];
    span.classList.remove("correct", "wrong", "current");

    if (i < typed.length) {
      // Character has been typed: check if it matches
      if (typed[i] === currentPassage[i]) {
        span.classList.add("correct");
      } else {
        span.classList.add("wrong");
      }
    } else if (i === typed.length) {
      // Next character to type gets the visible cursor
      span.classList.add("current");
    }
  }
}

/**
 * Reset the practice area with a new random passage.
 */
function resetPractice() {
  currentPassage = pickRandomPassage();
  renderPassage(currentPassage);
  typingInput.value = "";
  typingInput.disabled = false;
  typingInput.focus();
}

// Event listeners
typingInput.addEventListener("input", handleTypingInput);
tryAgainBtn.addEventListener("click", resetPractice);

// Start the app
resetPractice();
