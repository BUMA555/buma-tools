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

const BLOCKER = -1;
const EMPTY = -2;
const MAX_CASCADE = 5;
const DIRECTIONS = {
  up: 0,
  right: 1,
  down: 2,
  left: 3
};
const DIRECTION_NAMES = ["up", "right", "down", "left"];
const SHAPES = ["●", "◆", "▲", "✚", "✦", "⬟", "○"];
const COLORS = ["coral", "mint", "blue", "gold", "violet", "teal", "rose"];
const SHARE_BLOCKS = ["⬜", "🟨", "🟧", "🟥", "🟪"];

const STAGES = [
  { size: 5, kinds: 5, target: 9, moves: 11, blockers: 0 },
  { size: 6, kinds: 6, target: 19, moves: 15, blockers: 2 },
  { size: 7, kinds: 7, target: 32, moves: 19, blockers: 4 }
];

export function mount(root, { ui = {}, language = "en" } = {}) {
  const copy = ui.collapseCopy ?? ui;
  const words = {
    title: pick(copy.title, "Crossfall"),
    daily: pick(copy.daily, "Daily puzzle"),
    practice: pick(copy.practice, "Practice"),
    challenge: pick(copy.challenge, "Challenge a friend"),
    stage: pick(copy.stage, "Stage"),
    moves: pick(copy.moves, "Moves"),
    target: pick(copy.target, "Target"),
    collapsed: pick(copy.collapsed, "Collapsed"),
    chain: pick(copy.chain, "Chain"),
    rule: pick(copy.rule, "Slide the whole board. Three or more matching shapes collapse."),
    hint: pick(copy.hint, "Choose a direction. Plan the next collapse before the board refills."),
    noMove: pick(copy.noMove, "That direction is blocked. Try another."),
    stageClear: pick(copy.stageClear, "Stage cleared"),
    nextStage: pick(copy.nextStage, "Next stage"),
    retry: pick(copy.retry, "Try again"),
    gameOver: pick(copy.gameOver, "Run over"),
    youWin: pick(copy.youWin, "You cleared it"),
    targetMissed: pick(copy.targetMissed, "Target missed"),
    blocked: pick(copy.blocked, "Stone"),
    saveCard: pick(ui.download, "Download"),
    shareDaily: pick(copy.shareDaily, "Today's shared puzzle"),
    up: pick(copy.up, "Up"),
    right: pick(copy.right, "Right"),
    down: pick(copy.down, "Down"),
    left: pick(copy.left, "Left")
  };
  const labels = {
    newGame: pick(ui.newGame, "New game"),
    best: pick(ui.best, "Best"),
    shareResult: pick(ui.shareResult, "Share result"),
    copied: pick(ui.copied, "Challenge link copied"),
    ready: ""
  };

  const challenge = readChallenge(new URLSearchParams(window.location.search).get("challenge"));
  let mode = challenge ? "challenge" : "daily";
  let seed = challenge?.seed ?? hashText(utcDate());
  let stageIndex = challenge?.stage ?? 0;
  let targetMoves = challenge?.target ?? null;
  let stage = null;
  let cells = [];
  let moves = 0;
  let collapsed = 0;
  let score = 0;
  let bestChain = 0;
  let history = [];
  let ended = false;
  let won = false;
  let stageCleared = false;
  let statusText = labels.ready;
  let statusState = "";

  root.innerHTML = gameShell({
    title: { shareResult: labels.shareResult },
    variant: "collapse",
    stats: [
      stat(words.stage, "collapse-stage", "1/3"),
      stat(words.chain, "collapse-chain", "0"),
      stat(words.collapsed, "collapse-collapsed", "0")
    ].join(""),
    board: `<div class="collapse-game">
      <div class="collapse-mode-switch" role="group" aria-label="${escape(words.challenge)}">
        <button class="button collapse-mode is-selected" type="button" data-mode="daily" aria-pressed="true">${escape(words.daily)}</button>
        <button class="button collapse-mode" type="button" data-mode="practice" aria-pressed="false">${escape(words.practice)}</button>
      </div>
      <div class="collapse-board-head">
        <strong id="collapse-board-title"></strong>
        <span id="collapse-target"></span>
      </div>
      <div class="collapse-board" id="game-board" role="group" tabindex="0" aria-label="${escape(words.title)}"></div>
      <div class="collapse-history" id="collapse-history" aria-label="${escape(words.chain)}"></div>
      <p class="collapse-rule" id="collapse-rule"></p>
      <div class="collapse-direction-pad" role="group" aria-label="${escape(words.hint)}">
        ${iconButton("arrow-up", words.up, "direction", "collapse-direction collapse-direction-up")}
        ${iconButton("arrow-left", words.left, "direction", "collapse-direction collapse-direction-left")}
        ${iconButton("arrow-down", words.down, "direction", "collapse-direction collapse-direction-down")}
        ${iconButton("arrow-right", words.right, "direction", "collapse-direction collapse-direction-right")}
      </div>
    </div>`,
    status: labels.ready,
    actions: [
      textButton("rotate-ccw", labels.newGame, "new", "button-primary"),
      textButton("download", words.saveCard, "save-card"),
      `<button class="button game-text-action collapse-next is-hidden" type="button" data-game-action="next"><i data-lucide="play" aria-hidden="true"></i><span>${escape(words.nextStage)}</span></button>`,
      `<button class="button game-text-action collapse-retry is-hidden" type="button" data-game-action="retry"><i data-lucide="rotate-ccw" aria-hidden="true"></i><span>${escape(words.retry)}</span></button>`
    ].join(""),
    hint: words.rule
  });

  const boardElement = root.querySelector("#game-board");
  const directionButtons = [...root.querySelectorAll("[data-game-action='direction']")];

  function render() {
    if (!stage) return;
    root.querySelector("#collapse-stage").textContent =
      `${formatCount(stageIndex + 1, language)}/${STAGES.length}`;
    root.querySelector("#collapse-chain").textContent = formatCount(bestChain, language);
    root.querySelector("#collapse-collapsed").textContent =
      `${formatCount(collapsed, language)}/${formatCount(stage.target, language)}`;
    root.querySelector("#collapse-board-title").textContent =
      `${words.stage} ${formatCount(stageIndex + 1, language)}`;
    const target = targetMoves ?? stage.moves;
    root.querySelector("#collapse-target").textContent =
      `${words.target}: ${formatCount(stage.target, language)} · ${words.moves}: ${formatCount(moves, language)}/${formatCount(target, language)}`;
    root.querySelector("#collapse-rule").textContent = words.hint;

    boardElement.style.setProperty("--collapse-size", stage.size);
    boardElement.innerHTML = cells.map((value, index) => {
      const blocked = value === BLOCKER;
      const empty = value === EMPTY;
      const shape = value >= 0 ? SHAPES[value % SHAPES.length] : "";
      const label = blocked
        ? words.blocked
        : shape
          ? `${shape} ${formatCount(index + 1, language)}`
          : "";
      return `<span class="collapse-cell${blocked ? " is-blocker" : ""}${empty ? " is-empty" : ""}${value >= 0 ? ` is-${COLORS[value % COLORS.length]}` : ""}"
        ${empty ? "aria-hidden=\"true\"" : `role="img" aria-label="${escape(label)}"`}>${blocked ? `<span class="collapse-stone" aria-hidden="true"></span>` : `<span aria-hidden="true">${shape}</span>`}</span>`;
    }).join("");

    const historyElement = root.querySelector("#collapse-history");
    historyElement.innerHTML = history.length
      ? history.map((entry) => `<span class="collapse-history-dot is-chain-${Math.min(entry.chain, 4)}" role="img" aria-label="${escape(`${words.chain} ${entry.chain}`)}" title="${escape(`${words.chain} ${entry.chain}`)}"></span>`).join("")
      : `<span class="collapse-history-empty">${escape(words.rule)}</span>`;

    directionButtons.forEach((button) => {
      button.disabled = ended || stageCleared;
      button.classList.toggle("is-disabled", button.disabled);
    });
    root.querySelectorAll("[data-mode]").forEach((button) => {
      const selected = button.dataset.mode === mode || (mode === "challenge" && button.dataset.mode === "daily");
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    root.querySelector('[data-game-action="next"]').classList.toggle(
      "is-hidden",
      !stageCleared || mode === "challenge" || stageIndex >= STAGES.length - 1
    );
    root.querySelector('[data-game-action="retry"]').classList.toggle("is-hidden", !ended || won);
    setStatus(root, statusText, statusState);
    paintGameIcons(root);
  }

  function loadStage(index) {
    stageIndex = Math.max(0, Math.min(STAGES.length - 1, index));
    stage = generateStage(seed, stageIndex);
    cells = [...stage.cells];
    moves = 0;
    collapsed = 0;
    score = 0;
    bestChain = 0;
    history = [];
    ended = false;
    won = false;
    stageCleared = false;
    statusText = labels.ready;
    statusState = "";
    render();
  }

  function startRun(nextMode = mode, nextChallenge = null) {
    mode = nextMode;
    if (nextMode === "challenge" && nextChallenge) {
      seed = nextChallenge.seed;
      targetMoves = nextChallenge.target;
      loadStage(nextChallenge.stage);
      return;
    }
    targetMoves = null;
    seed = nextMode === "daily" ? hashText(utcDate()) : randomSeed();
    history.replaceState(null, "", `${window.location.pathname}${window.location.hash}`);
    loadStage(0);
  }

  function move(direction) {
    if (ended || stageCleared || !stage) return;
    const result = applyMove(cells, stage.size, stage, direction, seed, moves);
    if (!result.changed) {
      const stuck = DIRECTION_NAMES.every((candidate) =>
        !applyMove(cells, stage.size, stage, candidate, seed, moves).changed
      );
      ended = stuck;
      statusText = stuck ? words.gameOver : words.noMove;
      statusState = stuck ? "error" : "";
      render();
      return;
    }
    cells = result.cells;
    moves += 1;
    collapsed += result.removed;
    bestChain = Math.max(bestChain, result.chain);
    score += result.removed * 10 + Math.max(0, result.chain - 1) * 25;
    history.push({ chain: result.chain, removed: result.removed, direction });
    if (result.removed > 0) saveBest(`collapse:${stageIndex}`, score);

    if (collapsed >= stage.target) {
      won = true;
      stageCleared = true;
      statusText = words.stageClear;
      statusState = "success";
      if (mode === "challenge" || stageIndex >= STAGES.length - 1) {
        ended = true;
        statusText = targetMoves && moves > targetMoves
          ? `${words.youWin} · ${words.targetMissed}`
          : words.youWin;
      }
    } else if (moves >= (targetMoves ?? stage.moves)) {
      ended = true;
      statusText = words.gameOver;
      statusState = "error";
    } else if (result.removed === 0) {
      statusText = words.noMove;
      statusState = "";
    } else {
      statusText = result.chain > 1 ? `${words.chain} x${result.chain}` : labels.ready;
      statusState = "";
    }
    render();
    boardElement.classList.remove("is-shifting");
    requestAnimationFrame(() => boardElement.classList.add("is-shifting"));
  }

  function onKeyDown(event) {
    const target = event.target instanceof HTMLElement ? event.target : null;
    const directionButton = target?.closest("[data-game-action='direction']");
    if (target !== boardElement && !directionButton) return;
    const direction = {
      ArrowUp: "up",
      ArrowRight: "right",
      ArrowDown: "down",
      ArrowLeft: "left"
    }[event.key];
    if (!direction) return;
    event.preventDefault();
    move(direction);
  }

  async function shareChallenge() {
    const target = selectShareTarget(won, moves, targetMoves, stage.moves);
    const url = new URL(window.location.href);
    url.searchParams.set("challenge", `${seed.toString(36)}.${stageIndex.toString(36)}.${target.toString(36)}`);
    const resultLabel = mode === "daily" ? words.shareDaily : words.challenge;
    const text = `${words.title} · ${resultLabel}\n${words.stage} ${stageIndex + 1}/${STAGES.length} · ${collapsed}/${stage.target} ${words.collapsed}\n${history.map((entry) => SHARE_BLOCKS[Math.min(entry.chain, 4)]).join("") || SHARE_BLOCKS[0]}\n${url.toString()}`;
    const file = await buildShareFile(target);
    const payload = { title: document.title, text, url: url.toString() };
    if (file && navigator.canShare?.({ files: [file] })) payload.files = [file];
    if (navigator.share) {
      try {
        await navigator.share(payload);
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const input = document.createElement("textarea");
      input.value = text;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.append(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setStatus(root, labels.copied, "success");
  }

  async function saveShareCard() {
    const target = selectShareTarget(won, moves, targetMoves, stage.moves);
    const file = await buildShareFile(target);
    if (!file) return;
    const anchor = document.createElement("a");
    anchor.href = URL.createObjectURL(file);
    anchor.download = file.name;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
  }

  function buildShareFile(target) {
    return new Promise((resolve) => {
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 630;
      const context = canvas.getContext("2d");
      if (!context) return resolve(null);
      const rtl = ["ar", "ur"].includes(language);
      const textX = rtl ? 1112 : 88;
      context.fillStyle = "#182c27";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#d7f0e2";
      roundRect(context, 44, 38, 1112, 554, 20);
      context.fill();
      context.fillStyle = "#1f6d55";
      context.font = "800 26px system-ui, sans-serif";
      context.direction = rtl ? "rtl" : "ltr";
      context.textAlign = rtl ? "right" : "left";
      context.fillText("CROSSFALL", textX, 100);
      context.fillStyle = "#52685e";
      context.font = "500 18px system-ui, sans-serif";
      context.fillText(mode === "daily" ? words.shareDaily : words.challenge, textX, 132);
      context.fillStyle = "#182c27";
      context.font = "800 42px system-ui, sans-serif";
      context.fillText(`${words.stage} ${stageIndex + 1}/${STAGES.length}`, textX, 208);
      context.fillStyle = won ? "#1f6d55" : "#b45742";
      context.font = "800 29px system-ui, sans-serif";
      context.fillText(`${collapsed}/${stage.target} ${words.collapsed}`, textX, 258);
      context.fillStyle = "#52685e";
      context.font = "600 20px system-ui, sans-serif";
      context.fillText(`${words.moves}: ${moves}/${target} · ${words.chain}: ${bestChain}`, textX, 296);
      drawShareBoard(context, rtl);
      context.fillStyle = "#52685e";
      context.font = "500 17px system-ui, sans-serif";
      context.fillText(history.map((entry) => SHARE_BLOCKS[Math.min(entry.chain, 4)]).join(" ") || SHARE_BLOCKS[0], textX, 490);
      context.fillText(`${utcDate()}  ·  ${new URL(document.querySelector('link[rel="canonical"]')?.href ?? window.location.href).host}`, textX, 548);
      canvas.toBlob((blob) => {
        resolve(blob ? new File([blob], `crossfall-${seed.toString(36)}.png`, { type: "image/png" }) : null);
      }, "image/png");
    });
  }

  function drawShareBoard(context, rtl) {
    const cellSize = Math.min(42, 280 / stage.size);
    const gap = 4;
    const width = stage.size * cellSize + (stage.size - 1) * gap;
    const left = rtl ? 120 : 1080 - width;
    const top = 140;
    cells.forEach((value, index) => {
      const row = Math.floor(index / stage.size);
      const column = index % stage.size;
      const x = left + column * (cellSize + gap);
      const y = top + row * (cellSize + gap);
      context.fillStyle = value === BLOCKER ? "#5c6b64" : "#f7fbf8";
      context.fillRect(x, y, cellSize, cellSize);
      if (value >= 0) {
        context.fillStyle = colorValue(value);
        context.beginPath();
        context.arc(x + cellSize / 2, y + cellSize / 2, cellSize * 0.26, 0, Math.PI * 2);
        context.fill();
      }
    });
  }

  let pointerStart = null;
  boardElement.addEventListener("pointerdown", (event) => {
    pointerStart = { x: event.clientX, y: event.clientY };
  });
  boardElement.addEventListener("pointerup", (event) => {
    if (!pointerStart) return;
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 34) return;
    move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up"));
  });
  boardElement.addEventListener("pointercancel", () => { pointerStart = null; });
  root.addEventListener("keydown", onKeyDown);
  root.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const modeButton = target?.closest("[data-mode]");
    if (modeButton) {
      const requestedMode = modeButton.dataset.mode;
      if (requestedMode !== mode) startRun(requestedMode);
      return;
    }
    const directionButton = target?.closest("[data-game-action='direction']");
    if (directionButton) {
      move(DIRECTION_NAMES[Number(directionButton.dataset.direction ?? 0)]);
      return;
    }
    const action = target?.closest("[data-game-action]")?.dataset.gameAction;
    if (action === "share") shareChallenge();
    if (action === "save-card") saveShareCard();
    if (action === "new") startRun(mode, mode === "challenge" ? challenge : null);
    if (action === "retry") loadStage(stageIndex);
    if (action === "next" && stageCleared && stageIndex < STAGES.length - 1) loadStage(stageIndex + 1);
  });
  directionButtons.forEach((button) => {
    const name = button.classList.contains("collapse-direction-up")
      ? "up"
      : button.classList.contains("collapse-direction-right")
        ? "right"
        : button.classList.contains("collapse-direction-down")
          ? "down"
          : "left";
    button.dataset.direction = String(DIRECTIONS[name]);
    button.setAttribute("aria-keyshortcuts", `Arrow${name[0].toUpperCase()}${name.slice(1)}`);
  });

  loadStage(stageIndex);
  paintGameIcons(root);

  function pick(value, fallback) {
    return typeof value === "string" && value.trim() ? value : fallback;
  }
}

export function selectShareTarget(won, moves, targetMoves, stageMoves) {
  const limit = targetMoves ?? stageMoves;
  return won && moves <= limit ? moves : limit;
}

export function generateStage(seed, stageIndex) {
  const settings = STAGES[Math.max(0, Math.min(STAGES.length - 1, stageIndex))];
  const random = randomFor((seed ^ Math.imul(stageIndex + 1, 0x45d9f3b)) >>> 0);
  const blocked = makeBlockers(settings, random);
  const cells = Array.from({ length: settings.size * settings.size }, () => 0);
  cells.forEach((_, index) => {
    cells[index] = blocked.has(index) ? BLOCKER : Math.floor(random() * settings.kinds);
  });
  seedOpeningMatches(cells, settings, blocked);
  return { ...settings, cells, blocked };
}

export function applyMove(input, size, settings, direction, seed, moveIndex) {
  const cells = [...input];
  const before = [...cells];
  const random = randomFor(
    (seed ^ Math.imul(moveIndex + 1, 0x9e3779b1) ^ Math.imul(DIRECTIONS[direction] + 1, 0x27d4eb2d)) >>> 0
  );
  let removed = 0;
  let chain = 0;
  for (let cascade = 0; cascade < MAX_CASCADE; cascade++) {
    const pass = collapsePass(cells, size, direction);
    removed += pass.removed;
    if (pass.removed === 0) break;
    if (pass.removed > 0) chain++;
  }
  let changed = cells.some((value, index) => value !== before[index]);
  if (!changed) return { cells, removed, chain, changed: false };
  spawnTile(cells, size, direction, settings.kinds, random);
  changed = cells.some((value, index) => value !== before[index]);
  return {
    cells,
    removed,
    chain,
    changed
  };
}

function collapsePass(cells, size, direction) {
  let removed = 0;
  for (let line = 0; line < size; line++) {
    const indices = lineIndices(size, direction, line);
    let segment = [];
    for (const index of indices) {
      if (cells[index] === BLOCKER) {
        const result = resolveSegment(cells, segment);
        removed += result.removed;
        segment = [];
      } else {
        segment.push(index);
      }
    }
    const result = resolveSegment(cells, segment);
    removed += result.removed;
  }
  return { removed };
}

function resolveSegment(cells, indices) {
  if (!indices.length) return { removed: 0 };
  const values = indices.map((index) => cells[index]).filter((value) => value >= 0);
  const settled = [
    ...values,
    ...Array.from({ length: indices.length - values.length }, () => EMPTY)
  ];
  indices.forEach((index, cursor) => { cells[index] = settled[cursor]; });
  const matchIndexes = new Set();
  for (let index = 0; index < settled.length;) {
    if (settled[index] < 0) {
      index++;
      continue;
    }
    let end = index + 1;
    while (end < settled.length && settled[end] === settled[index]) end++;
    if (end - index >= 3) {
      for (let cursor = index; cursor < end; cursor++) matchIndexes.add(cursor);
    }
    index = end;
  }
  if (matchIndexes.size) {
    const survivors = settled.filter((_, index) => !matchIndexes.has(index) && settled[index] >= 0);
    const next = [
      ...survivors,
      ...Array.from({ length: indices.length - survivors.length }, () => EMPTY)
    ];
    indices.forEach((index, cursor) => { cells[index] = next[cursor]; });
  }
  return { removed: matchIndexes.size };
}

function lineIndices(size, direction, line) {
  const indices = [];
  if (direction === "up" || direction === "down") {
    for (let row = 0; row < size; row++) indices.push(row * size + line);
  } else {
    for (let column = 0; column < size; column++) indices.push(line * size + column);
  }
  if (direction === "down" || direction === "right") indices.reverse();
  return indices;
}

function spawnTile(cells, size, direction, kinds, random) {
  const edge = [];
  if (direction === "up") {
    for (let column = 0; column < size; column++) edge.push((size - 1) * size + column);
  } else if (direction === "right") {
    for (let row = 0; row < size; row++) edge.push(row * size);
  } else if (direction === "down") {
    for (let column = 0; column < size; column++) edge.push(column);
  } else {
    for (let row = 0; row < size; row++) edge.push(row * size + size - 1);
  }
  const candidates = edge.filter((index) => cells[index] === EMPTY);
  if (!candidates.length) {
    for (let index = 0; index < cells.length; index++) {
      if (cells[index] === EMPTY) candidates.push(index);
    }
  }
  if (!candidates.length) return;
  const index = candidates[Math.floor(random() * candidates.length)];
  cells[index] = Math.floor(random() * kinds);
}

function makeBlockers(settings, random) {
  const blocked = new Set();
  if (!settings.blockers) return blocked;
  const candidates = [];
  for (let row = 1; row < settings.size - 1; row++) {
    for (let column = 1; column < settings.size - 1; column++) {
      candidates.push(row * settings.size + column);
    }
  }
  while (blocked.size < settings.blockers && candidates.length) {
    const index = Math.floor(random() * candidates.length);
    blocked.add(candidates.splice(index, 1)[0]);
  }
  return blocked;
}

function seedOpeningMatches(cells, settings, blocked) {
  let written = 0;
  for (let row = 0; row < settings.size && written < 3; row++) {
    for (let column = 0; column <= settings.size - 3 && written < 3; column++) {
      const indices = [row * settings.size + column, row * settings.size + column + 1, row * settings.size + column + 2];
      if (indices.every((index) => !blocked.has(index))) {
        indices.forEach((index) => { cells[index] = written % settings.kinds; });
        written++;
      }
    }
  }
}

function colorValue(value) {
  return ["#e17258", "#2d9b78", "#4b79b8", "#d5a63d", "#8c66a7", "#2c9a9a", "#ca6684"][value % 7];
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

function hashText(value) {
  let hash = 2166136261;
  for (const char of String(value)) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function randomSeed() {
  return Math.floor(Math.random() * 4294967296) >>> 0;
}

function utcDate() {
  return new Date().toISOString().slice(0, 10);
}

function readChallenge(value) {
  if (!value) return null;
  const match = /^([0-9a-z]+)\.([0-9a-z]+)\.([0-9a-z]+)$/i.exec(value);
  if (!match) return null;
  const seed = Number.parseInt(match[1], 36);
  const stage = Number.parseInt(match[2], 36);
  const target = Number.parseInt(match[3], 36);
  if (![seed, stage, target].every(Number.isFinite)) return null;
  return { seed: seed >>> 0, stage: Math.max(0, Math.min(STAGES.length - 1, stage)), target: Math.max(1, target) };
}

function roundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}
