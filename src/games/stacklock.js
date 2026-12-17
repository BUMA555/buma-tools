import {
  bestScore,
  escape,
  formatCount,
  gameShell,
  paintGameIcons,
  saveBest,
  setStatus,
  stat,
  textButton
} from "./common.js";

// A non-matching tray can hold at most six tiles before the next pick loses.
const TRAY_LIMIT = 7;
const LEVELS = [
  { symbols: 4, lanes: 3 },
  { symbols: 6, lanes: 4 },
  { symbols: 9, lanes: 6 }
];
const TILES = [
  { mark: "◆", color: "#b94f43", background: "#fff0e9" },
  { mark: "✦", color: "#167b68", background: "#e5f5ef" },
  { mark: "◉", color: "#4e6898", background: "#edf1fc" },
  { mark: "▲", color: "#95640e", background: "#fff5d7" },
  { mark: "✚", color: "#a74c70", background: "#fcecf3" },
  { mark: "⬟", color: "#6e5b91", background: "#f1ebfb" },
  { mark: "●", color: "#4f7047", background: "#eef5e8" },
  { mark: "✿", color: "#bd6239", background: "#fff0e7" },
  { mark: "⬢", color: "#287c88", background: "#e7f5f7" }
];

export function mount(root, { ui = {}, language = "en" } = {}) {
  const nestedCopy = ui.tileStackCopy;
  const copy = nestedCopy?.[language] ?? nestedCopy ?? ui;
  const words = {
    daily: text(copy.daily, "Daily"),
    campaign: text(copy.campaign, "Campaign"),
    stage: text(copy.stage, "Stage"),
    tilesLeft: text(copy.tilesLeft, "Tiles left"),
    tray: text(copy.tray, "Tray"),
    matchHint: text(copy.matchHint, "Pick tiles and match three of a kind."),
    stageClear: text(copy.stageClear, "Stage cleared"),
    nextStage: text(copy.nextStage, "Next stage"),
    retry: text(copy.retry, "Try again"),
    challenge: text(copy.challenge, "Challenge"),
    shareDaily: text(copy.shareDaily, "Share daily puzzle"),
    saveCard: text(ui.download, "Download")
  };
  const labels = {
    score: text(ui.score, "Score"),
    best: text(ui.best, "Best"),
    moves: text(ui.moves, "Moves"),
    newGame: text(ui.newGame, "New game"),
    gameOver: text(ui.gameOver, "Game over"),
    shareResult: text(ui.shareResult, "Share result"),
    copied: text(ui.copied, "Challenge link copied"),
    youWin: text(ui.youWin, "You win"),
    ready: ""
  };

  let mode = "daily";
  let challenge = readChallenge(new URLSearchParams(window.location.search).get("challenge"));
  let runDate = challenge?.date ?? utcDate();
  let runSeed = challenge?.seed ?? hashText(runDate);
  let stageIndex = 0;
  let score = 0;
  let moves = 0;
  let stacks = [];
  let tray = [];
  let ended = false;
  let failed = false;
  let stageCleared = false;

  root.innerHTML = gameShell({
    title: { ...ui, shareResult: labels.shareResult },
    variant: "unlock",
    stats: [
      stat(labels.score, "game-score"),
      stat(labels.best, "game-best", formatCount(bestScore("unlock-match"), language)),
      stat(labels.moves, "game-moves")
    ].join(""),
    board: `<div class="unlock-game">
      <div class="unlock-mode-switch" role="group" aria-label="${escape(words.challenge)}"
        style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;padding:4px;border:1px solid var(--line);border-radius:7px;background:#f3f7f4">
        <button class="button unlock-mode is-selected" type="button" data-mode="daily" aria-pressed="true"><i data-lucide="flag" aria-hidden="true"></i><span>${escape(words.daily)}</span></button>
        <button class="button unlock-mode" type="button" data-mode="campaign" aria-pressed="false"><i data-lucide="play" aria-hidden="true"></i><span>${escape(words.campaign)}</span></button>
      </div>
      <div class="unlock-stage-row" style="display:flex;justify-content:space-between;gap:10px;margin:12px 0 8px;color:var(--muted);font-size:12px">
        <strong id="unlock-stage" style="color:var(--ink)"></strong>
        <span id="unlock-left"></span>
      </div>
      <div class="unlock-stacks" id="game-board" role="group" aria-label="${escape(words.matchHint)}"
        style="display:grid;grid-template-columns:repeat(auto-fit,minmax(58px,1fr));gap:clamp(5px,1.7vw,10px);align-items:end"></div>
      <div class="unlock-tray" style="margin-top:14px">
        <div style="display:flex;justify-content:space-between;gap:10px;margin-bottom:6px;color:var(--muted);font-size:12px">
          <strong style="color:var(--ink)">${escape(words.tray)}</strong>
          <span id="unlock-tray-count" aria-live="polite"></span>
        </div>
        <div id="unlock-tray" role="list" aria-label="${escape(words.tray)}"
          style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;min-height:42px;padding:5px;border:1px solid var(--line);border-radius:6px;background:#f7f9f7"></div>
      </div>
    </div>`,
    status: labels.ready,
    actions: [
      textButton("rotate-ccw", labels.newGame, "new", "button-primary"),
      textButton("download", words.saveCard, "save-card"),
      `<button class="button game-text-action unlock-next is-hidden" type="button" data-game-action="next"><i data-lucide="play" aria-hidden="true"></i><span>${escape(words.nextStage)}</span></button>`,
      `<button class="button game-text-action unlock-retry is-hidden" type="button" data-game-action="retry"><i data-lucide="rotate-ccw" aria-hidden="true"></i><span>${escape(words.retry)}</span></button>`
    ].join(""),
    hint: words.matchHint
  });

  const stacksElement = root.querySelector("#game-board");
  const trayElement = root.querySelector("#unlock-tray");

  function render(focusLane = null) {
    const totalTiles = stacks.reduce((sum, stack) => sum + stack.length, 0);
    root.querySelector("#unlock-stage").textContent = interpolateStage(words.stage, stageIndex + 1, LEVELS.length);
    root.querySelector("#unlock-left").textContent = interpolateCount(words.tilesLeft, totalTiles);
    root.querySelector("#game-score").textContent = formatCount(score, language);
    root.querySelector("#game-best").textContent = formatCount(saveBest("unlock-match", score), language);
    root.querySelector("#game-moves").textContent = formatCount(moves, language);

    root.querySelectorAll("[data-mode]").forEach((button) => {
      const selected = button.dataset.mode === mode;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });

    stacksElement.innerHTML = stacks.map((stack, laneIndex) => {
      const symbolIndex = stack[0];
      const tile = symbolIndex === undefined ? null : TILES[symbolIndex];
      const coveredCount = Math.max(0, stack.length - 1);
      const tileId = tile
        ? `${stageIndex + 1}-${laneIndex}-${stack.length - 1}`
        : `${stageIndex + 1}-${laneIndex}-empty`;
      const label = tile
        ? `${words.matchHint}: ${tile.mark}, ${formatCount(stack.length, language)} ${words.tilesLeft}`
        : `${words.tilesLeft}: 0`;
      const layers = Array.from({ length: Math.min(coveredCount, 3) }, (_, layer) =>
        `<span aria-hidden="true" style="position:absolute;left:${8 + layer * 3}px;right:${8 + layer * 3}px;bottom:${8 + layer * 4}px;height:46px;border:1px solid #c7d3cb;border-radius:6px;background:#e7eee9;box-shadow:0 1px 2px rgb(24 52 39 / 8%)"></span>`
      ).join("");
      return `<button class="unlock-stack" type="button" data-game-action="pick-tile" data-stack="${laneIndex}" data-tile-id="${tileId}" data-kind="${symbolIndex ?? ""}" aria-label="${escape(label)}" title="${escape(label)}"
        aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home End"
        ${!tile || ended || stageCleared ? "disabled" : ""}
        style="position:relative;display:block;width:100%;height:108px;min-width:0;padding:8px 5px 18px;border:1px solid ${tile ? "#c7d3cb" : "#e0e6e1"};border-radius:7px;background:${tile ? "#f7faf8" : "#f0f3f1"};cursor:${tile && !ended && !stageCleared ? "pointer" : "default"};opacity:${tile ? "1" : ".55"}">
        ${layers}
        <span aria-hidden="true" style="position:absolute;inset:10px 5px 22px;display:grid;place-items:center;border:1px solid ${tile?.color ?? "#d5ddd7"};border-radius:5px;background:${tile?.background ?? "#f5f7f5"};color:${tile?.color ?? "#87918a"};font-size:28px;font-weight:750;line-height:1">${tile?.mark ?? "·"}</span>
        <span aria-hidden="true" style="position:absolute;right:6px;bottom:4px;color:var(--muted);font-size:10px;line-height:1">${formatCount(stack.length, language)}</span>
      </button>`;
    }).join("");

    trayElement.innerHTML = Array.from({ length: TRAY_LIMIT }, (_, index) => {
      const symbolIndex = tray[index];
      const tile = symbolIndex === undefined ? null : TILES[symbolIndex];
      return `<span role="listitem"${tile ? ` aria-label="${escape(tile.mark)}"` : " aria-hidden=\"true\""}
        style="display:grid;aspect-ratio:1;min-width:0;place-items:center;border:1px solid ${tile?.color ?? "#e1e7e2"};border-radius:4px;background:${tile?.background ?? "#fff"};color:${tile?.color ?? "transparent"};font-size:clamp(13px,4vw,20px);font-weight:750">${tile?.mark ?? ""}</span>`;
    }).join("");
    root.querySelector("#unlock-tray-count").textContent = `${formatCount(tray.length, language)}/${TRAY_LIMIT}`;
    root.querySelector('[data-game-action="next"]').classList.toggle("is-hidden", !stageCleared || stageIndex === LEVELS.length - 1);
    root.querySelector('[data-game-action="retry"]').classList.toggle("is-hidden", !ended);
    paintGameIcons(root);

    if (focusLane !== null) {
      const available = stacksElement.querySelector(`[data-stack="${focusLane}"]:not(:disabled)`);
      const fallback = stacksElement.querySelector(".unlock-stack:not(:disabled)") ??
        root.querySelector('[data-game-action="next"]:not(.is-hidden)') ??
        root.querySelector('[data-game-action="retry"]:not(.is-hidden)');
      (available ?? fallback)?.focus();
    }
  }

  function loadStage(index, focusLane = 0) {
    stageIndex = index;
    const generated = generateStage(runSeed, index);
    stacks = generated.stacks;
    tray = [];
    stageCleared = false;
    render(focusLane);
  }

  function startRun(nextMode = mode, nextChallenge = null) {
    mode = nextMode;
    challenge = nextMode === "daily" ? nextChallenge : null;
    runDate = challenge?.date ?? utcDate();
    runSeed = challenge?.seed ?? (mode === "daily"
      ? hashText(runDate)
      : Math.floor(Math.random() * 4294967296));
    stageIndex = 0;
    score = 0;
    moves = 0;
    ended = false;
    failed = false;
    stageCleared = false;
    loadStage(0, 0);
    setStatus(root, labels.ready);
  }

  function pickTile(laneIndex) {
    if (ended || stageCleared) return;
    const stack = stacks[laneIndex];
    if (!stack?.length) return;
    const symbolIndex = stack.shift();
    tray.push(symbolIndex);
    moves++;
    const matching = tray.filter((item) => item === symbolIndex).length;
    if (matching === 3) {
      let removed = 0;
      tray = tray.filter((item) => {
        if (item === symbolIndex && removed < 3) {
          removed++;
          return false;
        }
        return true;
      });
      score += 100;
      saveBest("unlock-match", score);
    }

    if (tray.length >= TRAY_LIMIT) {
      ended = true;
      failed = true;
      setStatus(root, labels.gameOver, "error");
    } else if (stacks.every((item) => item.length === 0)) {
      stageCleared = true;
      if (stageIndex === LEVELS.length - 1) {
        ended = true;
        setStatus(root, labels.youWin, "success");
      } else {
        setStatus(root, words.stageClear, "success");
      }
    }
    render(laneIndex);
  }

  async function shareChallenge() {
    const url = new URL(window.location.href);
    url.searchParams.set("challenge", `${runDate}.${runSeed.toString(36)}`);
    const resultLabel = mode === "daily" ? words.shareDaily : words.challenge;
    const result = `${resultLabel}: ${formatCount(score, language)} ${labels.score}${failed ? ` · ${labels.gameOver}` : ended ? ` · ${labels.youWin}` : ""}`;
    const text = `${result}\n${url.toString()}`;
    const file = await buildShareFile();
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
    const file = await buildShareFile();
    if (!file) return;
    const anchor = document.createElement("a");
    anchor.href = URL.createObjectURL(file);
    anchor.download = file.name;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
  }

  function buildShareFile() {
    return new Promise((resolve) => {
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 630;
      const context = canvas.getContext("2d");
      if (!context) {
        resolve(null);
        return;
      }

      context.fillStyle = "#eef4f0";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#245c4b";
      context.fillRect(0, 0, 18, canvas.height);
      context.fillStyle = "#ffffff";
      roundRect(context, 56, 48, 1088, 534, 18);
      context.fill();
      context.fillStyle = "#245c4b";
      context.font = "700 24px system-ui, sans-serif";
      context.fillText("STACKLOCK", 96, 112);
      context.fillStyle = "#63756b";
      context.font = "500 18px system-ui, sans-serif";
      context.fillText(mode === "daily" ? words.daily : words.campaign, 96, 146);

      context.fillStyle = "#17251f";
      context.font = "700 46px system-ui, sans-serif";
      context.fillText(`${words.stage} ${stageIndex + 1}/${LEVELS.length}`, 96, 224);
      context.fillStyle = failed ? "#b94f43" : ended ? "#167b68" : "#7a6a20";
      context.font = "700 30px system-ui, sans-serif";
      const stateText = failed
        ? labels.gameOver
        : ended
          ? labels.youWin
          : stageCleared
            ? words.stageClear
            : `${words.tilesLeft}: ${stacks.reduce((sum, stack) => sum + stack.length, 0)}`;
      context.fillText(stateText, 96, 274);

      context.fillStyle = "#17251f";
      context.font = "700 28px system-ui, sans-serif";
      context.fillText(`${labels.score}: ${formatCount(score, language)}`, 96, 352);
      context.fillStyle = "#63756b";
      context.font = "500 20px system-ui, sans-serif";
      context.fillText(`${labels.moves}: ${formatCount(moves, language)}`, 96, 391);
      context.fillText(`${words.tray}: ${tray.length}/${TRAY_LIMIT}`, 96, 428);

      tray.forEach((symbolIndex, index) => {
        const tile = TILES[symbolIndex];
        const x = 96 + index * 58;
        context.fillStyle = tile.background;
        context.strokeStyle = tile.color;
        context.lineWidth = 2;
        roundRect(context, x, 470, 48, 48, 8);
        context.fill();
        context.stroke();
        context.fillStyle = tile.color;
        context.font = "700 25px system-ui, sans-serif";
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(tile.mark, x + 24, 494);
      });

      context.fillStyle = "#f5f8f6";
      roundRect(context, 680, 176, 408, 344, 14);
      context.fill();
      context.fillStyle = "#63756b";
      context.font = "600 18px system-ui, sans-serif";
      context.fillText(`${words.tilesLeft}: ${stacks.reduce((sum, stack) => sum + stack.length, 0)}`, 708, 216);
      stacks.slice(0, 4).forEach((stack, index) => {
        const x = 708 + index * 88;
        const face = stack.length ? TILES[stack[0]] : null;
        const depth = Math.min(stack.length, 3);
        for (let layer = depth - 1; layer >= 0; layer--) {
          context.fillStyle = layer === 0 && face ? face.background : "#e8eeea";
          context.strokeStyle = layer === 0 && face ? face.color : "#c7d3cb";
          context.lineWidth = 2;
          roundRect(context, x + layer * 4, 286 + layer * 7, 70, 94, 9);
          context.fill();
          context.stroke();
        }
        if (face) {
          context.fillStyle = face.color;
          context.font = "700 34px system-ui, sans-serif";
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.fillText(face.mark, x + 35, 330);
        }
        context.textAlign = "center";
        context.textBaseline = "alphabetic";
        context.fillStyle = "#63756b";
        context.font = "600 15px system-ui, sans-serif";
        context.fillText(formatCount(stack.length, language), x + 35, 410);
      });

      context.textAlign = "start";
      context.textBaseline = "alphabetic";
      context.fillStyle = "#63756b";
      context.font = "500 17px system-ui, sans-serif";
      const canonical = document.querySelector('link[rel="canonical"]')?.href ?? window.location.href;
      const siteHost = new URL(canonical).host;
      context.fillText(`${runDate}  ·  ${siteHost}`, 96, 552);
      canvas.toBlob((blob) => {
        resolve(blob ? new File([blob], `stacklock-${runDate}.png`, { type: "image/png" }) : null);
      }, "image/png");
    });
  }

  function onKeyDown(event) {
    const button = event.target.closest?.("[data-stack]");
    if (!button || !stacksElement.contains(button)) return;
    const available = [...stacksElement.querySelectorAll(".unlock-stack:not(:disabled)")];
    if (!available.length) return;
    let nextIndex = available.indexOf(button);
    if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = available.length - 1;
    else if (["ArrowLeft", "ArrowUp"].includes(event.key)) nextIndex = (nextIndex - 1 + available.length) % available.length;
    else if (["ArrowRight", "ArrowDown"].includes(event.key)) nextIndex = (nextIndex + 1) % available.length;
    else return;
    event.preventDefault();
    available[nextIndex].focus();
  }

  root.addEventListener("keydown", onKeyDown);
  root.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const modeButton = target?.closest("[data-mode]");
    if (modeButton) {
      const requestedMode = modeButton.dataset.mode;
      if (requestedMode !== mode) startRun(requestedMode);
      return;
    }

    const stackButton = target?.closest("[data-stack]");
    if (stackButton && stacksElement.contains(stackButton)) {
      pickTile(Number(stackButton.dataset.stack));
      return;
    }

    const action = target?.closest("[data-game-action]")?.dataset.gameAction;
    if (action === "share") shareChallenge();
    if (action === "save-card") saveShareCard();
    if (action === "new" || action === "retry") startRun(mode, mode === "daily" ? challenge : null);
    if (action === "next" && stageCleared && stageIndex < LEVELS.length - 1) loadStage(stageIndex + 1, 0);
  });

  loadStage(0, 0);
  paintGameIcons(root);
}

function roundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}

function generateStage(runSeed, stageIndex) {
  const settings = LEVELS[stageIndex];
  const random = randomFor(runSeed ^ Math.imul(stageIndex + 1, 0x45d9f3b));
  const symbols = shuffle(Array.from({ length: settings.symbols }, (_, index) => index), random);
  const groups = [];
  for (let index = 0; index < symbols.length; index += 3) groups.push(symbols.slice(index, index + 3));
  const route = [];

  for (const group of groups) {
    if (group.length === 1) {
      route.push(group[0], group[0], group[0]);
      continue;
    }
    for (let round = 0; round < 3; round++) route.push(...shuffle(group, random));
  }

  const stacks = Array.from({ length: settings.lanes }, () => []);
  route.forEach((symbol, index) => stacks[index % settings.lanes].push(symbol));
  if (!verifyKnownRoute(stacks, route)) {
    throw new Error(`Generated an unsolvable unlock-match stage: ${stageIndex + 1}`);
  }
  return { stacks, route };
}

function verifyKnownRoute(stacks, route) {
  const heads = Array(stacks.length).fill(0);
  const matches = Array(TILES.length).fill(0);
  let traySize = 0;

  for (let index = 0; index < route.length; index++) {
    const lane = index % stacks.length;
    const symbol = route[index];
    if (stacks[lane][heads[lane]++] !== symbol) return false;
    matches[symbol]++;
    traySize++;
    if (matches[symbol] === 3) {
      matches[symbol] = 0;
      traySize -= 3;
    }
    if (traySize >= TRAY_LIMIT && index < route.length - 1) return false;
  }
  return traySize === 0 &&
    heads.every((head, lane) => head === stacks[lane].length) &&
    matches.every((count) => count === 0);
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
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const swap = Math.floor(random() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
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
  const match = /^(\d{4}-\d{2}-\d{2})\.([0-9a-z]+)$/i.exec(value);
  if (match && isUtcDate(match[1])) {
    const seed = Number.parseInt(match[2], 36);
    if (Number.isFinite(seed)) return { date: match[1], seed: seed >>> 0 };
  }
  const seedOnly = /^[0-9a-z]+$/i.test(value) ? Number.parseInt(value, 36) : NaN;
  return {
    date: utcDate(),
    seed: Number.isFinite(seedOnly) ? seedOnly >>> 0 : hashText(value)
  };
}

function isUtcDate(value) {
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function text(value, fallback) {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function interpolateStage(template, current, total) {
  if (/\{(?:current|total)\}/.test(template)) {
    return template.replaceAll("{current}", String(current)).replaceAll("{total}", String(total));
  }
  return `${template} ${current}/${total}`;
}

function interpolateCount(template, count) {
  if (template.includes("{count}")) return template.replaceAll("{count}", String(count));
  return `${template}: ${count}`;
}
