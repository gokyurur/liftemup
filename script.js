const muscleGroups = [
  {
    name: "Chest",
    key: "chest",
    exercises: ["Bench Press", "Incline Bench Press", "Dips"],
    art: "chest"
  },
  {
    name: "Back",
    key: "back",
    exercises: ["Pull Up", "Lat Pulldown", "Row"],
    note: "(Barbell / Dumbbell / Seated Row)",
    art: "back"
  },
  {
    name: "Shoulders",
    key: "shoulders",
    label: "Shoulder",
    exercises: ["Military Press", "Overhead Press", "Shoulder Press"],
    note: "(Dumbbell / Machine)",
    art: "shoulders"
  },
  {
    name: "Biceps",
    key: "biceps",
    exercises: ["Barbell Curl", "Dumbbell Curl", "Hammer Curl"],
    art: "biceps"
  },
  {
    name: "Triceps",
    key: "triceps",
    exercises: ["Skullcrusher", "Cable Extension", "Overhead Extension"],
    art: "triceps"
  },
  {
    name: "Legs",
    key: "legs",
    exercises: ["Squat", "Leg Press", "Bulgarian Split Squat"],
    art: "legs"
  },
  {
    name: "Power",
    key: "power",
    exercises: ["Deadlift"],
    art: "power"
  }
];

const state = {
  currentGroup: 0,
  selected: {},
  liftedWeights: {}
};

const pages = {
  exercise: document.querySelector("#exercisePage"),
  weight: document.querySelector("#weightPage"),
  results: document.querySelector("#resultsPage")
};

const heightInput = document.querySelector("#heightInput");
const bodyweightInput = document.querySelector("#bodyweightInput");
const exerciseTitle = document.querySelector("#exerciseTitle");
const exerciseOptions = document.querySelector("#exerciseOptions");
const muscleIllustration = document.querySelector("#muscleIllustration");
const groupCounter = document.querySelector("#groupCounter");
const weightEntries = document.querySelector("#weightEntries");
const resultsCards = document.querySelector("#resultsCards");
const overallTier = document.querySelector("#overallTier");
const overallScore = document.querySelector("#overallScore");

function showPage(pageName) {
  Object.values(pages).forEach((page) => page.classList.remove("active"));
  pages[pageName].classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getCurrentGroup() {
  return muscleGroups[state.currentGroup];
}

function renderGroup() {
  const group = getCurrentGroup();
  const selectedExercise = state.selected[group.key];

  // The first screen intentionally shows one muscle group at a time.
  exerciseTitle.textContent = group.label || group.name;
  muscleIllustration.innerHTML = muscleArt[group.art];
  groupCounter.textContent = `${state.currentGroup + 1} / ${muscleGroups.length}`;

  exerciseOptions.innerHTML = group.exercises
    .map((exercise) => {
      const checked = selectedExercise === exercise ? "checked" : "";
      return `
        <label class="exercise-choice">
          <input type="radio" name="${group.key}" value="${exercise}" ${checked} />
          <span class="fake-check"></span>
          <span>${exercise}</span>
        </label>
      `;
    })
    .join("");

  if (group.note) {
    const note = document.createElement("small");
    note.textContent = group.note;
    exerciseOptions.appendChild(note);
  }
}

function moveGroup(direction) {
  const nextIndex = state.currentGroup + direction;
  if (nextIndex < 0 || nextIndex >= muscleGroups.length) return;
  state.currentGroup = nextIndex;
  renderGroup();
}

function saveExerciseSelection(event) {
  const choice = event.target.closest("input[type='radio']");
  if (!choice) return;

  const group = getCurrentGroup();
  state.selected[group.key] = choice.value;
}

function selectedGroups() {
  return muscleGroups.filter((group) => state.selected[group.key]);
}

function renderWeightPage() {
  const groups = selectedGroups();

  weightEntries.innerHTML = groups
    .map((group) => {
      const exercise = state.selected[group.key];
      const value = state.liftedWeights[group.key] || "";
      return `
        <article class="weight-entry">
          <div class="chosen-exercise">
            <span class="fake-check active"></span>
            <strong>${exercise}</strong>
          </div>
          <label>
            <span>${group.label || group.name}</span>
            <input type="number" min="0" inputmode="decimal" data-group="${group.key}" value="${value}" placeholder="kg" />
          </label>
        </article>
      `;
    })
    .join("");
}

function storeLiftedWeights() {
  document.querySelectorAll("[data-group]").forEach((input) => {
    state.liftedWeights[input.dataset.group] = input.value;
  });
}

function getTierTableForGroup(groupKey) {
  return MUSCLE_TIER_TABLES[groupKey] || MUSCLE_TIER_TABLES.chest;
}

function getTierForRatio(groupKey, ratio) {
  // Tier data is intentionally kept in tiers.js so balancing can happen there.
  const table = getTierTableForGroup(groupKey);
  return table.reduce((best, tier) => (ratio >= tier.minRatio ? tier : best), table[0]);
}

function getMaxRatioForGroup(groupKey) {
  const table = getTierTableForGroup(groupKey);
  return table[table.length - 1].minRatio;
}

function getOverallTierForScore(score) {
  return OVERALL_SCORE_TIERS.reduce((best, tier) => (score >= tier.minScore ? tier : best), OVERALL_SCORE_TIERS[0]);
}

function calculateResults() {
  storeLiftedWeights();

  const bodyweight = Number(bodyweightInput.value);
  if (!bodyweight || bodyweight <= 0) {
    bodyweightInput.focus();
    showPage("exercise");
    return;
  }

  const results = selectedGroups().map((group) => {
    const lifted = Number(state.liftedWeights[group.key]) || 0;
    const ratio = lifted / bodyweight;
    const tier = getTierForRatio(group.key, ratio);

    return {
      group,
      exercise: state.selected[group.key],
      lifted,
      ratio,
      tier
    };
  });

  renderResults(results);
  showPage("results");
}

function renderResults(results) {
  const averageScore = results.length
    ? Math.round(results.reduce((sum, result) => sum + result.tier.score, 0) / results.length)
    : 0;
  const overall = getOverallTierForScore(averageScore);

  overallTier.textContent = overall.name;
  overallScore.textContent = averageScore;

  resultsCards.innerHTML = results
    .map((result, index) => {
      const maxRatio = getMaxRatioForGroup(result.group.key);
      const progress = Math.min((result.ratio / maxRatio) * 100, 100);
      return `
        <article class="result-card" style="--delay: ${index * 90}ms">
          <div>
            <h3>${result.group.name}</h3>
            <p>${result.exercise}</p>
          </div>
          <dl>
            <div><dt>Ratio</dt><dd>${result.ratio.toFixed(2)}x BW</dd></div>
            <div><dt>Tier</dt><dd>${result.tier.name}</dd></div>
          </dl>
          <div class="progress" aria-label="${result.group.name} progress">
            <span style="width: ${progress}%"></span>
          </div>
        </article>
      `;
    })
    .join("");
}

function goToWeights() {
  if (!selectedGroups().length) return;
  renderWeightPage();
  showPage("weight");
}

function restartApp() {
  state.currentGroup = 0;
  state.selected = {};
  state.liftedWeights = {};
  heightInput.value = "";
  bodyweightInput.value = "";
  renderGroup();
  showPage("exercise");
}

const muscleArt = {
  // Inline SVG keeps the project self-contained while preserving crisp outlines.
  chest: `
    <svg viewBox="0 0 220 170" role="img" aria-label="Chest muscle illustration">
      <path d="M110 26 L92 66 L110 82 L128 66 Z" />
      <path d="M104 76 C72 38 31 50 24 92 C20 119 40 130 68 124 C91 119 105 99 104 76 Z" class="shade" />
      <path d="M116 76 C148 38 189 50 196 92 C200 119 180 130 152 124 C129 119 115 99 116 76 Z" class="shade" />
      <path d="M52 54 C44 67 39 80 35 98 M168 54 C176 67 181 80 185 98 M110 22 V139" />
      <path d="M72 128 C70 144 63 153 51 160 M148 128 C150 144 157 153 169 160" />
    </svg>
  `,
  back: `
    <svg viewBox="0 0 220 180" role="img" aria-label="Back muscle illustration">
      <path d="M109 26 C96 50 76 63 48 70 C35 92 42 119 64 130 C86 107 100 82 109 26 Z" class="shade" />
      <path d="M111 26 C124 50 144 63 172 70 C185 92 178 119 156 130 C134 107 120 82 111 26 Z" class="shade" />
      <path d="M110 20 V166 M95 42 H125 M91 58 H129 M86 76 H134 M82 94 H138 M78 112 H142" />
      <path d="M49 70 C39 75 32 88 27 109 M171 70 C181 75 188 88 193 109" />
      <path d="M66 130 C58 142 51 153 42 164 M154 130 C162 142 169 153 178 164" />
    </svg>
  `,
  shoulders: `
    <svg viewBox="0 0 220 170" role="img" aria-label="Shoulder muscle illustration">
      <path d="M55 60 C75 35 95 42 104 70 C83 82 67 79 55 60 Z" class="shade" />
      <path d="M165 60 C145 35 125 42 116 70 C137 82 153 79 165 60 Z" class="shade" />
      <path d="M110 20 V145 M48 67 C37 80 31 96 27 117 M172 67 C183 80 189 96 193 117" />
      <path d="M73 84 C67 101 61 119 51 136 M147 84 C153 101 159 119 169 136" />
    </svg>
  `,
  biceps: `
    <svg viewBox="0 0 220 170" role="img" aria-label="Biceps muscle illustration">
      <path d="M76 33 C53 57 48 103 69 134 C96 117 104 72 76 33 Z" class="shade" />
      <path d="M144 33 C167 57 172 103 151 134 C124 117 116 72 144 33 Z" class="shade" />
      <path d="M76 33 C83 66 82 100 69 134 M144 33 C137 66 138 100 151 134" />
      <path d="M55 140 C69 153 85 153 99 138 M165 140 C151 153 135 153 121 138" />
    </svg>
  `,
  triceps: `
    <svg viewBox="0 0 220 170" role="img" aria-label="Triceps muscle illustration">
      <path d="M70 32 C52 72 55 111 81 143 C104 111 101 70 70 32 Z" class="shade" />
      <path d="M150 32 C168 72 165 111 139 143 C116 111 119 70 150 32 Z" class="shade" />
      <path d="M70 32 C74 71 78 109 81 143 M150 32 C146 71 142 109 139 143" />
      <path d="M95 52 C104 77 104 105 95 130 M125 52 C116 77 116 105 125 130" />
    </svg>
  `,
  legs: `
    <svg viewBox="0 0 220 190" role="img" aria-label="Leg muscle illustration">
      <path d="M81 28 C55 72 54 122 81 166 C103 123 105 71 81 28 Z" class="shade" />
      <path d="M139 28 C165 72 166 122 139 166 C117 123 115 71 139 28 Z" class="shade" />
      <path d="M84 28 C92 79 94 122 81 166 M136 28 C128 79 126 122 139 166" />
      <path d="M110 34 C103 76 103 121 110 170 M69 169 C80 179 92 179 102 168 M151 169 C140 179 128 179 118 168" />
    </svg>
  `,
  power: `
    <svg viewBox="0 0 220 170" role="img" aria-label="Power deadlift illustration">
      <path d="M65 130 H155 M42 130 H178" />
      <circle cx="34" cy="130" r="19" class="shade" />
      <circle cx="186" cy="130" r="19" class="shade" />
      <path d="M110 30 L90 72 L110 94 L130 72 Z" />
      <path d="M88 74 L62 120 M132 74 L158 120 M94 90 L82 130 M126 90 L138 130" />
    </svg>
  `
};

document.querySelector("#prevGroup").addEventListener("click", () => moveGroup(-1));
document.querySelector("#nextGroup").addEventListener("click", () => moveGroup(1));
document.querySelector("#toWeights").addEventListener("click", goToWeights);
document.querySelector("#backToExercises").addEventListener("click", () => showPage("exercise"));
document.querySelector("#calculate").addEventListener("click", calculateResults);
document.querySelector("#backToWeights").addEventListener("click", () => showPage("weight"));
document.querySelector("#restart").addEventListener("click", restartApp);
exerciseOptions.addEventListener("change", saveExerciseSelection);
weightEntries.addEventListener("input", storeLiftedWeights);

renderGroup();
