import {
  bestScore,
  formatCount,
  gameShell,
  isGameControlTarget,
  paintGameIcons,
  saveBest,
  setStatus,
  shareResult,
  stat,
  textButton
} from "./common.js";

const SIZE = 16;
const TICK_MS = 125;
const VECTORS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 }
};

export function mount(root, { ui, language }) {
  let snake = [];
  let food = 0;
  let direction = "right";
  let nextDirection = "right";
  let score = 0;
  let started = false;
  let paused = false;
  let ended = false;
  let timerId = 0;

  root.innerHTML = gameShell({
    title: ui,
    variant: "snake",
    stats: [
      stat(ui.score, "game-score"),
      stat(ui.best, "game-best", formatCount(bestScore("snake-circuit"), language))
    ].join(""),
    board: `<div class="snake-board" id="game-board" role="group" tabindex="0" aria-label="${ui.snakeTitle}"></div>`,
    status: ui.ready,
    actions: [
      textButton("play", ui.play, "toggle", "button-primary"),
      textButton("rotate-ccw", ui.newGame, "new"),
      `<div class="snake-pad" role="group" aria-label="${ui.snakeTitle}">
        <button class="icon-button" type="button" data-direction="up" aria-label="${ui.up}" title="${ui.up}"><i data-lucide="arrow-up"></i></button>
        <button class="icon-button" type="button" data-direction="left" aria-label="${ui.left}" title="${ui.left}"><i data-lucide="arrow-left"></i></button>
        <button class="icon-button" type="button" data-direction="down" aria-label="${ui.down}" title="${ui.down}"><i data-lucide="arrow-down"></i></button>
        <button class="icon-button" type="button" data-direction="right" aria-label="${ui.right}" title="${ui.right}"><i data-lucide="arrow-right"></i></button>
      </div>`
    ].join(""),
    hint: ui.snakeHint
  });

  const boardElement = root.querySelector("#game-board");
  const render = () => {
    const snakeCells = new Set(snake.map(({ x, y }) => y * SIZE + x));
    boardElement.innerHTML = Array.from({ length: SIZE * SIZE }, (_, index) => {
      const isSnake = snakeCells.has(index);
      const isHead = snake[0]?.x === index % SIZE && snake[0]?.y === Math.floor(index / SIZE);
      return `<div class="snake-cell${isSnake ? " is-snake" : ""}${isHead ? " is-head" : ""}${index === food ? " is-food" : ""}" aria-hidden="true"></div>`;
    }).join("");
    root.querySelector("#game-score").textContent = formatCount(score, language);
    root.querySelector("#game-best").textContent = formatCount(saveBest("snake-circuit", score), language);
    const toggle = root.querySelector('[data-game-action="toggle"]');
    const isRunning = started && !paused;
    if (toggle.dataset.gameRunning !== String(isRunning)) {
      toggle.dataset.gameRunning = String(isRunning);
      const icon = document.createElement("i");
      icon.dataset.lucide = isRunning ? "pause" : "play";
      icon.setAttribute("aria-hidden", "true");
      const label = document.createElement("span");
      label.textContent = isRunning ? ui.pause : ui.play;
      toggle.replaceChildren(icon, label);
      paintGameIcons(root);
    }
  };

  const placeFood = () => {
    const occupied = new Set(snake.map(({ x, y }) => y * SIZE + x));
    const available = Array.from({ length: SIZE * SIZE }, (_, index) => index).filter((index) => !occupied.has(index));
    if (!available.length) {
      food = -1;
      return false;
    }
    food = available[Math.floor(Math.random() * available.length)];
    return true;
  };

  const stop = () => {
    if (timerId) window.clearInterval(timerId);
    timerId = 0;
  };

  const reset = () => {
    stop();
    snake = [
      { x: 7, y: 8 },
      { x: 6, y: 8 },
      { x: 5, y: 8 }
    ];
    direction = "right";
    nextDirection = "right";
    score = 0;
    started = false;
    paused = false;
    ended = false;
    placeFood();
    setStatus(root, ui.ready);
    render();
  };

  const endGame = () => {
    ended = true;
    started = false;
    stop();
    setStatus(root, ui.gameOver, "error");
    render();
  };

  const winGame = () => {
    ended = true;
    started = false;
    stop();
    setStatus(root, ui.youWin, "success");
    render();
  };

  const tick = () => {
    if (!started || paused || ended) return;
    direction = nextDirection;
    const vector = VECTORS[direction];
    const head = { x: snake[0].x + vector.x, y: snake[0].y + vector.y };
    if (head.x < 0 || head.x >= SIZE || head.y < 0 || head.y >= SIZE) return endGame();
    const nextIndex = head.y * SIZE + head.x;
    const eating = nextIndex === food;
    const collisionBody = eating ? snake : snake.slice(0, -1);
    if (collisionBody.some((part) => part.x === head.x && part.y === head.y)) return endGame();
    snake.unshift(head);
    if (eating) {
      score += 1;
      saveBest("snake-circuit", score);
      if (snake.length === SIZE * SIZE) return winGame();
      if (!placeFood()) return winGame();
      setStatus(root, `${ui.score}: ${formatCount(score, language)} ${ui.points}`);
    } else {
      snake.pop();
    }
    render();
  };

  const start = () => {
    if (ended) reset();
    started = true;
    paused = false;
    setStatus(root, ui.snakeHint);
    stop();
    timerId = window.setInterval(tick, TICK_MS);
    render();
  };

  const steer = (value) => {
    if (!VECTORS[value] || value === ({ up: "down", down: "up", left: "right", right: "left" })[direction]) return;
    nextDirection = value;
    if (!started) start();
  };

  const onKey = (event) => {
    if (!(event.target instanceof Node) || !root.contains(event.target)) return;
    if (!boardElement.contains(event.target) && !boardElement.contains(document.activeElement)) return;
    const keyDirections = {
      ArrowUp: "up", w: "up", W: "up",
      ArrowDown: "down", s: "down", S: "down",
      ArrowLeft: "left", a: "left", A: "left",
      ArrowRight: "right", d: "right", D: "right"
    };
    if (keyDirections[event.key] && !isGameControlTarget(event.target)) {
      event.preventDefault();
      steer(keyDirections[event.key]);
    } else if (event.code === "Space" && !event.repeat && !isGameControlTarget(event.target)) {
      event.preventDefault();
      toggle();
    }
  };

  const toggle = () => {
    if (!started || ended) return start();
    paused = !paused;
    setStatus(root, paused ? ui.ready : ui.snakeHint);
    render();
  };

  root.addEventListener("keydown", onKey);
  boardElement.addEventListener("pointerdown", () => {
    boardElement.focus({ preventScroll: true });
  });
  root.addEventListener("click", (event) => {
    const action = event.target.closest("[data-game-action]")?.dataset.gameAction;
    if (action === "new") reset();
    if (action === "toggle") toggle();
    if (action === "share") {
      shareResult(root, `${ui.snakeTitle}: ${formatCount(score, language)} ${ui.points}`, ui.copied);
    }
    const directionButton = event.target.closest("[data-direction]");
    if (directionButton) steer(directionButton.dataset.direction);
  });

  reset();
  paintGameIcons(root);
}
