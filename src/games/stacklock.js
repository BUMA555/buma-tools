import {
  escape,
  formatCount,
  gameShell,
  iconButton,
  paintGameIcons,
  saveBest,
  setStatus,
  stat,
  textButton
} from "./common.js";

const TRAY_LIMIT = 7;
export const CAMPAIGN_SEED = hashText("reef-quest-campaign-v1");
const CAMPAIGN_LEVELS = [
  { symbols: 3, lanes: 3, trayGoal: 2 },
  { symbols: 3, lanes: 4, trayGoal: 2 },
  { symbols: 4, lanes: 4, trayGoal: 2 },
  { symbols: 4, lanes: 5, trayGoal: 2 },
  { symbols: 5, lanes: 5, trayGoal: 2 },
  { symbols: 5, lanes: 5, trayGoal: 3 },
  { symbols: 6, lanes: 5, trayGoal: 3 },
  { symbols: 6, lanes: 6, trayGoal: 3 },
  { symbols: 7, lanes: 6, trayGoal: 3 },
  { symbols: 7, lanes: 6, trayGoal: 2 },
  { symbols: 8, lanes: 6, trayGoal: 3 },
  { symbols: 9, lanes: 6, trayGoal: 3 }
];
const treasureIcon = (art) =>
  `<svg class="reef-treasure-icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${art}</svg>`;
const TILES = [
  {
    mark: "🐚",
    color: "#a94f32",
    background: "#ffede0",
    icon: treasureIcon('<path d="M10 43c0-15 9.8-26 22-26s22 11 22 26c0 6-9.9 10-22 10S10 49 10 43Z" fill="#f4a18f" stroke="#a94f32" stroke-width="3" stroke-linejoin="round"/><path d="M15 42c5 1 9 3 17 9 8-6 12-8 17-9M20 26l4 18m6-25v24m10-17-4 18m12-9-8 10" fill="none" stroke="#fff3d8" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="14" r="3" fill="#fff4c8"/>')
  },
  {
    mark: "⭐",
    color: "#96640b",
    background: "#fff2bd",
    icon: treasureIcon('<path d="m32 7 7.2 15 16.5 2.2-12 11.5 3 16.3L32 44.2 17.3 52l2.9-16.3-12-11.5L24.8 22 32 7Z" fill="#ffc847" stroke="#a87412" stroke-width="3" stroke-linejoin="round"/><path d="m31 16-4 10 8 1-5 11" fill="none" stroke="#fff4bf" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="13" r="2" fill="#fff0ab"/>')
  },
  {
    mark: "🐠",
    color: "#087d83",
    background: "#d9f4ee",
    icon: treasureIcon('<path d="M12 32c7-13 24-18 36-8l8-7v30l-8-7c-12 10-29 5-36-8Z" fill="#50cbbb" stroke="#087d83" stroke-width="3" stroke-linejoin="round"/><path d="M28 20c4 5 4 19 0 24m9-26c4 6 4 18 0 28" fill="none" stroke="#d8fff1" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="29" r="2.4" fill="#173f48"/><path d="M15 39c3 2 6 2 9 1" fill="none" stroke="#087d83" stroke-width="2" stroke-linecap="round"/>')
  },
  {
    mark: "🪸",
    color: "#bd4f65",
    background: "#ffe4e7",
    icon: treasureIcon('<path d="M31 54V34M31 40 18 28m13 17 13-13M20 30 15 19m4 11 1-13m24 17 7-11m-7 11 1-15M31 36l-7-14m8 14 7-16" fill="none" stroke="#c95769" stroke-width="7" stroke-linecap="round"/><path d="M31 54h18" fill="none" stroke="#a64759" stroke-width="4" stroke-linecap="round"/><circle cx="15" cy="17" r="4" fill="#ffae90"/><circle cx="52" cy="17" r="4" fill="#ffae90"/><circle cx="39" cy="17" r="4" fill="#ffd276"/>')
  },
  {
    mark: "🫧",
    color: "#3973a7",
    background: "#e0f2ff",
    icon: treasureIcon('<circle cx="25" cy="38" r="12" fill="#9adbf2" fill-opacity=".8" stroke="#438bb5" stroke-width="3"/><circle cx="43" cy="25" r="10" fill="#c0edfa" fill-opacity=".78" stroke="#438bb5" stroke-width="3"/><circle cx="44" cy="45" r="7" fill="#9adbf2" fill-opacity=".75" stroke="#438bb5" stroke-width="3"/><path d="m20 32 3-3m16-8 3-2m1 20 2-2" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="13" cy="16" r="2" fill="#6bb4d4"/>')
  },
  {
    mark: "🦀",
    color: "#c34d32",
    background: "#ffebe2",
    icon: treasureIcon('<path d="M17 34c0-10 7-17 15-17s15 7 15 17v8H17v-8Z" fill="#f57954" stroke="#a84232" stroke-width="3"/><path d="m20 39-8 7m32-7 8 7m-30-2-5 8m19-8 5 8m-23-17-7-7m35 7 7-7" fill="none" stroke="#b64836" stroke-width="4" stroke-linecap="round"/><path d="M11 18c-5 1-7-2-6-6 4 0 7 2 8 5m40 1c5 1 7-2 6-6-4 0-7 2-8 5" fill="#ffbf4f" stroke="#a84232" stroke-width="2" stroke-linejoin="round"/><circle cx="26" cy="29" r="2.5" fill="#342f35"/><circle cx="38" cy="29" r="2.5" fill="#342f35"/><path d="M27 36q5 4 10 0" fill="none" stroke="#fff0d8" stroke-width="2.5" stroke-linecap="round"/>')
  },
  {
    mark: "🐢",
    color: "#447a45",
    background: "#e4f3d9",
    icon: treasureIcon('<path d="M17 28 9 21l-2 10 9 7m31-10 8-7 2 10-9 7M20 43l-4 9 11-3m17-6 4 9-11-3" fill="#79b96b" stroke="#376c46" stroke-width="3" stroke-linejoin="round"/><ellipse cx="32" cy="34" rx="18" ry="14" fill="#72ae59" stroke="#376c46" stroke-width="3"/><path d="m32 21 7 6-3 8h-8l-3-8 7-6Zm-13 7 6-1m-5 11 6-3m17-8-6 1m5 11-6-3" fill="none" stroke="#d7ed8d" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="33" r="6" fill="#8bcf75" stroke="#376c46" stroke-width="2"/><circle cx="56" cy="31" r="1" fill="#284a35"/>')
  },
  {
    mark: "🪼",
    color: "#7257a4",
    background: "#efe5ff",
    icon: treasureIcon('<path d="M11 32c0-13 9-22 21-22s21 9 21 22c-12 7-30 7-42 0Z" fill="#b59be9" stroke="#7257a4" stroke-width="3" stroke-linejoin="round"/><path d="M17 35c1 7 0 11-3 15m13-13c2 7 1 12-1 17m13-17c-1 7 0 12 3 16m8-18c-1 7 1 10 4 13" fill="none" stroke="#8469be" stroke-width="4" stroke-linecap="round"/><path d="M22 24q4-6 8 0m8 0q4-6 8 0" fill="none" stroke="#fff0d5" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="31" r="2" fill="#fff2ff"/>')
  },
  {
    mark: "🐬",
    color: "#3275a7",
    background: "#e0efff",
    icon: treasureIcon('<path d="M8 34c8-15 23-22 38-15l10-8-2 15c3 5 3 10 0 15l-11-5c-8 9-20 12-29 7l-7 7 2-12-1-4Z" fill="#68b8df" stroke="#3275a7" stroke-width="3" stroke-linejoin="round"/><path d="M19 41c7 2 15 0 21-6m-14-9 7-9 4 13" fill="#e9fbff" stroke="#3275a7" stroke-width="2.5" stroke-linejoin="round"/><circle cx="20" cy="28" r="2.3" fill="#173c56"/><path d="M10 20c-2-4-2-7 0-10m8 8c0-4 1-7 4-9" fill="none" stroke="#67badf" stroke-width="2.5" stroke-linecap="round"/>')
  }
];
const PROGRESS_KEY = "buma-play:reef-quest:progress";

export function mount(root, { ui = {}, language = "en" } = {}) {
  const nestedCopy = ui.tileStackCopy;
  const copy = nestedCopy?.[language] ?? nestedCopy ?? ui;
  const words = {
    brand: text(copy.title, "Tidebound Treasures"),
    daily: text(copy.daily, "Daily"),
    campaign: text(copy.campaign, "Island journey"),
    stage: text(copy.stage, "Island"),
    tilesLeft: text(copy.tilesLeft, "Tiles left"),
    tray: text(copy.tray, "Shell basket"),
    matchHint: text(copy.matchHint, "Match three identical treasures to clear them. Empty the board before your seven-slot basket fills."),
    tapTile: text(copy.tapTile, "Pick a treasure"),
    followGlow: text(copy.followGlow, "Follow the glowing tile and pick a top treasure."),
    matchThree: text(copy.matchThree, "Match three alike"),
    clearBoard: text(copy.clearBoard, "Clear the island"),
    undo: text(copy.undo, "Undo"),
    hint: text(copy.hint, "Hint"),
    hintUsed: text(copy.hintUsed, "Look for the glowing tile."),
    warning: text(copy.warning, "Almost full! Match a trio or undo your last pick."),
    stars: text(copy.stars, "Stars"),
    starGoal: text(copy.starGoal, "3 stars: basket ≤3 · 2 stars: ≤5"),
    progress: text(copy.progress, "Journey"),
    stageClear: text(copy.stageClear, "Island cleared"),
    nextStage: text(copy.nextStage, "Next island"),
    retry: text(copy.retry, "Try again"),
    challenge: text(copy.challenge, "Challenge a friend"),
    shareDaily: text(copy.shareDaily, "Today's shared puzzle"),
    saveCard: text(ui.download, "Download")
  };
  const labels = {
    score: text(ui.score, "Score"),
    best: text(ui.best, "Best"),
    moves: text(ui.moves, "Picks"),
    newGame: text(ui.newGame, "Restart island"),
    gameOver: text(ui.gameOver, "Basket full"),
    shareResult: text(ui.shareResult, "Share result"),
    copied: text(ui.copied, "Challenge link copied"),
    youWin: text(ui.youWin, "Island complete"),
    ready: ""
  };

  const challenge = readChallenge(new URLSearchParams(window.location.search).get("challenge"));
  const progress = readProgress();
  let mode = challenge ? "challenge" : "campaign";
  let runDate = challenge?.date ?? utcDate();
  let runSeed = challenge?.seed ?? CAMPAIGN_SEED;
  let stageIndex = challenge?.stage ?? Math.min(progress.current, progress.unlocked - 1);
  let score = 0;
  let moves = 0;
  let stacks = [];
  let tray = [];
  let ended = false;
  let failed = false;
  let stageCleared = false;
  let currentStars = 0;
  let peakTray = 0;
  let undoUses = 0;
  let history = [];
  let hintLane = null;
  let matchBurst = null;
  let matchBurstTimer = null;
  let statusText = labels.ready;
  let statusState = "";

  root.innerHTML = gameShell({
    title: { ...ui, shareResult: labels.shareResult },
    variant: "unlock",
    stats: [
      stat(labels.score, "game-score"),
      stat(words.stars, "game-stars", formatCount(progress.stars.reduce((sum, count) => sum + count, 0), language)),
      stat(labels.moves, "game-moves")
    ].join(""),
    board: `<div class="unlock-game reef-game">
      <div class="unlock-mode-switch" role="group" aria-label="${escape(words.challenge)}">
        <button class="button unlock-mode" type="button" data-mode="daily" aria-pressed="false">${escape(words.daily)}</button>
        <button class="button unlock-mode is-selected" type="button" data-mode="campaign" aria-pressed="true">${escape(words.campaign)}</button>
      </div>
      <div class="reef-journey-head">
        <div><span class="reef-eyebrow">${escape(words.progress)}</span><strong id="unlock-stage"></strong></div>
        <span class="reef-tiles-left" id="unlock-left"></span>
      </div>
      <div class="reef-progress-track" aria-hidden="true"><span id="reef-progress-fill"></span></div>
      <nav class="reef-map" id="reef-map" aria-label="${escape(words.progress)}"></nav>
      <div class="reef-instructions" id="reef-instructions">
        <div class="reef-instruction-step" data-lesson-step="1"><span>1</span><strong>${escape(words.followGlow)}</strong></div>
        <div class="reef-instruction-step" data-lesson-step="2"><span>2</span><strong>${escape(words.matchThree)}</strong></div>
        <div class="reef-instruction-step" data-lesson-step="3"><span>3</span><strong>${escape(words.clearBoard)}</strong></div>
      </div>
      <div class="reef-board-caption"><strong>${escape(words.clearBoard)}</strong><span id="reef-board-count"></span></div>
      <div class="reef-star-goal" aria-label="${escape(words.starGoal)}">${escape(words.starGoal)}</div>
      <div class="unlock-stacks reef-stacks" id="game-board" role="group" aria-label="${escape(words.matchHint)}"></div>
      <div class="reef-clear-reward is-hidden" id="reef-clear-reward" aria-live="polite">
        <span class="reef-clear-seal" aria-hidden="true">✦</span>
        <span><strong id="reef-clear-title"></strong><small id="reef-clear-stars"></small></span>
      </div>
      <div class="unlock-tray reef-basket" id="reef-basket">
        <div class="reef-basket-head">
          <strong>${escape(words.tray)}</strong>
          <span id="unlock-tray-count" aria-live="polite"></span>
        </div>
        <span class="reef-match-pop is-hidden" id="reef-match-pop" aria-hidden="true"></span>
        <div class="unlock-tray-slots" id="unlock-tray" role="list" aria-label="${escape(words.tray)}"></div>
        <p class="reef-rule">${escape(words.matchHint)}</p>
      </div>
    </div>`,
    status: labels.ready,
    actions: [
      textButton("rotate-ccw", labels.newGame, "new", "button-primary"),
      iconButton("rotate-ccw", words.undo, "undo", "reef-undo"),
      iconButton("eye", words.hint, "hint", "reef-hint"),
      textButton("download", words.saveCard, "save-card"),
      `<button class="button game-text-action unlock-next is-hidden" type="button" data-game-action="next"><i data-lucide="play" aria-hidden="true"></i><span>${escape(words.nextStage)}</span></button>`,
      `<button class="button game-text-action unlock-retry is-hidden" type="button" data-game-action="retry"><i data-lucide="rotate-ccw" aria-hidden="true"></i><span>${escape(words.retry)}</span></button>`
    ].join(""),
    hint: words.matchHint
  });

  const boardElement = root.querySelector("#game-board");
  const trayElement = root.querySelector("#unlock-tray");
  const undoButton = root.querySelector('[data-game-action="undo"]');
  const hintButton = root.querySelector('[data-game-action="hint"]');

  function render(focusLane = null) {
    const totalTiles = stacks.reduce((sum, stack) => sum + stack.length, 0);
    const unlocked = mode === "campaign" ? progress.unlocked : CAMPAIGN_LEVELS.length;
    const settings = CAMPAIGN_LEVELS[stageIndex];
    const levelName = `${words.stage} ${stageIndex + 1}`;
    root.querySelector("#unlock-stage").textContent =
      `${levelName} · ${formatCount(stageIndex + 1, language)}/${formatCount(CAMPAIGN_LEVELS.length, language)}`;
    root.querySelector("#unlock-left").textContent = `${words.tilesLeft}: ${formatCount(totalTiles, language)}`;
    root.querySelector("#game-score").textContent = formatCount(score, language);
    root.querySelector("#game-stars").textContent =
      formatCount(progress.stars.reduce((sum, count) => sum + count, 0), language);
    root.querySelector("#game-moves").textContent = formatCount(moves, language);
    root.querySelector("#reef-board-count").textContent =
      `${formatCount(totalTiles, language)} ${words.tilesLeft}`;
    root.querySelector("#reef-progress-fill").style.width =
      `${Math.max(4, ((stageIndex + (stageCleared ? 1 : 0)) / CAMPAIGN_LEVELS.length) * 100)}%`;

    root.querySelectorAll("[data-mode]").forEach((button) => {
      const selected = button.dataset.mode === mode || (mode === "challenge" && button.dataset.mode === "daily");
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });

    root.querySelector("#reef-map").innerHTML = CAMPAIGN_LEVELS.map((_, index) => {
      const isUnlocked = index < unlocked || mode !== "campaign";
      const isCurrent = index === stageIndex;
      const stars = progress.stars[index] ?? 0;
      return `<button class="reef-map-stop${isCurrent ? " is-current" : ""}${index < progress.unlocked ? " is-cleared" : ""}"
        type="button" data-level-index="${index}" aria-current="${isCurrent ? "step" : "false"}"
        aria-label="${escape(`${words.stage} ${index + 1}`)}${stars ? `, ${formatCount(stars, language)} ${escape(words.stars)}` : ""}"
        ${!isUnlocked || mode !== "campaign" ? "disabled" : ""}>
        <span>${isUnlocked ? formatCount(index + 1, language) : "•"}</span>
        <small>${stars ? "★".repeat(stars) : index < progress.unlocked ? "✓" : ""}</small>
      </button>`;
    }).join("");

    boardElement.style.setProperty("--reef-lanes", settings.lanes);
    const guidedTutorial = mode === "campaign" && stageIndex < 3;
    const guidedKind = guidedTutorial ? recommendedKind() : null;
    boardElement.innerHTML = stacks.map((stack, laneIndex) => {
      const symbolIndex = stack[0];
      const tile = symbolIndex === undefined ? null : TILES[symbolIndex];
      const coveredCount = Math.max(0, stack.length - 1);
      const label = tile
        ? `${words.tapTile}: ${tile.mark}, ${formatCount(coveredCount, language)}`
        : words.tilesLeft;
      const layers = Array.from({ length: Math.min(coveredCount, 4) }, (_, layer) =>
        `<span class="reef-layer" aria-hidden="true" style="--layer:${layer}"></span>`
      ).join("");
      const isGuided = symbolIndex !== undefined && symbolIndex === guidedKind;
      return `<button class="unlock-stack reef-tile${hintLane === laneIndex ? " is-hinted" : ""}${isGuided ? " is-guided" : ""}"
        type="button" data-game-action="pick-tile" data-stack="${laneIndex}" data-tile-id="${stageIndex + 1}-${laneIndex}-${stack.length}"
        data-kind="${symbolIndex ?? ""}" aria-label="${escape(label)}"
        ${!tile || ended || stageCleared ? "disabled" : ""}>
        ${layers}
        <span class="reef-tile-face" style="--tile-color:${tile?.color ?? "#7d9a8e"};--tile-bg:${tile?.background ?? "#e9f3ed"}">${tile?.icon ?? "·"}</span>
        <span class="reef-tile-depth">${formatCount(stack.length, language)}</span>
      </button>`;
    }).join("");

    trayElement.innerHTML = Array.from({ length: TRAY_LIMIT }, (_, index) => {
      const symbolIndex = tray[index];
      const tile = symbolIndex === undefined ? null : TILES[symbolIndex];
      return `<span class="reef-basket-slot${tile ? " has-tile" : ""}" role="listitem"${tile ? ` aria-label="${escape(tile.mark)}"` : " aria-hidden=\"true\""}
        style="--tile-color:${tile?.color ?? "transparent"};--tile-bg:${tile?.background ?? "#ffffff"}">${tile?.icon ?? ""}</span>`;
    }).join("");
    root.querySelector("#unlock-tray-count").textContent =
      `${formatCount(tray.length, language)}/${formatCount(TRAY_LIMIT, language)}`;
    root.querySelector("#reef-basket").classList.toggle("is-warning", tray.length >= 5);
    root.querySelector("#reef-basket").classList.toggle("has-match", matchBurst !== null);
    const matchPop = root.querySelector("#reef-match-pop");
    matchPop.classList.toggle("is-hidden", matchBurst === null);
    matchPop.innerHTML = matchBurst === null
      ? ""
      : `<span class="reef-match-icons">${Array.from({ length: 3 }, () => TILES[matchBurst].icon).join("")}</span><strong>+100</strong>`;
    root.querySelector(".reef-game").classList.toggle("is-cleared", stageCleared);
    root.querySelector("#reef-clear-reward").classList.toggle("is-hidden", !stageCleared);
    root.querySelector("#reef-clear-title").textContent = words.stageClear;
    root.querySelector("#reef-clear-stars").textContent = `${"★".repeat(currentStars)}  ·  ${words.stars}`;
    root.querySelector("#reef-instructions").classList.toggle("is-tutorial", mode === "campaign" && stageIndex < 3);
    root.querySelector("#reef-instructions").setAttribute("aria-label", words.matchHint);
    const lessonStep = mode === "campaign" && stageIndex < 3
      ? moves === 0 ? 1 : moves < 3 ? 2 : 3
      : 0;
    root.querySelectorAll("[data-lesson-step]").forEach((step) => {
      step.classList.toggle("is-active", Number(step.dataset.lessonStep) === lessonStep);
    });
    root.querySelector("#game-status").textContent =
      tray.length >= 5 && !stageCleared && !failed ? words.warning : statusText;
    root.querySelector("#game-status").dataset.state =
      tray.length >= 5 && !stageCleared && !failed ? "warning" : statusState;

    undoButton.disabled = history.length === 0 || undoUses >= 2 || stageCleared;
    undoButton.title = `${words.undo} (${Math.max(0, 2 - undoUses)})`;
    undoButton.setAttribute("aria-label", undoButton.title);
    hintButton.disabled = ended || stageCleared || !stacks.some((stack) => stack.length);
    root.querySelector('[data-game-action="next"]').classList.toggle(
      "is-hidden",
      !stageCleared || stageIndex >= CAMPAIGN_LEVELS.length - 1 || mode === "challenge"
    );
    root.querySelector('[data-game-action="retry"]').classList.toggle("is-hidden", !ended);
    paintGameIcons(root);

    if (focusLane !== null) {
      const available = boardElement.querySelector(`[data-stack="${focusLane}"]:not(:disabled)`);
      const fallback = boardElement.querySelector(".reef-tile:not(:disabled)") ??
        root.querySelector('[data-game-action="next"]:not(.is-hidden)') ??
        root.querySelector('[data-game-action="retry"]:not(.is-hidden)');
      (available ?? fallback)?.focus();
    }
  }

  function loadStage(index, focusLane = 0) {
    stageIndex = Math.max(0, Math.min(CAMPAIGN_LEVELS.length - 1, index));
    const generated = generateStage(runSeed, stageIndex);
    stacks = generated.stacks.map((stack) => [...stack]);
    tray = [];
    score = 0;
    moves = 0;
    peakTray = 0;
    undoUses = 0;
    history = [];
    hintLane = null;
    matchBurst = null;
    clearTimeout(matchBurstTimer);
    ended = false;
    failed = false;
    stageCleared = false;
    currentStars = 0;
    statusText = labels.ready;
    statusState = "";
    render(focusLane);
  }

  function startRun(nextMode = mode, nextChallenge = null) {
    mode = nextMode;
    if (nextMode === "challenge" && nextChallenge) {
      runDate = nextChallenge.date;
      runSeed = nextChallenge.seed;
      window.history.replaceState(null, "", `${window.location.pathname}?challenge=${encodeURIComponent(
        `${runDate}.${runSeed.toString(36)}.${nextChallenge.stage.toString(36)}`
      )}`);
      loadStage(nextChallenge.stage, 0);
      return;
    }
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.hash}`);
    runDate = utcDate();
    runSeed = nextMode === "daily"
      ? hashText(runDate)
      : hashText("reef-quest-campaign-v1");
    loadStage(nextMode === "campaign" ? Math.min(progress.current, progress.unlocked - 1) : 0, 0);
  }

  function rememberState() {
    history.push({
      stacks: stacks.map((stack) => [...stack]),
      tray: [...tray],
      score,
      moves,
      peakTray,
      ended,
      failed,
      stageCleared,
      statusText,
      statusState
    });
    if (history.length > 2) history.shift();
  }

  function pickTile(laneIndex) {
    if (ended || stageCleared) return;
    const stack = stacks[laneIndex];
    if (!stack?.length) return;
    rememberState();
    hintLane = null;
    const symbolIndex = stack.shift();
    tray.push(symbolIndex);
    moves++;
    let matched = false;

    if (tray.filter((item) => item === symbolIndex).length >= 3) {
      matched = true;
      let removed = 0;
      tray = tray.filter((item) => {
        if (item === symbolIndex && removed < 3) {
          removed++;
          return false;
        }
        return true;
      });
      score += 100;
      saveBest("reef-quest", score);
      matchBurst = symbolIndex;
      clearTimeout(matchBurstTimer);
      matchBurstTimer = setTimeout(() => {
        matchBurst = null;
        render();
      }, 720);
    }
    peakTray = Math.max(peakTray, tray.length);

    if (stacks.every((item) => item.length === 0) && tray.length === 0) {
      stageCleared = true;
      const stars = peakTray <= 3 ? 3 : peakTray <= 5 ? 2 : 1;
      currentStars = stars;
      statusText = `${words.stageClear} · ${"★".repeat(stars)}`;
      statusState = "success";
      saveCampaignClear(stageIndex, stars);
    } else if (tray.length >= TRAY_LIMIT) {
      ended = true;
      failed = true;
      statusText = labels.gameOver;
      statusState = "error";
    } else {
      statusText = matched ? `${words.matchThree} +100` : labels.ready;
      statusState = "";
    }
    render(laneIndex);
    boardElement.classList.remove("is-revealing");
    requestAnimationFrame(() => boardElement.classList.add("is-revealing"));
  }

  function saveCampaignClear(index, stars) {
    if (mode !== "campaign") return;
    const latest = readProgress();
    progress.unlocked = Math.max(progress.unlocked, latest.unlocked);
    progress.current = Math.max(progress.current, latest.current);
    progress.stars = Array.from({ length: CAMPAIGN_LEVELS.length }, (_, level) =>
      Math.max(progress.stars[level] ?? 0, latest.stars[level] ?? 0)
    );
    progress.stars[index] = Math.max(progress.stars[index] ?? 0, stars);
    progress.unlocked = Math.max(progress.unlocked, Math.min(CAMPAIGN_LEVELS.length, index + 2));
    progress.current = Math.max(
      progress.current,
      Math.min(CAMPAIGN_LEVELS.length - 1, index + 1)
    );
    writeProgress(progress);
  }

  function undo() {
    if (!history.length || undoUses >= 2) return;
    const previous = history.pop();
    stacks = previous.stacks.map((stack) => [...stack]);
    tray = [...previous.tray];
    score = previous.score;
    moves = previous.moves;
    peakTray = previous.peakTray;
    ended = previous.ended;
    failed = previous.failed;
    stageCleared = previous.stageCleared;
    statusText = previous.statusText;
    statusState = previous.statusState;
    undoUses++;
    hintLane = null;
    matchBurst = null;
    clearTimeout(matchBurstTimer);
    render();
  }

  function showHint() {
    if (ended || stageCleared) return;
    const counts = new Map();
    tray.forEach((kind) => counts.set(kind, (counts.get(kind) ?? 0) + 1));
    let preferredKind = null;
    let preferredCount = -1;
    for (const [kind, count] of counts) {
      if (count > preferredCount) {
        preferredKind = kind;
        preferredCount = count;
      }
    }
    let hintIndex = -1;
    let hintScore = -1;
    stacks.forEach((stack, index) => {
      if (!stack.length) return;
      const kind = stack[0];
      const score = kind === preferredKind ? 10 + preferredCount : counts.get(kind) ?? 0;
      if (score > hintScore) {
        hintIndex = index;
        hintScore = score;
      }
    });
    hintLane = hintIndex >= 0 ? hintIndex : null;
    statusText = words.hintUsed;
    statusState = "";
    render();
    if (hintIndex >= 0) {
      boardElement.querySelector(`[data-stack="${hintIndex}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  function recommendedKind() {
    const visibleCounts = new Map();
    stacks.forEach((stack) => {
      if (stack.length) visibleCounts.set(stack[0], (visibleCounts.get(stack[0]) ?? 0) + 1);
    });
    let bestKind = null;
    let bestScore = -1;
    visibleCounts.forEach((visible, kind) => {
      const inTray = tray.filter((item) => item === kind).length;
      const score = (inTray === 2 ? 100 : inTray === 1 ? 20 : 0) + visible;
      if (score > bestScore) {
        bestKind = kind;
        bestScore = score;
      }
    });
    return bestKind;
  }

  async function shareChallenge() {
    const url = new URL(window.location.href);
    const stage = stageIndex.toString(36);
    url.searchParams.set("challenge", `${runDate}.${runSeed.toString(36)}.${stage}`);
    const resultLabel = mode === "daily" ? words.shareDaily : words.challenge;
    const result = `${resultLabel}: ${formatCount(score, language)} ${labels.score}\n${words.stage} ${stageIndex + 1}/${CAMPAIGN_LEVELS.length}`;
    const payload = { title: document.title, text: `${result}\n${url.toString()}`, url: url.toString() };
    if (navigator.share) {
      try {
        await navigator.share(payload);
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(payload.text);
    } catch {
      const input = document.createElement("textarea");
      input.value = payload.text;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.append(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setStatus(root, text(ui.copied, "Challenge link copied"), "success");
  }

  async function saveShareCard() {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 630;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.fillStyle = "#087b82";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#e7fbf1";
    context.fillRect(28, 28, 1144, 574);
    context.fillStyle = "#144e50";
    context.font = "800 32px system-ui, sans-serif";
    context.fillText(words.brand, 82, 94, 1036);
    context.font = "700 42px system-ui, sans-serif";
    context.fillText(`${words.stage} ${stageIndex + 1}`, 82, 166);
    context.font = "700 28px system-ui, sans-serif";
    context.fillText(`${words.stars}: ${"★".repeat(progress.stars[stageIndex] ?? 0) || "☆"}`, 82, 224);
    context.font = "500 24px system-ui, sans-serif";
    context.fillText(`${labels.score}: ${formatCount(score, language)}  ·  ${words.tray}: ${tray.length}/${TRAY_LIMIT}`, 82, 274);
    tray.forEach((kind, index) => {
      context.font = "48px system-ui, sans-serif";
      context.fillText(TILES[kind].mark, 90 + index * 72, 380);
    });
    context.font = "500 18px system-ui, sans-serif";
    context.fillText(`${runDate}  ·  ${new URL(document.querySelector('link[rel="canonical"]')?.href ?? window.location.href).host}`, 82, 550);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const anchor = document.createElement("a");
      anchor.href = URL.createObjectURL(blob);
      anchor.download = `tidebound-treasures-${runDate}.png`;
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
    }, "image/png");
  }

  boardElement.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    const current = event.target.closest?.("[data-stack]");
    if (!current) return;
    const available = [...boardElement.querySelectorAll(".reef-tile:not(:disabled)")];
    if (!available.length) return;
    let next = available.indexOf(current);
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = available.length - 1;
    else next = (next + (event.key === "ArrowRight" ? 1 : -1) + available.length) % available.length;
    event.preventDefault();
    available[next]?.focus();
  });

  root.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const modeButton = target?.closest("[data-mode]");
    if (modeButton) {
      const requestedMode = modeButton.dataset.mode;
      if (requestedMode !== mode) startRun(requestedMode);
      return;
    }
    const levelButton = target?.closest("[data-level-index]");
    if (levelButton && mode === "campaign" && !levelButton.disabled) {
      loadStage(Number(levelButton.dataset.levelIndex), 0);
      return;
    }
    const stackButton = target?.closest("[data-stack]");
    if (stackButton && boardElement.contains(stackButton)) {
      pickTile(Number(stackButton.dataset.stack));
      return;
    }
    const action = target?.closest("[data-game-action]")?.dataset.gameAction;
    if (action === "share") shareChallenge();
    if (action === "save-card") saveShareCard();
    if (action === "undo") undo();
    if (action === "hint") showHint();
    if (action === "new") startRun(mode === "challenge" ? "campaign" : mode);
    if (action === "retry") loadStage(stageIndex, 0);
    if (action === "next" && stageCleared && stageIndex < CAMPAIGN_LEVELS.length - 1) {
      loadStage(stageIndex + 1, 0);
    }
  });

  loadStage(stageIndex, 0);
  paintGameIcons(root);
}

export function generateStage(runSeed, stageIndex) {
  const safeIndex = Math.max(0, Math.min(CAMPAIGN_LEVELS.length - 1, stageIndex));
  const settings = CAMPAIGN_LEVELS[safeIndex];
  if (safeIndex < 3 && (runSeed >>> 0) === CAMPAIGN_SEED) {
    const route = Array.from({ length: settings.symbols }, (_, kind) => [kind, kind, kind]).flat();
    if (safeIndex === 0) {
      const stacks = [[0, 1, 2], [0, 1, 2], [0, 1, 2]];
      return {
        ...settings,
        route,
        stacks,
        maxTray: verifyKnownRoute(stacks, route)
      };
    }
    const stacks = Array.from({ length: settings.lanes }, () => []);
    route.forEach((kind, index) => stacks[index % settings.lanes].push(kind));
    return {
      ...settings,
      route,
      stacks,
      maxTray: verifyKnownRoute(stacks, route)
    };
  }

  let best = null;
  for (let attempt = 0; attempt < 48; attempt++) {
    const random = randomFor(
      (runSeed ^ Math.imul(safeIndex + 1, 0x45d9f3b) ^ Math.imul(attempt + 1, 0x9e3779b1)) >>> 0
    );
    const kinds = Array.from({ length: settings.symbols }, (_, index) => index);
    shuffle(kinds, random);
    const route = [];
    for (let start = 0; start < kinds.length; start += settings.trayGoal) {
      const group = kinds.slice(start, start + settings.trayGoal);
      for (let round = 0; round < 3; round++) {
        const wave = [...group];
        shuffle(wave, random);
        route.push(...wave);
      }
    }
    const stacks = Array.from({ length: settings.lanes }, () => []);
    route.forEach((kind, index) => stacks[index % settings.lanes].push(kind));
    const maxTray = verifyKnownRoute(stacks, route);
    if (maxTray === null || maxTray >= TRAY_LIMIT) continue;
    const candidate = { ...settings, route, stacks, maxTray };
    best = candidate;
  }
  if (!best) throw new Error(`Unable to create a solvable island: ${safeIndex + 1}`);
  return best;
}

export function verifyKnownRoute(stacks, route) {
  const heads = Array(stacks.length).fill(0);
  const matches = Array(TILES.length).fill(0);
  let traySize = 0;
  let maximum = 0;
  for (let index = 0; index < route.length; index++) {
    const lane = index % stacks.length;
    const kind = route[index];
    if (stacks[lane][heads[lane]++] !== kind) return null;
    matches[kind]++;
    traySize++;
    if (matches[kind] === 3) {
      matches[kind] = 0;
      traySize -= 3;
    }
    maximum = Math.max(maximum, traySize);
    if (traySize >= TRAY_LIMIT && index < route.length - 1) return null;
  }
  const cleared = traySize === 0 &&
    heads.every((head, lane) => head === stacks[lane].length) &&
    matches.every((count) => count === 0);
  return cleared ? maximum : null;
}

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? "null");
    if (!saved || !Number.isInteger(saved.unlocked)) return { unlocked: 1, current: 0, stars: [] };
    return {
      unlocked: Math.max(1, Math.min(CAMPAIGN_LEVELS.length, saved.unlocked)),
      current: Math.max(0, Math.min(CAMPAIGN_LEVELS.length - 1, Number(saved.current) || 0)),
      stars: Array.from({ length: CAMPAIGN_LEVELS.length }, (_, index) =>
        Math.max(0, Math.min(3, Number(saved.stars?.[index]) || 0))
      )
    };
  } catch {
    return { unlocked: 1, current: 0, stars: [] };
  }
}

function writeProgress(progress) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // The current run stays playable if storage is unavailable.
  }
}

function randomFor(seed) {
  let state = seed >>> 0;
  if (!state) state = 0x9e3779b9;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(values, random) {
  for (let index = values.length - 1; index > 0; index--) {
    const swap = Math.floor(random() * (index + 1));
    [values[index], values[swap]] = [values[swap], values[index]];
  }
}

function hashText(value) {
  let hash = 2166136261;
  for (const char of String(value)) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function utcDate() {
  return new Date().toISOString().slice(0, 10);
}

function readChallenge(value) {
  if (!value) return null;
  const match = /^(\d{4}-\d{2}-\d{2})\.([0-9a-z]+)(?:\.([0-9a-z]+))?$/i.exec(value);
  if (!match || !isUtcDate(match[1])) {
    const legacySeed = /^[0-9a-z]+$/i.test(value) ? Number.parseInt(value, 36) : NaN;
    return Number.isFinite(legacySeed)
      ? { date: utcDate(), seed: legacySeed >>> 0, stage: 0 }
      : null;
  }
  const seed = Number.parseInt(match[2], 36);
  const stage = match[3] === undefined ? 0 : Number.parseInt(match[3], 36);
  if (!Number.isFinite(seed) || !Number.isFinite(stage)) return null;
  return { date: match[1], seed: seed >>> 0, stage: Math.max(0, Math.min(CAMPAIGN_LEVELS.length - 1, stage)) };
}

function isUtcDate(value) {
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function text(value, fallback) {
  return typeof value === "string" && value.trim() ? value : fallback;
}
