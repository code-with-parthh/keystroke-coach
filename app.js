// Typing Coach with Error Analytics
// All application logic lives here in small, readable functions.

const STORAGE_KEY = "typing_coach_history";

// Original sample passages organized by Category -> Difficulty -> Length
// Each category has genuinely different structure and length:
// Paragraph = medium, Poetry = line-structured stanzas, Story = longest narrative, Technical = code & CS syntax.
const PASSAGE_BANK = {
  Paragraph: {
    Easy: {
      Short:
        "Morning light fills the kitchen as people brew tea and check the weather. Simple routines calm the mind before a busy day begins.\n\nA short walk outside without a phone helps us notice trees, fresh air, and quiet streets.",
      Medium:
        "Technology connects classrooms and libraries across the world in seconds. Students can watch science experiments, read free books, and practice new skills from home.\n\nStill, learning works best when tools stay simple and distractions stay low. Taking short breaks away from screens helps memory settle, keeps eyes rested, and makes every study session feel calm and productive.",
      Long:
        "Clean water, healthy soil, and shade trees keep neighborhoods cool and livable. When towns plant native gardens along sidewalks, birds and bees return quickly, and rainwater soaks into the ground instead of flooding busy roads.\n\nSchools can join this effort by starting small compost bins and teaching students how food scraps turn into rich soil. Even a single window box of herbs teaches patience, daily care, and respect for nature.\n\nOver months, these small habits grow into a cleaner city where science feels practical and hopeful."
    },
    Medium: {
      Short:
        "Modern solar panels turn sunlight into electricity without burning fuel or making noise. Homes with rooftop arrays can power lights, laptops, and kitchen appliances during bright afternoons.\n\nAs battery prices drop, stored solar energy keeps neighborhoods running smoothly even after sunset.",
      Medium:
        "Public libraries have quietly evolved far beyond shelves of paper books. Today, a library card often unlocks audiobooks, coding workshops, language courses, and quiet desks with reliable internet access for anyone in the community.\n\nWhen students gather in shared spaces to study, they learn how to focus alongside others. Good education is not only about memorizing facts; it is about asking thoughtful questions, testing ideas, and helping neighbors discover new tools.",
      Long:
        "Every time you send a message across a city, invisible pulses of light race through hair-thin glass fibers beneath the streets. Engineers design these networks so millions of conversations travel side by side without mixing together.\n\nYet the fastest hardware cannot replace clear human communication. Writing a concise note, listening carefully to feedback, and explaining an idea in plain language remain essential skills in every career.\n\nWhen we pair reliable technology with patience and curiosity, digital tools serve people rather than rushing them. Balanced habits let us enjoy instant information while still protecting time for deep reading and restful sleep."
    },
    Hard: {
      Short:
        "Atmospheric scientists measure subtle shifts in ocean temperature, wind shear, and cloud albedo to refine seasonal climate models. Small calibration errors compound rapidly across decades, so researchers cross-check satellite telemetry against anchored buoys.",
      Medium:
        "Urban planners increasingly rely on permeable pavements, bioswales, and reflective roofs to mitigate heat-island effects in dense metropolitan corridors. Rather than channeling storm runoff into overwhelmed concrete culverts, green infrastructure slows water flow and filters heavy particulates naturally.\n\nSimultaneously, civic educators emphasize data literacy so residents can interpret air-quality sensors, energy dashboards, and transit schedules with confidence. Informed communities make resilient, long-term policy choices.",
      Long:
        "Cognitive scientists distinguish between effortless familiarity and durable mastery: rereading highlighted notes feels productive, yet active recall—forcing the brain to retrieve concepts without cues—forges far stronger neural pathways.\n\nIn digital workspaces, constant notifications fragment attention into shallow intervals, imposing a measurable switching cost after every interruption. Designing calm software interfaces with predictable typography, muted contrasts, and intentional pauses restores sustained concentration.\n\nUltimately, whether mastering a musical instrument, debugging distributed systems, or improving typing precision, deliberate practice rewards steady rhythm over frantic haste. Tracking specific mistakes turns vague frustration into actionable insight."
    }
  },
  Poetry: {
    Easy: {
      Short:
        "Soft rain taps the windowpane,\nSilver drops along the glass.\nClouds drift slowly down the lane,\nQuiet minutes gently pass.\n\nTea is warm inside my cup,\nPages open on my knee.\nEvening settles softly up,\nCalm as any dusk could be.",
      Medium:
        "Morning wakes the quiet street,\nGolden light on brick and stone.\nSparrows hop on tiny feet,\nSinging songs they call their own.\n\nBreezes stir the maple leaves,\nShadows dance across the floor.\nEvery open window breathes\nFreshness from the world outdoors.\n\nStep by step the hours glide,\nNothing rushes, nothing strains.\nPeaceful thoughts remain inside\nWhile the gentle daylight wanes.",
      Long:
        "A lantern glows beside the bay,\nWhere fishing boats return at night.\nThe restless tide has slipped away,\nAnd left the harbor calm and bright.\n\nAlong the pier the ropes are tied,\nThe salty air is cool and clear.\nWith steady oars and nothing sighed,\nThe sailors rest from all the year.\n\nAbove the mast a single star\nKeeps watch above the sleeping foam.\nNo storm can reach them where they are,\nNow every ship is safely home.\n\nThe village windows dim to sleep,\nThe crickets hum a steady tune.\nWhile silver waters softly keep\nThe quiet mirror of the moon.\n\nTomorrow brings another dawn,\nWith painted hulls and sails unfurled.\nUntil the night has fully gone,\nSilence holds the coastal world."
    },
    Medium: {
      Short:
        "Beneath the cedar's crooked bough,\nThe moss remembers winter's weight;\nYet green shoots push through gravel now,\nUnbothered by the seasons' gate.\n\nNo trumpet sounds when petals wake,\nNo clock commands the brook to run;\nEarth keeps the quiet vow she makes\nEach morning to the patient sun.",
      Medium:
        "Between the keystroke and the thought,\nA bridge of rhythm starts to grow;\nEach hesitant mistake is caught,\nAnd teaches fingers where to go.\n\nAt first the letters stumble past,\nLike pebbles tossed along a stream;\nToo eager to arrive too fast,\nWe miss the cadence of the theme.\n\nThen patience slows the hurried hand,\nAnd steady patterns take their place;\nThe mind and muscle understand\nThat accuracy governs pace.",
      Long:
        "Across the valley, copper clouds\nUnroll above the sleeping wheat;\nThe distant thunder speaks aloud\nWhere autumn wind and evening meet.\n\nA cyclist pedals toward the hill,\nHer headlamp slicing through the mist;\nThe roadside pines stand dark and still,\nBy sudden gusts of raindrops kissed.\n\nInside the station, warm and dry,\nA kettle whistles on the stove;\nOld maps are pinned against the sky\nOf painted plaster, blue as clove.\n\nThe train arrives with iron grace,\nItsamber lamps a steady line;\nFamiliar shadows fill the space\nBeneath the weathered platform sign.\n\nWe carry stories in our coats,\nOf places left and roads ahead;\nLike folded paper, ink, and notes\nThat wait until the page is read."
    },
    Hard: {
      Short:
        "Clockwork constellations wheel\nThrough velvet voids of measured space;\nAstrolabes of brass and steel\nTrace ellipses none can erase.\n\nThough telescopes divide the night\nInto exact, chromatic bands,\nStill wonder lingers in the light\nThat slips between our instruments.",
      Medium:
        "Obsidian reflections gleam\nAcross the harbor's ink-black glass,\nWhere sodium-vapor streetlights stream\nAnd ferryboats in silence pass.\n\nConsider how a single spark—\nA syllable, a half-heard chime—\nCan illuminate the cavernous dark\nAnd anchor memory in time.\n\nYet language strains against the edge\nOf everything we cannot name:\nA promise whispered on a ledge,\nA winter hearth's receding flame.",
      Long:
        "Before the cartographer's compass spun,\nOr mariners charted the trade-wind's arc,\nOld sailors steered by the setting sun\nAnd constellations after dark.\n\nThey read the swell of pelagic foam,\nThe kelp-lined drift, the petrel's flight;\nEach subtle omen pointed home\nThrough shifting corridors of night.\n\nNow satellites in orbit sweep\nAbove the equator's azure seam,\nTranslating canyons of the deep\nInto a luminous data stream.\n\nYet standing on a windy pier,\nWith salt-spray stinging cheek and brow,\nThe ancient mystery draws near—\nUnmeasured then, unmeasured now.\n\nFor instruments may weigh the sea\nAnd parse the tempest's barometric core,\nWhile leaving room for poetry\nWhere breakers thunder on the shore."
    }
  },
  Story: {
    Easy: {
      Short:
        "Liam found a stray orange cat sitting on his porch during a heavy Tuesday rainstorm. The cat had a tiny silver bell on its collar, but no name tag.\n\n\"You look soaked,\" Liam said, opening the door with a dry towel in his hands. The cat stepped inside, shook its paws, and purred loudly.\n\nAfter drying off, Liam took a photo and posted flyers around the block. An hour later, Mrs. Patel knocked on the door with tears of joy. \"That is Mango!\" she laughed. \"He slipped out when I carried groceries inside.\" From that day on, Mango visited Liam's porch every sunny afternoon.",
      Medium:
        "Every Saturday morning, Nora helped her grandfather sort boxes in his tiny clock repair shop on Elm Street. Brass gears, tiny springs, and glass faces covered the wooden workbench like pieces of a puzzle.\n\n\"Why do people still fix old watches when phones tell the time?\" Nora asked, holding a dusty pocket watch up to the lamp.\n\nGrandfather smiled and adjusted his magnifying glasses. \"Because a phone tells you the hour, but a watch carries a story,\" he replied. \"This one belonged to a train conductor who never missed a stop for thirty years.\"\n\nCarefully, he showed Nora how to clean the balance wheel with a soft brush and add a single drop of oil. When she wound the crown, a faint, steady ticking filled the quiet room.\n\n\"Listen to that,\" Grandfather whispered. \"It just needed a little patience.\" By noon, the watch was keeping perfect time again, and Nora wrote a small tag with the owner's name. She realized that fixing things with your own hands felt much better than throwing them away.",
      Long:
        "The school science fair was only two days away, and Samir's cardboard volcano refused to stand straight. Every time he poured baking soda into the crater, the damp paper leaned to one side like a tired tent.\n\n\"Maybe I should just switch to a poster,\" Samir sighed, wiping red paint from his sleeve.\n\nHis older sister, Aisha, walked into the garage carrying a roll of masking tape and a pair of scissors. \"Wait a minute,\" she said. \"Why is it tipping over?\"\n\nSamir pointed to the narrow base. \"I built the top too wide and the bottom too thin.\"\n\n\"Then let's give it a real foundation,\" Aisha suggested. Together, they cut four sturdy cardboard triangles and taped them inside the hollow cone as support ribs. Next, they placed a clean plastic bottle in the center so the vinegar mixture would never soak the paper.\n\nOn Friday morning, the gymnasium buzzed with nervous students, glowing LED boards, and spinning paper windmills. When the judges stopped at Samir's table, his hands shook slightly as he poured the warm vinegar into the funnel.\n\nA bright orange foam surged over the rim, steady and dramatic, without a single wobble. One of the judges leaned closer and smiled. \"Great structural design,\" she noted on her clipboard. \"You solved an engineering problem before you even started the chemical reaction.\"\n\nWalking home that afternoon with a blue ribbon pinned to his backpack, Samir grinned at Aisha. The volcano had taught him more than chemistry; it had taught him that every strong project begins with a solid base."
    },
    Medium: {
      Short:
        "The lighthouse keeper climbed the iron spiral stairs as autumn fog rolled across the harbor. At the top, the brass lamp flickered weakly, its glass lens clouded by salt spray.\n\n\"Not tonight,\" Marcus muttered, pulling a clean rag from his coat pocket. A cargo ferry was due past the reef before midnight, and the foghorn alone would not guide it safely.\n\nHe polished the curved prism until the beam cut sharply through the mist. Ten minutes later, two short blasts echoed from the dark water—the ferry captain's thank-you signal.",
      Medium:
        "Maya opened the dusty attic trunk and discovered a folded chart inked in faded silver, pointing toward a rocky cove no modern map had named. Beside it lay a brass compass whose needle spun twice before settling steadily north.\n\n\"Look at the date in the corner,\" her brother Leo said, squinting under the bare attic bulb. \"1924. That is the summer Great-Aunt Clara sailed the coast.\"\n\nCurious, they packed flashlights, water bottles, and a notebook, then hiked the coastal trail at low tide. Waves hissed against dark basalt cliffs as gulls wheeled overhead. Around the third headland, the trail narrowed to a ledge hidden behind wild sea grass.\n\n\"There it is!\" Maya called out. Carved into a flat boulder was the same three-ringed emblem drawn on Clara's chart. Beneath an overhang of stone sat a sealed tin box.\n\nInside, wrapped in oiled canvas, were no gold coins—only a small glass bottle of beach glass, a dried pressed fern, and a handwritten note: \"To whoever walks this shore next, keep looking closely at the world.\" Maya smiled and placed the box back carefully, adding a dated ticket stub from their own hike before heading home.",
      Long:
        "When the evening train pulled into the quiet mountain station, frost was already tracing lace patterns across the waiting-room windows. Elena stepped onto the timber platform with a battered violin case and a single canvas bag.\n\nShe had traveled four hours to audition for the winter chamber orchestra, yet a sudden snowstorm had delayed the regional line by ninety minutes. The stationmaster glanced up from his ledger. \"If you are heading to Cedar Hall, the main road is closed,\" he warned gently. \"Only the footbridge over the gorge is clear.\"\n\nElena checked her watch: twenty-five minutes until the final audition slot closed. Pulling her wool scarf tighter, she thanked him and hurried down the lantern-lit path toward the river.\n\nWind howled through the pine canyon, rattling the wooden planks of the suspension bridge. Halfway across, a sharp gust nearly wrenched the violin case from her mittened grip. She crouched low, waited for the squall to pass, and counted steady breaths until she reached the far bank.\n\nAt Cedar Hall, snow melted from her coat onto the marble foyer as the stage manager opened the heavy oak doors. \"Elena Vance?\" he asked in surprise. \"We thought the storm kept you away.\"\n\n\"Almost,\" she replied, rubbing warmth back into her fingers.\n\nOnce on stage, the silence of the hall felt gentler than the wind outside. She raised her bow, closed her eyes, and played the opening adagio—not rushing a single measure, letting every note ring clear and unhurried. When the final chord faded, all three judges set down their pencils and applauded. She had arrived late, cold, and breathless, yet she had played the truest music of her life."
    },
    Hard: {
      Short:
        "Beneath the observatory dome, brass gears whirred in measured synchronization while Dr. Lin logged celestial coordinates into her leather-bound ledger. Outside, sleet drummed against the shuttered slit.\n\n\"Telemetry confirms an orbital anomaly,\" her assistant called from the console. \"Seven arc-seconds off prediction.\"\n\nLin leaned over the eyepiece, adjusting the vernier dial. \"Good,\" she murmured. \"Anomalies are where real science begins.\"",
      Medium:
        "Across the rain-slicked cobblestones, the courier darted between shuttered market stalls, clutching a wax-sealed dispatch against his wool coat. Midnight bells chimed from the clocktower as he slipped into the narrow alley behind the printshop.\n\n\"You're three minutes behind schedule,\" whispered the compositor, holding a brass oil lamp near the cellar stairs.\n\n\"The river bridge was patrolled,\" the courier answered, catching his breath. \"Had to cross by the stone weir.\"\n\nInside, the iron press smelled of linseed ink and damp paper. Within twenty minutes, they set the lead type, locked the chase, and pulled the first damp broadsheet—preserving a testimony that morning's tide would carry across the bay.",
      Long:
        "For eleven years, cartographer Julian Mercer had been obsessed with the blank margin on nineteenth-century maritime charts—a stretch of shoals where magnetic compasses reportedly drifted without warning. Colleagues dismissed the old logbooks as sailor superstition, attributing every discrepancy to poor chronometers or unrecorded currents.\n\n\"You cannot map a rumor, Julian,\" his department chair had reminded him before the expedition departed.\n\nYet aboard the research vessel *Albatross*, the magnetometer needle began oscillating the moment they crossed the forty-second parallel. Julian stood on the drenched aft deck beside chief engineer Priya Nair, watching green trace lines spike across the oscilloscope.\n\n\"It isn't atmospheric,\" Priya said, tapping the shielded housing. \"The anomaly is localized beneath the seabed—dense magnetite basalt, likely an ancient volcanic ridge.\"\n\n\"Which means the nineteenth-century captains weren't careless,\" Julian replied, his pen flying across waterproof vellum. \"They were sailing directly over a natural magnetic lens.\"\n\nOver the next seventy-two hours, the crew ran systematic sonar transects through swells that tossed coffee mugs from the galley tables. By the third dawn, a jagged underwater seam emerged on the plotting screen—fourteen kilometers long, previously uncharted on any bathymetric survey.\n\nWhen the *Albatross* docked in Halifax, Julian carried neither treasure nor sensational headlines—only three rolls of verified contour plots and a corrected declination table. Yet at the autumn symposium, even the department chair stood to inspect the charts. Sometimes, Julian reflected, progress does not mean inventing something brand new; it means listening carefully enough to old evidence to see what everyone else overlooked."
    }
  },
  Technical: {
    Easy: {
      Short:
        "def greet(name):\n    return f\"Hello, {name}!\"\n\nusers = [\"Ada\", \"Lin\", \"Sam\"]\nfor u in users:\n    print(greet(u))\n# Output: 3 lines",
      Medium:
        "const scores = [82, 91, 76, 95];\nlet total = 0;\n\nfor (let i = 0; i < scores.length; i++) {\n  total += scores[i];\n}\n\nconst avg = total / scores.length;\nconsole.log(\"Average:\", avg);",
      Long:
        "<!-- Simple HTML & CSS Card -->\n<div class=\"card\">\n  <h2>Status: 200 OK</h2>\n  <p>Latency: 42ms</p>\n  <button id=\"retry-btn\">Retry</button>\n</div>\n\n<style>\n.card {\n  padding: 16px;\n  border: 1px solid #22D3EE;\n  border-radius: 12px;\n}\n</style>"
    },
    Medium: {
      Short:
        "function binarySearch(arr, target) {\n  let lo = 0, hi = arr.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}",
      Medium:
        "import math\n\ndef cosine_similarity(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    norm_a = math.sqrt(sum(x * x for x in a))\n    norm_b = math.sqrt(sum(y * y for y in b))\n    if norm_a == 0 or norm_b == 0:\n        return 0.0\n    return round(dot / (norm_a * norm_b), 4)\n\nprint(cosine_similarity([1, 2, 3], [2, 4, 6]))",
      Long:
        "// Event-driven state update in vanilla JS\nconst state = { count: 0, errors: [] };\n\nfunction updateUI(next) {\n  const badge = document.querySelector(\"#status\");\n  if (!badge) return;\n  badge.textContent = `Count: ${next.count} | Errors: ${next.errors.length}`;\n}\n\nasync function fetchMetrics(url) {\n  try {\n    const res = await fetch(url);\n    if (!res.ok) throw new Error(`HTTP ${res.status}`);\n    const data = await res.json();\n    state.count = data.items?.length ?? 0;\n  } catch (err) {\n    state.errors.push(err.message);\n  }\n  updateUI(state);\n}"
    },
    Hard: {
      Short:
        "class LRUCache {\n  constructor(cap = 3) { this.cap = cap; this.map = new Map(); }\n  get(k) {\n    if (!this.map.has(k)) return -1;\n    const v = this.map.get(k);\n    this.map.delete(k); this.map.set(k, v);\n    return v;\n  }\n}",
      Medium:
        "# Backpropagation step for a single linear layer\nimport numpy as np\n\ndef linear_backward(dZ, cache):\n    A_prev, W, b = cache\n    m = A_prev.shape[1]\n    dW = (1.0 / m) * np.dot(dZ, A_prev.T)\n    db = (1.0 / m) * np.sum(dZ, axis=1, keepdims=True)\n    dA_prev = np.dot(W.T, dZ)\n    assert dW.shape == W.shape and db.shape == b.shape\n    return dA_prev, dW, db",
      Long:
        "// Dijkstra shortest path using a min-heap priority check\nfunction shortestPath(graph, start) {\n  const dist = Object.fromEntries(Object.keys(graph).map(k => [k, Infinity]));\n  const visited = new Set();\n  dist[start] = 0;\n\n  while (visited.size < Object.keys(graph).length) {\n    let u = null;\n    for (const node of Object.keys(graph)) {\n      if (!visited.has(node) && (u === null || dist[node] < dist[u])) u = node;\n    }\n    if (u === null || dist[u] === Infinity) break;\n    visited.add(u);\n\n    for (const [v, weight] of graph[u]) {\n      const alt = dist[u] + weight;\n      if (alt < dist[v]) dist[v] = alt;\n    }\n  }\n  return dist;\n}"
    }
  }
};

// DOM elements
const categoryButtons = document.querySelectorAll(".tab-btn");
const difficultySelect = document.getElementById("difficulty-select");
const durationSelect = document.getElementById("duration-select");
const lengthSelect = document.getElementById("length-select");
const lengthSettingGroup = document.getElementById("length-setting-group");
const customTextPanel = document.getElementById("custom-text-panel");
const customTitleInput = document.getElementById("custom-title-input");
const customTextInput = document.getElementById("custom-text-input");
const customWordCount = document.getElementById("custom-word-count");
const useCustomTextBtn = document.getElementById("use-custom-text-btn");
const customTextHint = document.getElementById("custom-text-hint");
const passageDisplay = document.getElementById("passage-display");
const typingSurface = document.getElementById("typing-surface");
const typingCaret = document.getElementById("typing-caret");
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
let customPassageTitle = "";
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
 * Pick the passage matching the active category, difficulty, and length.
 */
function pickRandomPassage() {
  if (currentCategory === "Custom Text") {
    return customPassageText;
  }
  const categoryGroup = PASSAGE_BANK[currentCategory] || PASSAGE_BANK.Paragraph;
  const difficultyGroup = categoryGroup[selectedDifficulty] || categoryGroup.Medium;
  return difficultyGroup[selectedLength] || difficultyGroup.Medium;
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
 * Update the live word count in Custom Text mode.
 */
function updateCustomWordCount() {
  const words = customTextInput.value.trim().split(/\s+/).filter(Boolean);
  const count = words.length;
  customWordCount.textContent = `${count} ${count === 1 ? "word" : "words"}`;
}

/**
 * Load user-pasted text into Custom Text mode and start practicing it.
 */
function applyCustomText() {
  const cleaned = customTextInput.value.replace(/\r\n/g, "\n").trim();
  if (!cleaned) {
    customTextHint.textContent = "Please paste or type at least a few words first.";
    return;
  }
  customPassageTitle = customTitleInput.value.trim();
  customTextHint.textContent = customPassageTitle
    ? `Loaded "${customPassageTitle}"!`
    : "Custom passage loaded!";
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
  updateCurrentWord(0, passageDisplay.querySelectorAll("span"));
  updateTypingCaret(0);
}

function updateTypingCaret(position) {
  const spans = passageDisplay.querySelectorAll("span");
  if (!spans.length) return;

  const surfaceRect = typingSurface.getBoundingClientRect();
  const target = spans[Math.min(position, spans.length - 1)];
  const targetRect = target.getBoundingClientRect();
  const isAtEnd = position >= spans.length;
  const left = (isAtEnd ? targetRect.right : targetRect.left) - surfaceRect.left;
  const top = targetRect.top - surfaceRect.top;

  typingCaret.style.transform = `translate3d(${left}px, ${top}px, 0)`;
  typingCaret.style.height = `${targetRect.height}px`;
}

function updateCurrentWord(position, spans) {
  spans.forEach((span) => span.classList.remove("current-word"));
  let wordIndex = Math.min(position, currentPassage.length - 1);

  while (wordIndex < currentPassage.length && /\s/.test(currentPassage[wordIndex])) {
    wordIndex++;
  }
  if (wordIndex >= currentPassage.length) return;

  let wordStart = wordIndex;
  let wordEnd = wordIndex + 1;
  while (wordStart > 0 && !/\s/.test(currentPassage[wordStart - 1])) {
    wordStart--;
  }
  while (wordEnd < currentPassage.length && !/\s/.test(currentPassage[wordEnd])) {
    wordEnd++;
  }

  for (let i = wordStart; i < wordEnd; i++) {
    spans[i].classList.add("current-word");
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

  updateCurrentWord(typed.length, spans);
  updateTypingCaret(typed.length);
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
  typingInput.blur();
  typingSurface.classList.add("is-finished");

  const durationSec = elapsedMs > 0 ? Math.max(1, Math.round(elapsedMs / 1000)) : 0;

  const previousAttempt = loadHistory()[0] || null;
  renderComparison(wpm, accuracy, previousAttempt);

  const categoryLabel =
    currentCategory === "Custom Text" && customPassageTitle
      ? `Custom: ${customPassageTitle}`
      : currentCategory;

  saveAttempt({
    date: new Date().toISOString(),
    category: categoryLabel,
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
  typingSurface.classList.remove("is-finished");
  updateLiveStats(0);
  resultsSection.classList.add("hidden");
  typingInput.value = "";
  typingInput.disabled = false;
  typingInput.blur();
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
customTextInput.addEventListener("input", updateCustomWordCount);
useCustomTextBtn.addEventListener("click", applyCustomText);
typingInput.addEventListener("input", handleTypingInput);
typingSurface.addEventListener("click", () => {
  if (!typingInput.disabled) typingInput.focus();
});
typingInput.addEventListener("focus", () => {
  typingSurface.classList.add("is-focused");
});
typingInput.addEventListener("blur", () => {
  typingSurface.classList.remove("is-focused");
});
window.addEventListener("resize", () => {
  updateTypingCaret(typingInput.value.length);
});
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
