import {
  escape,
  formatCount,
  gameShell,
  paintGameIcons,
  setStatus,
  stat,
  textButton
} from "./common.js";

const STAGE_COUNT = 3;
const DIRECTION_MASK = 15;
const SPIN = 1;

export function mount(root, { ui = {}, language = "en" } = {}) {
  const gameText = ui.turngateCopy ?? ui;
  const commonText = ui;
  const words = {
    daily: pick(ui.daily, "Daily"),
    campaign: pick(ui.campaign, "Campaign"),
    stage: pick(ui.stage, "Stage"),
    stageClear: pick(ui.stageClear, "Stage cleared"),
    nextStage: pick(ui.nextStage, "Next stage"),
    challenge: pick(ui.challenge, "Challenge a friend"),
    retry: pick(ui.retry, "Try again"),
    title: pick(gameText.title, "Turngate"),
    rule: pick(gameText.rule, "Every move rotates all gates clockwise."),
    hint: pick(gameText.hint, "Tap a lit neighboring tile or use the arrow keys."),
    par: pick(gameText.par, "Par"),
    beat: pick(gameText.beat, "Beat"),
    targetMissed: pick(gameText.targetMissed, "Target missed"),
    start: pick(gameText.start, "Start"),
    exit: pick(gameText.exit, "Exit"),
    wall: pick(gameText.wall, "Wall"),
    gate: pick(gameText.gate, "Gate"),
    floor: pick(gameText.floor, "Floor"),
    stuck: pick(gameText.stuck, "No route from here. Try another path."),
    shareDaily: pick(ui.shareDaily, "Today's shared maze"),
    saveCard: pick(ui.download, "Download")
  };
  const labels = {
    newGame: pick(commonText.newGame, "New game"),
    moves: pick(commonText.moves, "Moves"),
    best: pick(commonText.best, "Best"),
    gameOver: pick(commonText.gameOver, "Game over"),
    youWin: pick(commonText.youWin, "You win"),
    shareResult: pick(commonText.shareResult, "Share result"),
    copied: pick(commonText.copied, "Challenge link copied"),
    ready: ""
  };

  const challenge = readChallenge(new URLSearchParams(window.location.search).get("challenge"));
  let mode = challenge ? "challenge" : "daily";
  let seed = challenge?.seed ?? hashText(utcDate());
  let stageIndex = challenge?.stage ?? 0;
  let targetMoves = challenge?.target ?? null;
  let board = null;
  let position = 0;
  let phase = 0;
  let moves = 0;
  let route = [];
  let won = false;
  let ended = false;
  let stageCleared = false;
  let statusText = labels.ready;
  let statusState = "";

  root.innerHTML = gameShell({
    title: { ...ui, shareResult: labels.shareResult },
    variant: "turngate",
    stats: [
      stat(words.stage, "turngate-stage", "1/3"),
      stat(labels.moves, "turngate-moves"),
      stat(labels.best, "turngate-best", "—")
    ].join(""),
    board: `<div class="turngate-game">
      <div class="turngate-mode-switch" role="group" aria-label="${escape(words.challenge)}">
        <button class="button turngate-mode" type="button" data-mode="daily" aria-pressed="true">${escape(words.daily)}</button>
        <button class="button turngate-mode" type="button" data-mode="campaign" aria-pressed="false">${escape(words.campaign)}</button>
      </div>
      <div class="turngate-board-head">
        <strong id="turngate-board-title"></strong>
        <span id="turngate-target"></span>
      </div>
      <div class="turngate-board" id="game-board" role="group" aria-label="${escape(words.title)}"></div>
      <p class="turngate-rule" id="turngate-rule"></p>
    </div>`,
    status: labels.ready,
    actions: [
      textButton("rotate-ccw", labels.newGame, "new", "button-primary"),
      textButton("download", words.saveCard, "save-card"),
      `<button class="button game-text-action turngate-next is-hidden" type="button" data-game-action="next"><i data-lucide="play" aria-hidden="true"></i><span>${escape(words.nextStage)}</span></button>`,
      `<button class="button game-text-action turngate-retry is-hidden" type="button" data-game-action="retry"><i data-lucide="rotate-ccw" aria-hidden="true"></i><span>${escape(words.retry)}</span></button>`
    ].join(""),
    hint: words.hint
  });

  const boardElement = root.querySelector("#game-board");

  function render(focusIndex = null) {
    const legal = new Set(legalMoves(board, position, phase));
    const stageName = interpolateStage(words.stage, stageIndex + 1, STAGE_COUNT);
    const par = parMoves(board);
    const target = targetMoves ?? par;
    root.querySelector("#turngate-stage").textContent = `${formatCount(stageIndex + 1, language)}/${STAGE_COUNT}`;
    root.querySelector("#turngate-moves").textContent = formatCount(moves, language);
    root.querySelector("#turngate-best").textContent = formatCount(bestFor(stageIndex), language) || "—";
    root.querySelector("#turngate-board-title").textContent = stageName;
    root.querySelector("#turngate-target").textContent =
      `${words.par}: ${formatCount(par, language)} · ${words.beat}: ${formatCount(target, language)}`;
    root.querySelector("#turngate-rule").textContent = words.rule;
    boardElement.style.setProperty("--turngate-size", board.size);
    boardElement.innerHTML = board.cells.map((cell, index) => {
      const mask = currentMask(cell, phase);
      const isStart = index === board.start;
      const isExit = index === board.exit;
      const isPlayer = index === position;
      const available = legal.has(index);
      const label = isPlayer
        ? words.start
        : isExit
          ? words.exit
          : cell.kind === "wall"
            ? words.wall
            : cell.kind === "gate"
              ? words.gate
              : words.floor;
      const row = Math.floor(index / board.size) + 1;
      const column = index % board.size + 1;
      const trail = route.includes(index) && !isPlayer;
      const visual = isPlayer
        ? `<span class="turngate-player" aria-hidden="true"></span>`
        : isExit
          ? `<span class="turngate-exit" aria-hidden="true">✦</span>`
          : isStart
            ? `<span class="turngate-start" aria-hidden="true">●</span>`
            : cell.kind === "wall"
              ? `<span class="turngate-wall" aria-hidden="true"></span>`
              : cell.kind === "gate"
                ? gateSvg(mask)
                : `<span class="turngate-floor" aria-hidden="true"></span>`;
      return `<button class="turngate-cell is-${cell.kind}${available ? " is-reachable" : ""}${isPlayer ? " is-player" : ""}${isExit ? " is-exit" : ""}${trail ? " is-trail" : ""}"
        type="button" data-cell-index="${index}" data-row="${row}" data-col="${column}"
        aria-label="${escape(`${label}, ${formatCount(row, language)}, ${formatCount(column, language)}`)}"
        title="${escape(`${label}, ${row}:${column}`)}"
        ${!available || ended || stageCleared ? "disabled" : ""}>${visual}</button>`;
    }).join("");
    root.querySelectorAll("[data-mode]").forEach((button) => {
      const selected = button.dataset.mode === mode || (mode === "challenge" && button.dataset.mode === "daily");
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    root.querySelector('[data-game-action="next"]').classList.toggle(
      "is-hidden",
      !stageCleared || mode === "challenge" || stageIndex >= STAGE_COUNT - 1
    );
    root.querySelector('[data-game-action="retry"]').classList.toggle("is-hidden", !ended || won);
    setStatus(root, statusText, statusState);
    paintGameIcons(root);
    if (focusIndex !== null) {
      const focusTarget = boardElement.querySelector(`[data-cell-index="${focusIndex}"]:not(:disabled)`) ??
        boardElement.querySelector(".turngate-cell.is-reachable:not(:disabled)");
      focusTarget?.focus();
    }
  }

  function loadStage(index, focusIndex = null) {
    stageIndex = index;
    board = generateStage(seed, index);
    position = board.start;
    phase = 0;
    moves = 0;
    route = [position];
    won = false;
    ended = false;
    stageCleared = false;
    statusText = labels.ready;
    statusState = "";
    render(focusIndex);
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

  function moveTo(nextPosition) {
    if (ended || stageCleared || !legalMoves(board, position, phase).includes(nextPosition)) return;
    position = nextPosition;
    moves++;
    phase = (phase + SPIN) % 4;
    route.push(position);

    if (position === board.exit) {
      won = true;
      stageCleared = true;
      saveBestFor(stageIndex, moves);
      if (mode === "challenge" || stageIndex === STAGE_COUNT - 1) {
        ended = true;
        statusText = targetMoves && moves > targetMoves
          ? `${labels.youWin} · ${words.targetMissed}`
          : labels.youWin;
      } else {
        statusText = words.stageClear;
      }
      statusState = "success";
    } else if (moves >= board.moveLimit) {
      ended = true;
      statusText = labels.gameOver;
      statusState = "error";
    } else if (legalMoves(board, position, phase).length === 0) {
      ended = true;
      statusText = words.stuck;
      statusState = "error";
    }
    render(position);
  }

  function onKeyDown(event) {
    if (ended || stageCleared || !["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft"].includes(event.key)) return;
    if (event.target instanceof HTMLElement && event.target.closest("button") &&
        !boardElement.contains(event.target)) return;
    event.preventDefault();
    const direction = {
      ArrowUp: 0,
      ArrowRight: 1,
      ArrowDown: 2,
      ArrowLeft: 3
    }[event.key];
    const next = neighbor(position, direction, board.size);
    if (next !== null) moveTo(next);
  }

  async function shareChallenge() {
    const target = won ? moves : Math.max(parMoves(board) + 3, targetMoves ?? 0);
    const url = new URL(window.location.href);
    url.searchParams.set("challenge", `${seed.toString(36)}.${stageIndex.toString(36)}.${target.toString(36)}`);
    const modeLabel = mode === "daily" ? words.shareDaily : words.challenge;
    const text = `${words.title} · ${modeLabel}\n${interpolateStage(words.stage, stageIndex + 1, STAGE_COUNT)} · ${formatCount(moves, language)} ${labels.moves}\n${words.par}: ${formatCount(board.solution.length, language)} · ${words.beat} ${formatCount(target, language)}\n${url.toString()}`;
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
    const target = won ? moves : Math.max(parMoves(board) + 3, targetMoves ?? 0);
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
      context.fillStyle = "#e8f1eb";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#1c684f";
      context.fillRect(0, 0, 16, canvas.height);
      context.fillStyle = "#fff";
      roundRect(context, 48, 42, 1104, 546, 18);
      context.fill();
      context.fillStyle = "#1c684f";
      context.font = "700 25px system-ui, sans-serif";
      context.fillText("TURNGATE", 88, 105);
      context.fillStyle = "#68766e";
      context.font = "500 18px system-ui, sans-serif";
      context.fillText(mode === "daily" ? words.shareDaily : words.challenge, 88, 138);
      context.fillStyle = "#17241e";
      context.font = "700 42px system-ui, sans-serif";
      context.fillText(interpolateStage(words.stage, stageIndex + 1, STAGE_COUNT), 88, 218);
      context.fillStyle = won ? "#1c684f" : "#b34b3e";
      context.font = "700 30px system-ui, sans-serif";
      context.fillText(`${formatCount(moves, language)} ${labels.moves}`, 88, 276);
      context.fillStyle = "#68766e";
      context.font = "600 20px system-ui, sans-serif";
      context.fillText(`${words.par}: ${formatCount(parMoves(board), language)} · ${words.beat}: ${formatCount(target, language)}`, 88, 317);
      drawShareBoard(context);
      context.fillStyle = "#68766e";
      context.font = "500 17px system-ui, sans-serif";
      context.fillText(`${utcDate()} · ${new URL(document.querySelector('link[rel="canonical"]')?.href ?? window.location.href).host}`, 88, 548);
      context.fillText(won ? labels.youWin : statusText || words.challenge, 88, 504);
      canvas.toBlob((blob) => {
        resolve(blob ? new File([blob], `turngate-${seed.toString(36)}.png`, { type: "image/png" }) : null);
      }, "image/png");
    });
  }

  function drawShareBoard(context) {
    const cellSize = Math.min(54, 310 / board.size);
    const gap = 4;
    const width = board.size * cellSize + (board.size - 1) * gap;
    const left = 1050 - width;
    const top = 160;
    board.cells.forEach((cell, index) => {
      const row = Math.floor(index / board.size);
      const column = index % board.size;
      const x = left + column * (cellSize + gap);
      const y = top + row * (cellSize + gap);
      context.fillStyle = cell.kind === "wall" ? "#46534c" : cell.kind === "gate" ? "#eaf4ee" : "#f8faf8";
      context.fillRect(x, y, cellSize, cellSize);
      if (cell.kind === "gate") {
        const mask = currentMask(cell, phase);
        context.strokeStyle = "#267760";
        context.lineWidth = Math.max(3, cellSize * 0.085);
        context.lineCap = "round";
        for (let direction = 0; direction < 4; direction++) {
          if (mask & (1 << direction)) {
            const [dx, dy] = directionVector(direction);
            context.beginPath();
            context.moveTo(x + cellSize / 2, y + cellSize / 2);
            context.lineTo(x + cellSize / 2 + dx * cellSize * 0.34, y + cellSize / 2 + dy * cellSize * 0.34);
            context.stroke();
          }
        }
      }
      if (index === board.start || index === position) {
        context.fillStyle = "#e17452";
        context.beginPath();
        context.arc(x + cellSize / 2, y + cellSize / 2, cellSize * 0.19, 0, Math.PI * 2);
        context.fill();
      }
      if (index === board.exit) {
        context.fillStyle = "#d9b344";
        context.beginPath();
        context.arc(x + cellSize / 2, y + cellSize / 2, cellSize * 0.18, 0, Math.PI * 2);
        context.fill();
      }
    });
  }

  let pointerStart = null;
  let suppressClick = false;
  boardElement.addEventListener("pointerdown", (event) => {
    pointerStart = { x: event.clientX, y: event.clientY };
  });
  boardElement.addEventListener("pointerup", (event) => {
    if (!pointerStart) return;
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 38) return;
    suppressClick = true;
    setTimeout(() => { suppressClick = false; }, 0);
    const direction = Math.abs(dx) > Math.abs(dy)
      ? (dx > 0 ? 1 : 3)
      : (dy > 0 ? 2 : 0);
    const next = neighbor(position, direction, board.size);
    if (next !== null) moveTo(next);
  });
  boardElement.addEventListener("pointercancel", () => { pointerStart = null; });

  root.addEventListener("keydown", onKeyDown);
  root.addEventListener("click", (event) => {
    if (suppressClick) {
      suppressClick = false;
      event.preventDefault();
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    const modeButton = target?.closest("[data-mode]");
    if (modeButton) {
      const requestedMode = modeButton.dataset.mode;
      if (requestedMode !== mode) startRun(requestedMode);
      return;
    }
    const cellButton = target?.closest("[data-cell-index]");
    if (cellButton && boardElement.contains(cellButton)) {
      moveTo(Number(cellButton.dataset.cellIndex));
      return;
    }
    const action = target?.closest("[data-game-action]")?.dataset.gameAction;
    if (action === "share") shareChallenge();
    if (action === "save-card") saveShareCard();
    if (action === "new") startRun(mode, mode === "challenge" ? challenge : null);
    if (action === "retry") loadStage(stageIndex);
    if (action === "next" && stageCleared && stageIndex < STAGE_COUNT - 1) loadStage(stageIndex + 1);
  });

  loadStage(stageIndex);
  paintGameIcons(root);

  function pick(value, fallback) {
    return typeof value === "string" && value.trim() ? value : fallback;
  }
}

export function generateStage(seed, stageIndex) {
  if (stageIndex === 0) return tutorialStage();
  const size = stageIndex === 1 ? 5 : 6;
  const minimum = stageIndex === 1 ? 12 : 16;
  for (let attempt = 0; attempt < 80; attempt++) {
    const random = randomFor((seed ^ Math.imul(stageIndex + 1, 0x45d9f3b) ^ Math.imul(attempt + 1, 0x9e3779b1)) >>> 0);
    const path = randomPath(size, minimum + Math.floor(random() * 3), random);
    if (!path) continue;
    const candidate = boardFromPath(path, size, random);
    if (!isValidRoute(candidate, path)) continue;
    const solution = findSolution(candidate);
    if (solution && solution.length - 1 >= minimum && solution.length <= size * size) {
      return { ...candidate, solution, moveLimit: solution.length + (stageIndex === 1 ? 5 : 7) };
    }
  }
  const fallback = fallbackStage(size, stageIndex);
  if (!fallback) throw new Error(`Unable to generate a solvable Turngate stage: ${stageIndex}`);
  return fallback;
}

export function findSolution(board) {
  const startState = { position: board.start, phase: 0, path: [board.start] };
  const queue = [startState];
  const visited = new Set([`${board.start}:0`]);
  for (let cursor = 0; cursor < queue.length; cursor++) {
    const state = queue[cursor];
    if (state.position === board.exit) return state.path;
    for (const next of legalMoves(board, state.position, state.phase)) {
      const nextPhase = (state.phase + SPIN) % 4;
      const key = `${next}:${nextPhase}`;
      if (visited.has(key)) continue;
      visited.add(key);
      queue.push({ position: next, phase: nextPhase, path: [...state.path, next] });
    }
  }
  return null;
}

function tutorialStage() {
  const size = 3;
  const path = [6, 3, 4, 1, 2];
  const cells = Array.from({ length: size * size }, () => ({ kind: "wall", baseMask: 0 }));
  cells[path[0]] = { kind: "floor", baseMask: DIRECTION_MASK };
  cells[path.at(-1)] = { kind: "floor", baseMask: DIRECTION_MASK };
  for (let index = 1; index < path.length - 1; index++) {
    const cellIndex = path[index];
    const arrivalSide = directionBetween(cellIndex, path[index - 1], size);
    const departureSide = directionBetween(cellIndex, path[index + 1], size);
    const phaseAtArrival = index - 1;
    const openingAtArrival = bit(arrivalSide) | bit((departureSide + 3) % 4);
    cells[cellIndex] = {
      kind: "gate",
      baseMask: rotateMask(openingAtArrival, -phaseAtArrival)
    };
  }
  const board = { size, cells, start: path[0], exit: path.at(-1) };
  const solution = findSolution(board);
  return { ...board, solution, moveLimit: solution.length - 1 + 2 };
}

function randomPath(size, minimum, random) {
  const start = (size - 1) * size;
  const exit = size - 1;
  const path = [start];
  const visited = new Set(path);
  let budget = size === 5 ? 12000 : 50000;

  function search(position) {
    if (--budget <= 0) return null;
    if (position === exit) return path.length - 1 >= minimum ? [...path] : null;
    if (path.length - 1 >= size * size - 1) return null;
    const row = Math.floor(position / size);
    const column = position % size;
    const neighbors = [
      row > 0 ? position - size : -1,
      column < size - 1 ? position + 1 : -1,
      row < size - 1 ? position + size : -1,
      column > 0 ? position - 1 : -1
    ].filter((next) => next >= 0 && !visited.has(next));
    for (let index = neighbors.length - 1; index > 0; index--) {
      const swap = Math.floor(random() * (index + 1));
      [neighbors[index], neighbors[swap]] = [neighbors[swap], neighbors[index]];
    }
    for (const next of neighbors) {
      if (next === exit && path.length < minimum) continue;
      const nextRow = Math.floor(next / size);
      const nextColumn = next % size;
      const distance = Math.abs(nextRow) + Math.abs(size - 1 - nextColumn);
      if (path.length + distance > size * size) continue;
      visited.add(next);
      path.push(next);
      const result = search(next);
      if (result) return result;
      path.pop();
      visited.delete(next);
      if (budget <= 0) return null;
    }
    return null;
  }

  return search(start);
}

export function boardFromPath(path, size, random) {
  const cells = Array.from({ length: size * size }, () => ({ kind: "wall", baseMask: 0 }));
  for (let index = 0; index < path.length; index++) {
    const position = path[index];
    if (index === 0 || index === path.length - 1) {
      cells[position] = { kind: "floor", baseMask: DIRECTION_MASK };
      continue;
    }
    const arrivalSide = directionBetween(position, path[index - 1], size);
    const departureSide = directionBetween(position, path[index + 1], size);
    const phaseAtArrival = index - 1;
    const openingAtArrival = bit(arrivalSide) | bit((departureSide + 3) % 4);
    cells[position] = { kind: "gate", baseMask: rotateMask(openingAtArrival, -phaseAtArrival) };
  }

  const pathSet = new Set(path);
  for (let index = 0; index < cells.length; index++) {
    if (pathSet.has(index)) continue;
    const roll = random();
    if (roll < 0.18) {
      cells[index] = { kind: "floor", baseMask: DIRECTION_MASK };
    } else if (roll < 0.44) {
      const pair = randomPair(random);
      cells[index] = { kind: "gate", baseMask: pair };
    }
  }
  return { size, cells, start: path[0], exit: path.at(-1) };
}

export function isValidRoute(board, path) {
  let phase = 0;
  for (let index = 0; index < path.length - 1; index++) {
    if (!legalMoves(board, path[index], phase).includes(path[index + 1])) return false;
    phase = (phase + SPIN) % 4;
  }
  return path[0] === board.start && path.at(-1) === board.exit;
}

function fallbackStage(size, stageIndex) {
  const paths = size === 5
    ? [
        [20, 15, 10, 5, 0, 1, 2, 7, 12, 17, 18, 13, 8, 3, 4],
        [20, 15, 10, 11, 12, 7, 2, 1, 0, 5, 6, 7, 8, 9, 4]
      ]
    : [
        [30, 24, 18, 12, 6, 0, 1, 2, 3, 9, 15, 21, 27, 28, 22, 16, 10, 4, 5],
        [30, 24, 18, 12, 6, 0, 1, 2, 8, 14, 20, 26, 32, 33, 27, 21, 15, 9, 3, 4, 5]
      ];
  for (const path of paths) {
    if (new Set(path).size !== path.length) continue;
    if (path.some((cell, index) => index > 0 && path[index - 1] === cell)) continue;
    const candidate = boardFromPath(path, size, randomFor(stageIndex + path.length));
    const solution = findSolution(candidate);
    if (solution) return { ...candidate, solution, moveLimit: solution.length - 1 + (stageIndex === 1 ? 5 : 7) };
  }
  return null;
}

function legalMoves(board, position, phase) {
  const current = board.cells[position];
  const mask = currentMask(current, phase);
  const moves = [];
  for (let direction = 0; direction < 4; direction++) {
    if (!(mask & bit(direction))) continue;
    const next = neighbor(position, direction, board.size);
    if (next === null) continue;
    if (currentMask(board.cells[next], phase) & bit((direction + 2) % 4)) moves.push(next);
  }
  return moves;
}

function currentMask(cell, phase) {
  if (!cell || cell.kind === "wall") return 0;
  return cell.kind === "floor" ? DIRECTION_MASK : rotateMask(cell.baseMask, phase);
}

function neighbor(position, direction, size) {
  const row = Math.floor(position / size);
  const column = position % size;
  if (direction === 0) return row > 0 ? position - size : null;
  if (direction === 1) return column < size - 1 ? position + 1 : null;
  if (direction === 2) return row < size - 1 ? position + size : null;
  return column > 0 ? position - 1 : null;
}

function directionBetween(position, next, size) {
  if (next === position - size) return 0;
  if (next === position + 1 && Math.floor(next / size) === Math.floor(position / size)) return 1;
  if (next === position + size) return 2;
  if (next === position - 1 && Math.floor(next / size) === Math.floor(position / size)) return 3;
  throw new Error("Path contains non-adjacent cells");
}

function bit(direction) {
  return 1 << ((direction + 4) % 4);
}

function rotateMask(mask, turns) {
  const normalized = ((turns % 4) + 4) % 4;
  let result = mask;
  for (let turn = 0; turn < normalized; turn++) {
    result = 0;
    for (let direction = 0; direction < 4; direction++) {
      if (mask & bit(direction)) result |= bit((direction + 1) % 4);
    }
    mask = result;
  }
  return result;
}

function randomPair(random) {
  const direction = Math.floor(random() * 4);
  const turn = random() < 0.5 ? 1 : 2;
  return bit(direction) | bit((direction + turn) % 4);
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

function randomSeed() {
  const cryptoSeed = globalThis.crypto?.getRandomValues?.(new Uint32Array(1))?.[0];
  return cryptoSeed ?? Math.floor(Math.random() * 4294967296);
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
  const match = /^([0-9a-z]+)\.([0-2])\.([0-9a-z]+)$/i.exec(value);
  if (!match) return null;
  const seed = Number.parseInt(match[1], 36);
  const stage = Number.parseInt(match[2], 36);
  const target = Number.parseInt(match[3], 36);
  if (![seed, stage, target].every(Number.isFinite)) return null;
  return { seed: seed >>> 0, stage, target };
}

function bestFor(stageIndex) {
  try {
    const value = Number(localStorage.getItem(`buma-play:turngate:best:${stageIndex}`));
    return Number.isFinite(value) && value > 0 ? value : 0;
  } catch {
    return 0;
  }
}

function parMoves(board) {
  return Math.max(0, board.solution.length - 1);
}

function saveBestFor(stageIndex, moves) {
  const best = bestFor(stageIndex);
  if (!best || moves < best) {
    try {
      localStorage.setItem(`buma-play:turngate:best:${stageIndex}`, String(moves));
    } catch {
      // Keep the game playable when storage is blocked.
    }
  }
}

function interpolateStage(template, current, total) {
  if (/\{(?:current|total)\}/.test(template)) {
    return template.replaceAll("{current}", String(current)).replaceAll("{total}", String(total));
  }
  return `${template} ${current}/${total}`;
}

function gateSvg(mask) {
  const ends = [
    { x: 16, y: 3 },
    { x: 29, y: 16 },
    { x: 16, y: 29 },
    { x: 3, y: 16 }
  ];
  const ports = ends.filter((_, direction) => mask & bit(direction));
  const lines = ports.map(({ x, y }) =>
    `<path d="M16 16 L${x} ${y}"></path>`
  ).join("");
  return `<svg class="turngate-glyph" viewBox="0 0 32 32" aria-hidden="true">${lines}<circle cx="16" cy="16" r="2.4"></circle></svg>`;
}

function directionVector(direction) {
  return [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0]
  ][direction];
}

function roundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}
