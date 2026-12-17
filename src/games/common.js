import {
  createIcons,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Download,
  Flag,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Eye
} from "lucide";

const iconSet = {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Download,
  Flag,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Eye
};

export function paintGameIcons(root) {
  createIcons({ icons: iconSet, root });
}

export function gameShell({ title, stats, board, status, actions, hint, variant }) {
  return `<div class="game-frame game-${variant}">
    <div class="game-frame-head">
      <div class="game-stats">${stats}</div>
      <button class="icon-button game-share" type="button" data-game-action="share" title="${escape(title.shareResult)}" aria-label="${escape(title.shareResult)}"><i data-lucide="share-2"></i></button>
    </div>
    <div class="game-board-wrap">${board}</div>
    <p class="game-live" id="game-status" aria-live="polite">${escape(status)}</p>
    <div class="game-controls">${actions}</div>
    <p class="game-hint">${escape(hint)}</p>
  </div>`;
}

export function stat(label, id, initial = "0") {
  return `<div class="game-stat"><span>${escape(label)}</span><strong id="${id}">${initial}</strong></div>`;
}

export function iconButton(icon, label, action, extra = "") {
  return `<button class="icon-button game-icon-action ${extra}" type="button" data-game-action="${action}" title="${escape(label)}" aria-label="${escape(label)}"><i data-lucide="${icon}"></i></button>`;
}

export function textButton(icon, label, action, extra = "") {
  return `<button class="button game-text-action ${extra}" type="button" data-game-action="${action}"><i data-lucide="${icon}"></i><span>${escape(label)}</span></button>`;
}

export function setStatus(root, message, variant = "") {
  const status = root.querySelector("#game-status");
  if (!status) return;
  status.textContent = message;
  status.dataset.state = variant;
}

export function bestScore(key) {
  try {
    return Number(localStorage.getItem(`buma-play:${key}:best`) ?? 0) || 0;
  } catch {
    return 0;
  }
}

export function bestTime(key) {
  try {
    const stored = localStorage.getItem(`buma-play:${key}:best-time`);
    if (stored === null) return null;
    const value = Number(stored);
    return Number.isFinite(value) && value >= 0 ? value : null;
  } catch {
    return null;
  }
}

export function saveBest(key, score) {
  const best = Math.max(bestScore(key), score);
  try {
    localStorage.setItem(`buma-play:${key}:best`, String(best));
  } catch {
    // The current run remains playable if storage is unavailable.
  }
  return best;
}

export function saveBestTime(key, seconds) {
  const previous = bestTime(key);
  const best = previous === null ? seconds : Math.min(previous, seconds);
  try {
    localStorage.setItem(`buma-play:${key}:best-time`, String(best));
  } catch {
    // The current run remains playable if storage is unavailable.
  }
  return best;
}

export async function shareResult(root, message, copyLabel) {
  const url = window.location.href;
  const text = `${message}\n${url}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, text, url });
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
  setStatus(root, copyLabel, "success");
}

export function formatCount(value, language) {
  return new Intl.NumberFormat(language).format(value);
}

export function isGameControlTarget(target) {
  return target instanceof Element && Boolean(target.closest(
    "input, textarea, select, button, a, [contenteditable='true']"
  ));
}

export function escape(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
