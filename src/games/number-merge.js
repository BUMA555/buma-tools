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

const SIZE = 4;
const GOAL = 2048;

export function mount(root, { ui, language }) {
  let board = Array(SIZE * SIZE).fill(0);
  let score = 0;
  let moves = 0;
  let won = false;
  let gameOver = false;
  let keepPlaying = false;
  let touchStart = null;

  root.innerHTML = gameShell({
    title: ui,
    variant: "merge",
    stats: [
      stat(ui.score, "game-score"),
      stat(ui.best, "game-best", formatCount(bestScore("number-merge"), language)),
      stat(ui.moves, "game-moves")
    ].join(""),
    board: `<div class="merge-board" id="game-board" role="grid" tabindex="0" aria-label="${ui.mergeTitle}"></div>`,
    status: ui.ready,
    actions: [
      textButton("rotate-ccw", ui.newGame, "new", "button-primary"),
      textButton("play", ui.continueGame, "continue", "is-hidden")
    ].join(""),
    hint: ui.mergeHint
  });

  const boardElement = root.querySelector("#game-board");
  const render = () => {
    boardElement.innerHTML = board.map((value, index) => {
      const row = Math.floor(index / SIZE) + 1;
      const column = index % SIZE + 1;
      const content = value ? formatCount(value, language) : "";
      return `<div class="merge-cell${value ? ` tile-value-${Math.min(value, 2048)}` : ""}" role="gridcell" aria-label="${row}, ${column}: ${content || "—"}">${content}</div>`;
    }).join("");
    root.querySelector("#game-score").textContent = formatCount(score, language);
    root.querySelector("#game-best").textContent = formatCount(saveBest("number-merge", score), language);
    root.querySelector("#game-moves").textContent = formatCount(moves, language);
    root.querySelector('[data-game-action="continue"]').classList.toggle("is-hidden", !won || keepPlaying);
  };

  const spawn = () => {
    const empty = board.flatMap((value, index) => value ? [] : [index]);
    if (!empty.length) return;
    const index = empty[Math.floor(Math.random() * empty.length)];
    board[index] = Math.random() < 0.9 ? 2 : 4;
  };

  const reset = () => {
    board = Array(SIZE * SIZE).fill(0);
    score = 0;
    moves = 0;
    won = false;
    gameOver = false;
    keepPlaying = false;
    spawn();
    spawn();
    setStatus(root, ui.ready);
    render();
  };

  const hasMoves = () => board.some((value) => value === 0) ||
    board.some((value, index) => value && (
      (index % SIZE < SIZE - 1 && value === board[index + 1]) ||
      (index < SIZE * (SIZE - 1) && value === board[index + SIZE])
    ));

  const move = (direction) => {
    if (gameOver || (won && !keepPlaying)) return;
    const before = board.join(",");
    let mergePoints = 0;
    for (let line = 0; line < SIZE; line++) {
      const indexes = Array.from({ length: SIZE }, (_, offset) => {
        if (direction === "left") return line * SIZE + offset;
        if (direction === "right") return line * SIZE + (SIZE - 1 - offset);
        if (direction === "up") return offset * SIZE + line;
        return (SIZE - 1 - offset) * SIZE + line;
      });
      const values = indexes.map((index) => board[index]).filter(Boolean);
      for (let index = 0; index < values.length - 1; index++) {
        if (values[index] !== values[index + 1]) continue;
        values[index] *= 2;
        mergePoints += values[index];
        values.splice(index + 1, 1);
      }
      while (values.length < SIZE) values.push(0);
      indexes.forEach((index, offset) => {
        board[index] = values[offset];
      });
    }
    if (board.join(",") === before) return;
    moves++;
    score += mergePoints;
    spawn();
    if (!won && board.includes(GOAL)) {
      won = true;
      setStatus(root, ui.youWin, "success");
    } else if (!hasMoves()) {
      gameOver = true;
      setStatus(root, ui.gameOver, "error");
    }
    render();
  };

  const onKey = (event) => {
    if (!(event.target instanceof Node) || !root.contains(event.target)) return;
    if (!boardElement.contains(event.target) && !boardElement.contains(document.activeElement)) return;
    const keys = {
      ArrowLeft: "left", a: "left", A: "left",
      ArrowRight: "right", d: "right", D: "right",
      ArrowUp: "up", w: "up", W: "up",
      ArrowDown: "down", s: "down", S: "down"
    };
    const direction = keys[event.key];
    if (!direction || event.altKey || event.ctrlKey || event.metaKey || isGameControlTarget(event.target)) return;
    event.preventDefault();
    move(direction);
  };
  root.addEventListener("keydown", onKey);
  root.addEventListener("click", (event) => {
    const action = event.target.closest("[data-game-action]")?.dataset.gameAction;
    if (action === "new") reset();
    if (action === "continue") {
      keepPlaying = true;
      setStatus(root, ui.mergeHint);
      render();
    }
    if (action === "share") {
      shareResult(root, `${ui.mergeTitle}: ${formatCount(score, language)} ${ui.points}`, ui.copied);
    }
  });
  boardElement.addEventListener("pointerdown", (event) => {
    boardElement.focus({ preventScroll: true });
    touchStart = { x: event.clientX, y: event.clientY };
  });
  boardElement.addEventListener("pointerup", (event) => {
    if (!touchStart) return;
    const dx = event.clientX - touchStart.x;
    const dy = event.clientY - touchStart.y;
    touchStart = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up"));
  });

  reset();
  paintGameIcons(root);
}
