import {
  bestTime,
  formatCount,
  gameShell,
  paintGameIcons,
  saveBestTime,
  setStatus,
  shareResult,
  stat,
  textButton
} from "./common.js";

const WIDTH = 10;
const HEIGHT = 10;
const MINE_TOTAL = 15;
const NEIGHBORS = [
  [-1, -1], [0, -1], [1, -1],
  [-1, 0], [1, 0],
  [-1, 1], [0, 1], [1, 1]
];

export function mount(root, { ui, language }) {
  let cells = [];
  let firstMove = true;
  let ended = false;
  let won = false;
  let mode = "reveal";
  let flags = 0;
  let elapsed = 0;
  let timerId = 0;
  let startedAt = 0;
  const savedBest = bestTime("minesweeper");

  root.innerHTML = gameShell({
    title: ui,
    variant: "mines",
    stats: [
      stat(ui.time, "game-time", `0 ${ui.seconds}`),
      stat(ui.best, "game-best", savedBest !== null
        ? `${formatCount(savedBest, language)} ${ui.seconds}`
        : "-"),
      stat(ui.mines, "game-mines", MINE_TOTAL),
      stat(ui.flags, "game-flags")
    ].join(""),
    board: `<div class="mine-board" id="game-board" role="group" aria-label="${ui.minesTitle}"></div>`,
    status: ui.mineHint,
    actions: [
      textButton("rotate-ccw", ui.newGame, "new", "button-primary"),
      `<div class="mine-modes" role="group" aria-label="${ui.flags}">
        <button class="button mine-mode is-selected" type="button" data-mine-mode="reveal" aria-pressed="true"><i data-lucide="eye"></i><span>${ui.revealMode}</span></button>
        <button class="button mine-mode" type="button" data-mine-mode="flag" aria-pressed="false"><i data-lucide="flag"></i><span>${ui.flagMode}</span></button>
      </div>`
    ].join(""),
    hint: ui.mineHint
  });

  const boardElement = root.querySelector("#game-board");
  const indexAt = (x, y) => y * WIDTH + x;

  const stopTimer = () => {
    if (timerId) window.clearInterval(timerId);
    timerId = 0;
  };

  const showTime = () => {
    const current = startedAt ? elapsed + Math.floor((Date.now() - startedAt) / 1000) : elapsed;
    root.querySelector("#game-time").textContent = `${formatCount(current, language)} ${ui.seconds}`;
  };

  const render = () => {
    const activeCell = document.activeElement?.closest?.("[data-cell]");
    const focusIndex = activeCell && boardElement.contains(activeCell)
      ? activeCell.dataset.cell
      : null;
    boardElement.innerHTML = cells.map((cell, index) => {
      const row = Math.floor(index / WIDTH) + 1;
      const column = index % WIDTH + 1;
      const classes = [
        "mine-cell",
        cell.revealed && "is-open",
        cell.flagged && "is-flagged",
        ended && cell.mine && "is-mine"
      ].filter(Boolean).join(" ");
      const isMineShown = ended && cell.mine;
      const content = isMineShown
        ? "●"
        : cell.flagged && !cell.revealed
        ? "⚑"
        : cell.revealed
          ? (cell.mine ? "●" : (cell.adjacent || ""))
          : "";
      const label = isMineShown
        ? `${ui.mines}, ${row}, ${column}`
        : cell.revealed
          ? `${cell.mine ? ui.mines : ui.safeCell}, ${row}, ${column}, ${cell.adjacent}`
          : cell.flagged
            ? `${ui.markCell}, ${row}, ${column}`
            : `${ui.revealMode}, ${row}, ${column}`;
      return `<button class="${classes}" type="button" data-cell="${index}" aria-label="${label}" aria-pressed="${cell.flagged}">${content}</button>`;
    }).join("");
    root.querySelector("#game-flags").textContent = formatCount(flags, language);
    root.querySelector("#game-mines").textContent = formatCount(MINE_TOTAL, language);
    const best = bestTime("minesweeper");
    root.querySelector("#game-best").textContent = best !== null
      ? `${formatCount(best, language)} ${ui.seconds}`
      : "-";
    showTime();
    if (focusIndex !== null) {
      boardElement.querySelector(`[data-cell="${focusIndex}"]`)?.focus({ preventScroll: true });
    }
  };

  const reset = () => {
    stopTimer();
    cells = Array.from({ length: WIDTH * HEIGHT }, () => ({
      mine: false, revealed: false, flagged: false, adjacent: 0
    }));
    firstMove = true;
    ended = false;
    won = false;
    flags = 0;
    elapsed = 0;
    startedAt = 0;
    mode = "reveal";
    root.querySelectorAll("[data-mine-mode]").forEach((button) => {
      const selected = button.dataset.mineMode === mode;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    setStatus(root, ui.mineHint);
    render();
  };

  const adjacentIndexes = (index) => {
    const x = index % WIDTH;
    const y = Math.floor(index / WIDTH);
    return NEIGHBORS.map(([dx, dy]) => {
      const nextX = x + dx;
      const nextY = y + dy;
      return nextX >= 0 && nextX < WIDTH && nextY >= 0 && nextY < HEIGHT
        ? indexAt(nextX, nextY)
        : -1;
    }).filter((neighborIndex) => neighborIndex >= 0);
  };

  const placeMines = (safeIndex) => {
    const safe = new Set([safeIndex]);
    adjacentIndexes(safeIndex).forEach((index) => safe.add(index));
    const candidates = cells.map((_, index) => index).filter((index) => !safe.has(index));
    for (let index = candidates.length - 1; index > 0; index--) {
      const swap = Math.floor(Math.random() * (index + 1));
      [candidates[index], candidates[swap]] = [candidates[swap], candidates[index]];
    }
    candidates.slice(0, MINE_TOTAL).forEach((index) => { cells[index].mine = true; });
    cells.forEach((cell, index) => {
      cell.adjacent = adjacentIndexes(index).filter((neighborIndex) => cells[neighborIndex].mine).length;
    });
    firstMove = false;
  };

  const startTimer = () => {
    if (timerId || ended) return;
    startedAt = Date.now();
    timerId = window.setInterval(showTime, 250);
  };

  const finish = (win) => {
    ended = true;
    won = win;
    if (startedAt) elapsed += Math.floor((Date.now() - startedAt) / 1000);
    startedAt = 0;
    stopTimer();
    if (win) {
      saveBestTime("minesweeper", elapsed);
      setStatus(root, ui.youWin, "success");
    } else {
      setStatus(root, ui.gameOver, "error");
    }
  };

  const reveal = (index) => {
    if (ended || cells[index].revealed || cells[index].flagged) return;
    if (firstMove) placeMines(index);
    startTimer();
    const cell = cells[index];
    cell.revealed = true;
    if (cell.mine) {
      finish(false);
      render();
      return;
    }
    if (!cell.adjacent) {
      const pending = [index];
      while (pending.length) {
        const currentIndex = pending.pop();
        const current = cells[currentIndex];
        for (const neighborIndex of adjacentIndexes(currentIndex)) {
          const neighbor = cells[neighborIndex];
          if (neighbor.revealed || neighbor.flagged || neighbor.mine) continue;
          neighbor.revealed = true;
          if (!neighbor.adjacent) pending.push(neighborIndex);
        }
        current.revealed = true;
      }
    }
    if (cells.filter((item) => item.revealed && !item.mine).length === WIDTH * HEIGHT - MINE_TOTAL) {
      finish(true);
    }
    render();
  };

  const toggleFlag = (index) => {
    if (ended || cells[index].revealed) return;
    if (!cells[index].flagged && flags >= MINE_TOTAL) return;
    cells[index].flagged = !cells[index].flagged;
    flags += cells[index].flagged ? 1 : -1;
    render();
  };

  root.addEventListener("click", (event) => {
    const action = event.target.closest("[data-game-action]")?.dataset.gameAction;
    if (action === "new") reset();
    if (action === "share") {
      const message = `${ui.minesTitle}: ${won ? ui.youWin : ui.score} · ${formatCount(elapsed, language)} ${ui.seconds}`;
      shareResult(root, message, ui.copied);
    }
    const modeButton = event.target.closest("[data-mine-mode]");
    if (modeButton) {
      mode = modeButton.dataset.mineMode;
      root.querySelectorAll("[data-mine-mode]").forEach((button) => {
        const selected = button.dataset.mineMode === mode;
        button.classList.toggle("is-selected", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
    }
    const cellButton = event.target.closest("[data-cell]");
    if (cellButton && boardElement.contains(cellButton)) {
      const index = Number(cellButton.dataset.cell);
      if (mode === "flag") toggleFlag(index);
      else reveal(index);
    }
  });
  boardElement.addEventListener("contextmenu", (event) => {
    const cellButton = event.target.closest("[data-cell]");
    if (!cellButton) return;
    event.preventDefault();
    toggleFlag(Number(cellButton.dataset.cell));
  });

  reset();
  paintGameIcons(root);
}
