import "./styles.css";
import "./games/games.css";
import {
  Bomb,
  createIcons,
  Search,
  Globe2,
  LayoutGrid,
  ShieldCheck,
  ChevronDown,
  ArrowUpRight,
  QrCode,
  Image,
  Files,
  FileOutput,
  Braces,
  Type,
  Binary,
  ChartNoAxesCombined,
  BadgePercent,
  Clock3,
  Ruler,
  Copy,
  Download,
  Trash2,
  Upload,
  FileText,
  Check,
  CircleAlert,
  ArrowRightLeft,
  Clipboard,
  Camera,
  Sparkles,
  RefreshCw,
  FilePlus2,
  Gamepad2,
  Grid2X2,
  Map,
  Captions,
  Radio,
  PanelsTopLeft
} from "lucide";
import { catalog, categoryKeys } from "./catalog.js";
import { games } from "./games/catalog.js";
import { gameCopy } from "./game-copy.js";
import { stacklockCopy } from "./games/stacklock-copy.js";
import { turngateCopy } from "./games/turngate-copy.js";
import { collapseCopy } from "./games/collapse-copy.js";
import { locales, supportedLocales } from "./locales.js";
import {
  calculateStreamBudget,
  extractSubtitleText,
  formatShortVideoCopy,
  formatSubtitles
} from "./creator-tools.js";

const site = window.__BUMA_TOOLS__ ?? {
  locale: "en", tool: null, game: null, gamesIndex: false, basePath: "/"
};
const localeCode = locales[site.locale] ? site.locale : "en";
const locale = locales[localeCode];
const ui = locale.ui;
const toolSlug = site.tool;
const gameSlug = site.game;
const gamesIndex = Boolean(site.gamesIndex);
const iconSet = {
  Bomb,
  Search,
  Globe2,
  LayoutGrid,
  ShieldCheck,
  ChevronDown,
  ArrowUpRight,
  QrCode,
  Image,
  Files,
  FileOutput,
  Braces,
  Type,
  Binary,
  ChartNoAxesCombined,
  BadgePercent,
  Clock3,
  Ruler,
  Copy,
  Download,
  Trash2,
  Upload,
  FileText,
  Check,
  CircleAlert,
  ArrowRightLeft,
  Clipboard,
  Camera,
  Sparkles,
  RefreshCw,
  FilePlus2,
  Gamepad2,
  Grid2X2,
  Map,
  Captions,
  Radio,
  PanelsTopLeft
};
let activeCategory = "all";
let activeSearch = "";

function paintIcons(root = document) {
  createIcons({ icons: iconSet, root });
}

paintIcons();
setupLanguagePicker();
setupSearch();
setupCategoryFilters();

function setupLanguagePicker() {
  const select = document.querySelector("#language-select");
  if (!select) return;
  select.innerHTML = supportedLocales.map((code) =>
    `<option value="${escapeAttr(code)}"${code === localeCode ? " selected" : ""}>${escapeHtml(locales[code].label)}</option>`
  ).join("");
  select.addEventListener("change", () => {
    const suffix = gameSlug
      ? `games/${gameSlug}/`
      : gamesIndex
        ? "games/"
        : toolSlug
          ? `${toolSlug}/`
          : "";
    const query = window.location.search;
    const hash = window.location.hash;
    window.location.href = `${site.basePath}${select.value}/${suffix}${query}${hash}`;
  });
}

function setupSearch() {
  const input = document.querySelector("#tool-search");
  if (!input) return;
  input.addEventListener("input", () => {
    activeSearch = input.value;
    filterCards();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !isEditable(event.target)) {
      event.preventDefault();
      input.focus();
    }
    if (event.key === "Escape" && document.activeElement === input) {
      input.value = "";
      activeSearch = "";
      filterCards();
      input.blur();
    }
  });
}

function setupCategoryFilters() {
  const buttons = [...document.querySelectorAll("[data-category-filter]")];
  if (!buttons.length) return;
  const allButton = document.createElement("button");
  allButton.type = "button";
  allButton.className = "category-chip is-selected";
  allButton.dataset.categoryFilter = "all";
  allButton.textContent = ui.allTools;
  document.querySelector(".category-strip")?.prepend(allButton);
  buttons.unshift(allButton);
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.categoryFilter;
      for (const item of buttons) item.classList.toggle("is-selected", item === button);
      filterCards();
    });
  });
}

function filterCards() {
  const normalized = activeSearch.trim().toLocaleLowerCase(localeCode);
  let count = 0;
  for (const card of document.querySelectorAll("[data-tool-card], [data-game-card]")) {
    const categoryMatch = !card.dataset.category || activeCategory === "all" || card.dataset.category === activeCategory;
    const terms = card.dataset.gameCard === "true"
      ? games.find((item) => item.slug === card.dataset.slug)?.searchTerms
      : catalog.find((item) => item.slug === card.dataset.slug)?.searchTerms;
    const textMatch = !normalized ||
      card.textContent.toLocaleLowerCase(localeCode).includes(normalized) ||
      (terms?.some((term) => term.toLocaleLowerCase(localeCode).includes(normalized)) ?? false);
    card.hidden = !(categoryMatch && textMatch);
    if (!card.hidden) count++;
  }
  const empty = document.querySelector("#empty-state");
  if (empty) empty.hidden = count > 0;
}

function setupTool() {
  if (!toolSlug) return;
  const root = document.querySelector("#tool-app");
  const renderer = toolRenderers[toolSlug];
  if (!root || !renderer) {
    if (root) root.innerHTML = `<p class="status-line is-error">${escapeHtml(ui.error)}</p>`;
    return;
  }
  renderer(root);
  paintIcons(root);
}

async function setupGame() {
  if (!gameSlug) return;
  const root = document.querySelector("#game-app");
  const loaders = {
    crossfall: () => import("./games/collapse.js"),
    "rotating-maze": () => import("./games/turngate.js"),
    stacklock: () => import("./games/stacklock.js"),
    "2048-number-merge": () => import("./games/number-merge.js"),
    minesweeper: () => import("./games/minesweeper.js"),
    "snake-game": () => import("./games/snake-circuit.js")
  };
  const load = loaders[gameSlug];
  if (!root || !load) {
    if (root) root.textContent = ui.error;
    return;
  }
  try {
    const game = await load();
    const ui = {
      ...gameCopy[localeCode].ui,
      ...(gameSlug === "crossfall" ? collapseCopy[localeCode] : {}),
      ...(gameSlug === "stacklock" || gameSlug === "rotating-maze" ? stacklockCopy[localeCode] : {}),
      ...(gameSlug === "rotating-maze" ? turngateCopy[localeCode] : {}),
      download: locale.ui.download
    };
    game.mount(root, { ui, language: localeCode });
  } catch (error) {
    console.error(`Failed to load game: ${gameSlug}`, error);
    root.textContent = ui.error;
  }
}

const toolRenderers = {
  "qr-code-generator": renderQr,
  "image-compressor": renderImageCompressor,
  "pdf-merger": (root) => renderPdfTool(root, false),
  "pdf-page-extractor": (root) => renderPdfTool(root, true),
  "json-formatter": renderJson,
  "text-counter": renderTextCounter,
  "base64-url-encoder": renderBase64,
  "profit-calculator": renderProfitCalculator,
  "discount-calculator": renderDiscountCalculator,
  "timestamp-converter": renderTimestamp,
  "unit-converter": renderUnitConverter,
  "subtitle-maker": renderSubtitleMaker,
  "subtitle-text-extractor": renderSubtitleTextExtractor,
  "short-video-copy-formatter": renderShortVideoCopyFormatter,
  "streaming-bitrate-calculator": renderStreamingBitrate,
  "video-cover-maker": renderVideoCover
};

setupTool();
setupGame();

function renderQr(root) {
  root.innerHTML = `<div class="tool-panel">
    <label class="field">${escapeHtml(ui.input)}
      <textarea id="qr-input" class="tool-textarea" rows="5" placeholder="https://example.com"></textarea>
    </label>
    <div class="field-grid">
      <label class="field">${escapeHtml(ui.quality)}
        <select id="qr-size"><option value="192">192 × 192</option><option value="256" selected>256 × 256</option><option value="384">384 × 384</option><option value="512">512 × 512</option></select>
      </label>
      <label class="field">${escapeHtml(ui.color)}
        <select id="qr-color"><option value="#103f37">#103F37</option><option value="#172521">#172521</option><option value="#146d5a">#146D5A</option></select>
      </label>
    </div>
    <div class="preview-grid">
      <div class="preview-box"><canvas id="qr-canvas" width="256" height="256"></canvas><span class="preview-label">${escapeHtml(ui.result)}</span></div>
      <div class="preview-box"><div class="field-hint">${escapeHtml(ui.browserOnly)}</div></div>
    </div>
    <div class="form-actions"><button class="button button-primary" id="qr-generate" type="button"><i data-lucide="qr-code"></i>${escapeHtml(ui.generate)}</button>
      <button class="button" id="qr-download" type="button"><i data-lucide="download"></i>${escapeHtml(ui.downloadPng)}</button></div>
    <p class="status-line" id="tool-status" aria-live="polite"></p>
  </div>`;
  const input = root.querySelector("#qr-input");
  const canvas = root.querySelector("#qr-canvas");
  const generate = async () => {
    if (!input.value.trim()) return setStatus(root, ui.invalidInput, "error");
    try {
      const { default: QRCode } = await import("qrcode");
      await QRCode.toCanvas(canvas, input.value.trim(), {
        width: Number(root.querySelector("#qr-size").value),
        margin: 2,
        color: { dark: root.querySelector("#qr-color").value, light: "#ffffff" },
        errorCorrectionLevel: "H"
      });
      setStatus(root, ui.success, "success");
    } catch {
      setStatus(root, ui.error, "error");
    }
  };
  root.querySelector("#qr-generate").addEventListener("click", generate);
  input.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") generate();
  });
  root.querySelector("#qr-download").addEventListener("click", () => downloadDataUrl(canvas.toDataURL("image/png"), "buma-qr-code.png"));
  input.value = "https://example.com";
  generate();
}

function renderImageCompressor(root) {
  root.innerHTML = `<div class="tool-panel">
    <label class="field">${escapeHtml(ui.selectFiles)}
      <input id="image-file" type="file" accept="image/jpeg,image/png,image/webp">
    </label>
    <div class="field-grid">
      <label class="field">${escapeHtml(ui.output)}
        <select id="image-format"><option value="image/webp">WebP</option><option value="image/jpeg">JPEG</option><option value="image/png">PNG</option></select>
      </label>
      <label class="field">${escapeHtml(ui.maxWidth)}
        <input id="image-width" type="number" min="64" max="12000" step="1" value="1920">
      </label>
    </div>
    <label class="field">${escapeHtml(ui.quality)}
      <input id="image-quality" type="range" min="20" max="100" value="82">
      <span class="field-hint" id="image-quality-label"></span>
    </label>
    <div class="preview-grid">
      <div class="preview-box"><img id="image-before" alt=""><span class="preview-label">${escapeHtml(ui.originalSize)}</span><strong id="image-before-size">-</strong></div>
      <div class="preview-box"><img id="image-after" alt=""><span class="preview-label">${escapeHtml(ui.newSize)}</span><strong id="image-after-size">-</strong></div>
    </div>
    <div class="form-actions"><button class="button button-primary" id="image-compress" type="button"><i data-lucide="sparkles"></i>${escapeHtml(ui.compress)}</button>
      <button class="button" id="image-download" type="button" disabled><i data-lucide="download"></i>${escapeHtml(ui.download)}</button></div>
    <p class="status-line" id="tool-status" aria-live="polite">${escapeHtml(ui.browserOnly)}</p>
  </div>`;
  const fileInput = root.querySelector("#image-file");
  const qualityInput = root.querySelector("#image-quality");
  let sourceUrl = "";
  let outputUrl = "";
  let outputName = "compressed-image.webp";
  const updateQuality = () => {
    root.querySelector("#image-quality-label").textContent = ui.qualityValue.replace("{value}", qualityInput.value);
  };
  qualityInput.addEventListener("input", updateQuality);
  updateQuality();
  fileInput.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    sourceUrl = URL.createObjectURL(file);
    root.querySelector("#image-before").src = sourceUrl;
    root.querySelector("#image-before-size").textContent = formatBytes(file.size);
    root.querySelector("#image-after").removeAttribute("src");
    root.querySelector("#image-after-size").textContent = "-";
    root.querySelector("#image-download").disabled = true;
    setStatus(root, ui.success, "success");
  });
  root.querySelector("#image-compress").addEventListener("click", async () => {
    const file = fileInput.files?.[0];
    if (!file || !sourceUrl) return setStatus(root, ui.noFile, "error");
    try {
      const img = await loadImage(sourceUrl);
      const maxWidth = Math.max(64, Number(root.querySelector("#image-width").value) || img.naturalWidth);
      const scale = Math.min(1, maxWidth / img.naturalWidth);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const format = root.querySelector("#image-format").value;
      const context = canvas.getContext("2d", { alpha: format !== "image/jpeg" });
      if (format === "image/jpeg") {
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
      }
      context.drawImage(img, 0, 0, canvas.width, canvas.height);
      const quality = Number(qualityInput.value) / 100;
      const blob = await canvasToBlob(canvas, format, quality);
      if (outputUrl) URL.revokeObjectURL(outputUrl);
      outputUrl = URL.createObjectURL(blob);
      const ext = format.split("/")[1].replace("jpeg", "jpg");
      outputName = `${file.name.replace(/\.[^.]+$/, "")}-compressed.${ext}`;
      root.querySelector("#image-after").src = outputUrl;
      root.querySelector("#image-after-size").textContent = formatBytes(blob.size);
      root.querySelector("#image-download").disabled = false;
      setStatus(root, ui.success, "success");
    } catch {
      setStatus(root, ui.error, "error");
    }
  });
  root.querySelector("#image-download").addEventListener("click", () => {
    if (outputUrl) downloadUrl(outputUrl, outputName);
  });
}

function renderPdfTool(root, extractPages) {
  const actionLabel = extractPages ? ui.extract : ui.merge;
  root.innerHTML = `<div class="tool-panel">
    <label class="field">${escapeHtml(ui.selectFiles)}
      <input id="pdf-files" type="file" accept="application/pdf,.pdf" multiple>
      <span class="field-hint">${escapeHtml(ui.browserOnly)}</span>
    </label>
    <ul class="file-list" id="pdf-file-list"></ul>
    ${extractPages ? `<label class="field" style="margin-top:14px">${escapeHtml(ui.pageRange)}
      <input id="pdf-range" type="text" inputmode="numeric" placeholder="1, 3-5" value="1">
      <span class="field-hint">1, 3-5</span>
    </label>` : ""}
    <div class="form-actions"><button class="button button-primary" id="pdf-run" type="button"><i data-lucide="files"></i>${escapeHtml(actionLabel)}</button></div>
    <p class="status-line" id="tool-status" aria-live="polite"></p>
  </div>`;
  const input = root.querySelector("#pdf-files");
  input.addEventListener("change", () => {
    root.querySelector("#pdf-file-list").innerHTML = [...input.files].map((file) =>
      `<li><i data-lucide="file-text"></i><span>${escapeHtml(file.name)}</span><span class="toolbar-spacer"></span><span>${formatBytes(file.size)}</span></li>`
    ).join("");
    paintIcons(root);
  });
  root.querySelector("#pdf-run").addEventListener("click", async () => {
    const files = [...input.files];
    if (!files.length) return setStatus(root, ui.noFile, "error");
    try {
      setStatus(root, ui.loading, "");
      const { PDFDocument } = await import("pdf-lib");
      const output = await PDFDocument.create();
      if (extractPages && files.length !== 1) throw new Error("one-file");
      for (const file of files) {
        const source = await PDFDocument.load(await file.arrayBuffer());
        const indices = extractPages
          ? parsePageRange(root.querySelector("#pdf-range").value, source.getPageCount())
          : source.getPageIndices();
        const pages = await output.copyPages(source, indices);
        pages.forEach((page) => output.addPage(page));
      }
      const bytes = await output.save();
      downloadBlob(new Blob([bytes], { type: "application/pdf" }), extractPages ? "extracted-pages.pdf" : "merged-document.pdf");
      setStatus(root, ui.success, "success");
    } catch (error) {
      setStatus(root, error.message === "one-file" ? ui.invalidInput : ui.error, "error");
    }
  });
}

function renderJson(root) {
  root.innerHTML = `<div class="tool-panel">
    <div class="tool-toolbar">
      <button class="button button-primary" id="json-format" type="button"><i data-lucide="braces"></i>${escapeHtml(ui.format)}</button>
      <button class="button" id="json-minify" type="button">${escapeHtml(ui.minify)}</button>
      <span class="toolbar-spacer"></span>
      <button class="icon-button" id="json-copy" type="button" title="${escapeAttr(ui.copy)}" aria-label="${escapeAttr(ui.copy)}"><i data-lucide="copy"></i></button>
      <button class="icon-button" id="json-clear" type="button" title="${escapeAttr(ui.clear)}" aria-label="${escapeAttr(ui.clear)}"><i data-lucide="trash-2"></i></button>
    </div>
    <div class="field-grid">
      <label class="field">${escapeHtml(ui.input)}<textarea id="json-input" class="tool-textarea" spellcheck="false"></textarea></label>
      <label class="field">${escapeHtml(ui.output)}<textarea id="json-output" class="tool-textarea" spellcheck="false" readonly></textarea></label>
    </div>
    <div class="form-actions"><button class="button" id="json-sample" type="button"><i data-lucide="clipboard"></i>${escapeHtml(ui.trySample)}</button></div>
    <p class="status-line" id="tool-status" aria-live="polite"></p>
  </div>`;
  const input = root.querySelector("#json-input");
  const output = root.querySelector("#json-output");
  const run = (compact) => {
    try {
      const value = JSON.parse(input.value);
      output.value = JSON.stringify(value, null, compact ? 0 : 2);
      setStatus(root, ui.success, "success");
    } catch (error) {
      output.value = "";
      setStatus(root, `${ui.invalidInput}: ${error.message}`, "error");
    }
  };
  root.querySelector("#json-format").addEventListener("click", () => run(false));
  root.querySelector("#json-minify").addEventListener("click", () => run(true));
  root.querySelector("#json-copy").addEventListener("click", () => copyText(output.value, root));
  root.querySelector("#json-clear").addEventListener("click", () => {
    input.value = "";
    output.value = "";
    setStatus(root, "", "");
  });
  root.querySelector("#json-sample").addEventListener("click", () => {
    input.value = JSON.stringify({ tool: "Buma Tools", languages: 22, localProcessing: true }, null, 2);
    input.focus();
  });
  input.value = `{"name":"Buma Tools","localProcessing":true}`;
}

function renderTextCounter(root) {
  root.innerHTML = `<div class="tool-panel">
    <label class="field">${escapeHtml(ui.text)}
      <textarea id="text-input" class="tool-textarea" spellcheck="false"></textarea>
    </label>
    <div class="stats-row">
      <div class="stat-item"><span class="stat-label">${escapeHtml(ui.characters)}</span><strong class="stat-value" id="char-count">0</strong></div>
      <div class="stat-item"><span class="stat-label">${escapeHtml(ui.words)}</span><strong class="stat-value" id="word-count">0</strong></div>
      <div class="stat-item"><span class="stat-label">${escapeHtml(ui.lines)}</span><strong class="stat-value" id="line-count">0</strong></div>
    </div>
    <div class="form-actions">
      <button class="button" data-text-action="uppercase">${escapeHtml(ui.uppercase)}</button>
      <button class="button" data-text-action="lowercase">${escapeHtml(ui.lowercase)}</button>
      <button class="button" data-text-action="deduplicate">${escapeHtml(ui.deduplicate)}</button>
      <button class="button" data-text-action="trimLines">${escapeHtml(ui.trimLines)}</button>
      <button class="icon-button" id="text-copy" type="button" title="${escapeAttr(ui.copy)}" aria-label="${escapeAttr(ui.copy)}"><i data-lucide="copy"></i></button>
    </div>
    <p class="status-line" id="tool-status" aria-live="polite"></p>
  </div>`;
  const input = root.querySelector("#text-input");
  const update = () => {
    const value = input.value;
    root.querySelector("#char-count").textContent = [...value].length.toLocaleString(localeCode);
    root.querySelector("#word-count").textContent = (value.trim().match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu) ?? []).length.toLocaleString(localeCode);
    root.querySelector("#line-count").textContent = (value ? value.split(/\r\n|\r|\n/).length : 0).toLocaleString(localeCode);
  };
  input.addEventListener("input", update);
  root.querySelectorAll("[data-text-action]").forEach((button) => button.addEventListener("click", () => {
    const lines = input.value.split(/\r\n|\r|\n/);
    switch (button.dataset.textAction) {
      case "uppercase": input.value = input.value.toLocaleUpperCase(localeCode); break;
      case "lowercase": input.value = input.value.toLocaleLowerCase(localeCode); break;
      case "deduplicate": input.value = [...new Set(lines)].join("\n"); break;
      case "trimLines": input.value = lines.map((line) => line.trim()).join("\n"); break;
    }
    update();
  }));
  root.querySelector("#text-copy").addEventListener("click", () => copyText(input.value, root));
  update();
}

function renderBase64(root) {
  root.innerHTML = `<div class="tool-panel">
    <div class="tool-toolbar">
      <button class="button button-primary" id="b64-encode" type="button">${escapeHtml(ui.convert)}: Base64</button>
      <button class="button" id="b64-decode" type="button">Base64: ${escapeHtml(ui.convert)}</button>
      <button class="button" id="url-encode" type="button">URL: ${escapeHtml(ui.convert)}</button>
      <button class="button" id="url-decode" type="button">${escapeHtml(ui.convert)}: URL</button>
    </div>
    <div class="field-grid single">
      <label class="field">${escapeHtml(ui.input)}<textarea id="encoder-input" class="tool-textarea" spellcheck="false"></textarea></label>
      <label class="field">${escapeHtml(ui.output)}<textarea id="encoder-output" class="tool-textarea" spellcheck="false" readonly></textarea></label>
    </div>
    <p class="status-line" id="tool-status" aria-live="polite"></p>
  </div>`;
  const input = root.querySelector("#encoder-input");
  const output = root.querySelector("#encoder-output");
  const actions = {
    "b64-encode": () => encodeBase64(input.value),
    "b64-decode": () => decodeBase64(input.value),
    "url-encode": () => encodeURIComponent(input.value),
    "url-decode": () => decodeURIComponent(input.value.replaceAll("+", " "))
  };
  for (const [id, transform] of Object.entries(actions)) {
    root.querySelector(`#${id}`).addEventListener("click", () => {
      try {
        output.value = transform();
        setStatus(root, ui.success, "success");
      } catch {
        setStatus(root, ui.invalidInput, "error");
      }
    });
  }
}

function renderProfitCalculator(root) {
  root.innerHTML = `<div class="tool-panel">
    <div class="field-grid">
      ${numberField("profit-cost", ui.cost, 10)}
      ${numberField("profit-price", ui.price, 25)}
      ${numberField("profit-fee", ui.fee, 3)}
      ${numberField("profit-quantity", ui.quantity, 1)}
    </div>
    <div class="result-grid">
      ${resultItem(ui.profit, "profit-result")}
      ${resultItem(ui.margin, "margin-result")}
      ${resultItem(ui.markup, "markup-result")}
    </div>
    <p class="field-hint" style="margin-top:13px">${escapeHtml(ui.profitHint)}</p>
  </div>`;
  const calculate = () => {
    const cost = numberValue(root, "profit-cost");
    const price = numberValue(root, "profit-price");
    const feeRate = numberValue(root, "profit-fee") / 100;
    const quantity = numberValue(root, "profit-quantity");
    const profit = price - cost - price * feeRate;
    const margin = price ? (profit / price) * 100 : 0;
    const markup = cost ? (profit / cost) * 100 : 0;
    setResult(root, "profit-result", formatMoney(profit * quantity), profit >= 0);
    setResult(root, "margin-result", `${formatNumber(margin)}%`, margin >= 0);
    setResult(root, "markup-result", `${formatNumber(markup)}%`, markup >= 0);
  };
  root.querySelectorAll("input").forEach((input) => input.addEventListener("input", calculate));
  calculate();
}

function renderDiscountCalculator(root) {
  root.innerHTML = `<div class="tool-panel">
    <div class="field-grid">
      ${numberField("discount-price", ui.price, 100)}
      ${numberField("discount-rate", ui.discount, 20)}
    </div>
    <div class="result-grid">
      ${resultItem(ui.salePrice, "sale-price-result")}
      ${resultItem(ui.savings, "savings-result")}
      ${resultItem(ui.discount, "discount-percent-result")}
    </div>
  </div>`;
  const calculate = () => {
    const price = numberValue(root, "discount-price");
    const rate = numberValue(root, "discount-rate");
    const salePrice = price * (1 - rate / 100);
    setResult(root, "sale-price-result", formatMoney(salePrice), true);
    setResult(root, "savings-result", formatMoney(price - salePrice), true);
    setResult(root, "discount-percent-result", `${formatNumber(rate)}%`, true);
  };
  root.querySelectorAll("input").forEach((input) => input.addEventListener("input", calculate));
  calculate();
}

function renderTimestamp(root) {
  const now = Math.floor(Date.now() / 1000);
  root.innerHTML = `<div class="tool-panel">
    <div class="field-grid">
      <label class="field">${escapeHtml(ui.timestamp)}
        <input id="timestamp-input" type="number" step="1" value="${now}">
      </label>
      <label class="field">${escapeHtml(ui.unit)}
        <select id="timestamp-unit"><option value="seconds">${escapeHtml(ui.seconds)}</option><option value="milliseconds">${escapeHtml(ui.milliseconds)}</option></select>
      </label>
    </div>
    <div class="result-grid">
      ${resultItem(ui.dateTime, "timestamp-result")}
      ${resultItem(ui.seconds, "timestamp-seconds")}
      ${resultItem(ui.milliseconds, "timestamp-millis")}
    </div>
    <div class="field-grid single" style="margin-top:18px">
      <label class="field">${escapeHtml(ui.dateTime)}
        <input id="date-input" type="datetime-local">
      </label>
      <div class="result-item"><span class="result-label">${escapeHtml(ui.timestamp)}</span><strong id="date-timestamp" class="result-value">-</strong></div>
    </div>
  </div>`;
  const timestamp = root.querySelector("#timestamp-input");
  const unit = root.querySelector("#timestamp-unit");
  const dateInput = root.querySelector("#date-input");
  const updateTimestamp = () => {
    const rawValue = timestamp.value.trim();
    const numeric = Number(rawValue);
    const date = new Date(unit.value === "milliseconds" ? numeric : numeric * 1000);
    if (!rawValue || !Number.isFinite(numeric) || Number.isNaN(date.getTime())) {
      for (const id of ["timestamp-result", "timestamp-seconds", "timestamp-millis"]) {
        setResult(root, id, "-", false);
      }
      return;
    }
    setResult(root, "timestamp-result", new Intl.DateTimeFormat(localeCode, { dateStyle: "full", timeStyle: "long" }).format(date), true);
    setResult(root, "timestamp-seconds", Math.floor(date.getTime() / 1000).toLocaleString(localeCode), true);
    setResult(root, "timestamp-millis", date.getTime().toLocaleString(localeCode), true);
  };
  timestamp.addEventListener("input", updateTimestamp);
  unit.addEventListener("change", updateTimestamp);
  dateInput.value = toLocalDateTimeInput(new Date());
  dateInput.addEventListener("input", () => {
    const date = new Date(dateInput.value);
    root.querySelector("#date-timestamp").textContent = Number.isNaN(date.getTime())
      ? "-"
      : `${Math.floor(date.getTime() / 1000)} s · ${date.getTime()} ms`;
  });
  dateInput.dispatchEvent(new Event("input"));
  updateTimestamp();
}

function renderUnitConverter(root) {
  root.innerHTML = `<div class="tool-panel">
    <div class="field-grid">
      <label class="field">${escapeHtml(ui.category)}
        <select id="unit-kind"><option value="length">${escapeHtml(ui.length)}</option><option value="weight">${escapeHtml(ui.weight)}</option><option value="temperature">${escapeHtml(ui.temperature)}</option></select>
      </label>
      <label class="field">${escapeHtml(ui.input)}
        <input id="unit-value" type="number" step="any" value="1">
      </label>
      <label class="field">${escapeHtml(ui.from)}
        <select id="unit-from"></select>
      </label>
      <label class="field">${escapeHtml(ui.to)}
        <select id="unit-to"></select>
      </label>
    </div>
    <div class="result-item"><span class="result-label">${escapeHtml(ui.result)}</span><strong class="result-value" id="unit-result">-</strong></div>
  </div>`;
  const kind = root.querySelector("#unit-kind");
  const from = root.querySelector("#unit-from");
  const to = root.querySelector("#unit-to");
  const value = root.querySelector("#unit-value");
  const labels = {
    length: [[ui.meters, "m"], [ui.feet, "ft"], ["km", "km"], ["mi", "mi"], ["cm", "cm"], ["in", "in"]],
    weight: [[ui.kilograms, "kg"], [ui.pounds, "lb"], ["g", "g"], ["oz", "oz"]],
    temperature: [[ui.celsius, "c"], [ui.fahrenheit, "f"], ["K", "k"]]
  };
  const configure = () => {
    const options = labels[kind.value];
    const previousFrom = from.value;
    const previousTo = to.value;
    const markup = options.map(([label, id]) => `<option value="${id}">${escapeHtml(label)}</option>`).join("");
    from.innerHTML = markup;
    to.innerHTML = markup;
    from.value = options.some(([, id]) => id === previousFrom) ? previousFrom : options[0][1];
    to.value = options.some(([, id]) => id === previousTo) ? previousTo : options[1][1];
    calculate();
  };
  const calculate = () => {
    const numeric = Number(value.value);
    const answer = convertUnits(kind.value, numeric, from.value, to.value);
    root.querySelector("#unit-result").textContent = Number.isFinite(answer)
      ? `${formatNumber(answer)} ${to.value}`
      : "-";
  };
  kind.addEventListener("change", configure);
  from.addEventListener("change", calculate);
  to.addEventListener("change", calculate);
  value.addEventListener("input", calculate);
  configure();
}

function renderSubtitleMaker(root) {
  root.innerHTML = `<div class="tool-panel creator-tool-panel">
    <label class="field">${escapeHtml(ui.text)}
      <textarea id="subtitle-text" class="tool-textarea creator-textarea" dir="auto" spellcheck="false" placeholder="First caption&#10;Second caption&#10;Third caption"></textarea>
      <span class="field-hint">${escapeHtml(ui.subtitleHint)}</span>
    </label>
    <div class="field-grid subtitle-settings">
      <label class="field">${escapeHtml(ui.startOffset)}<input id="subtitle-start" type="number" min="0" step="0.1" value="0"></label>
      <label class="field">${escapeHtml(ui.captionSeconds)}<input id="subtitle-duration" type="number" min="0.1" step="0.1" value="3"></label>
      <label class="field">${escapeHtml(ui.gapSeconds)}<input id="subtitle-gap" type="number" min="0" step="0.1" value="0"></label>
    </div>
    <div class="creator-toolbar">
      <div class="segmented-control" role="group" aria-label="${escapeAttr(ui.output)}">
        <button type="button" data-subtitle-format="srt" aria-pressed="true">SRT</button>
        <button type="button" data-subtitle-format="vtt" aria-pressed="false">WebVTT</button>
      </div>
      <span class="toolbar-spacer"></span>
      <span class="creator-count" id="subtitle-count">0 ${escapeHtml(ui.captionCount)}</span>
    </div>
    <label class="field creator-output-label">${escapeHtml(ui.output)}
      <textarea id="subtitle-output" class="tool-textarea creator-textarea" dir="auto" spellcheck="false" readonly></textarea>
    </label>
    <div class="form-actions">
      <button class="button" id="subtitle-copy" type="button" disabled><i data-lucide="copy"></i>${escapeHtml(ui.copy)}</button>
      <button class="button button-primary" id="subtitle-download" type="button" disabled><i data-lucide="download"></i>${escapeHtml(ui.download)}</button>
    </div>
    <p class="status-line" id="tool-status" aria-live="polite"></p>
  </div>`;
  let format = "srt";
  const input = root.querySelector("#subtitle-text");
  const output = root.querySelector("#subtitle-output");
  const update = () => {
    const captions = input.value.split(/\r\n|\r|\n/).map((line) => line.trim()).filter(Boolean);
    root.querySelector("#subtitle-count").textContent = `${formatNumber(captions.length)} ${ui.captionCount}`;
    if (!captions.length) {
      output.value = "";
      root.querySelector("#subtitle-copy").disabled = true;
      root.querySelector("#subtitle-download").disabled = true;
      setStatus(root, "", "");
      return;
    }
    try {
      output.value = formatSubtitles(input.value, {
        format,
        startOffset: numberValue(root, "subtitle-start"),
        captionSeconds: numberValue(root, "subtitle-duration"),
        gapSeconds: numberValue(root, "subtitle-gap")
      });
      root.querySelector("#subtitle-copy").disabled = false;
      root.querySelector("#subtitle-download").disabled = false;
      setStatus(root, ui.success, "success");
    } catch {
      output.value = "";
      root.querySelector("#subtitle-copy").disabled = true;
      root.querySelector("#subtitle-download").disabled = true;
      setStatus(root, ui.invalidInput, "error");
    }
  };
  input.value = "Your story starts here.\nMake every second count.";
  input.addEventListener("input", update);
  root.querySelectorAll("[data-subtitle-format]").forEach((button) => button.addEventListener("click", () => {
    format = button.dataset.subtitleFormat;
    root.querySelectorAll("[data-subtitle-format]").forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    update();
  }));
  root.querySelectorAll("#subtitle-start, #subtitle-duration, #subtitle-gap")
    .forEach((field) => field.addEventListener("input", update));
  root.querySelector("#subtitle-copy").addEventListener("click", () => copyText(output.value, root));
  root.querySelector("#subtitle-download").addEventListener("click", () => {
    if (output.value) downloadBlob(
      new Blob([output.value], { type: format === "srt" ? "application/x-subrip;charset=utf-8" : "text/vtt;charset=utf-8" }),
      `subtitles.${format}`
    );
  });
  update();
}

function renderSubtitleTextExtractor(root) {
  root.innerHTML = `<div class="tool-panel creator-tool-panel">
    <label class="field">${escapeHtml(ui.text)}
      <textarea id="subtitle-source" class="tool-textarea creator-textarea" dir="auto" spellcheck="false"></textarea>
    </label>
    <label class="field">${escapeHtml(ui.subtitleFile)}
      <input id="subtitle-file" type="file" accept=".srt,.vtt,.txt,text/plain">
    </label>
    <p class="field-hint">${escapeHtml(ui.subtitleExtractorHint)}</p>
    <label class="field creator-output-label">${escapeHtml(ui.output)}
      <textarea id="subtitle-cleaned" class="tool-textarea creator-textarea" dir="auto" spellcheck="false" readonly></textarea>
    </label>
    <div class="form-actions">
      <button class="button" id="subtitle-extract-clear" type="button"><i data-lucide="trash-2"></i>${escapeHtml(ui.clear)}</button>
      <button class="button" id="subtitle-extract-copy" type="button" disabled><i data-lucide="copy"></i>${escapeHtml(ui.copy)}</button>
      <button class="button button-primary" id="subtitle-extract-download" type="button" disabled><i data-lucide="download"></i>${escapeHtml(ui.download)}</button>
    </div>
    <p class="status-line" id="tool-status" aria-live="polite"></p>
  </div>`;

  const source = root.querySelector("#subtitle-source");
  const output = root.querySelector("#subtitle-cleaned");
  const copy = root.querySelector("#subtitle-extract-copy");
  const download = root.querySelector("#subtitle-extract-download");
  const update = () => {
    output.value = extractSubtitleText(source.value);
    const hasOutput = Boolean(output.value.trim());
    copy.disabled = !hasOutput;
    download.disabled = !hasOutput;
    if (hasOutput) setStatus(root, ui.success, "success");
    else setStatus(root, "", "");
  };

  source.value = [
    "WEBVTT",
    "",
    "00:00:00.000 --> 00:00:02.000",
    "Your story starts here.",
    "",
    "00:00:02.000 --> 00:00:04.000",
    "Make every second count."
  ].join("\n");
  source.addEventListener("input", update);
  root.querySelector("#subtitle-file").addEventListener("change", async (event) => {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setStatus(root, ui.invalidInput, "error");
      return;
    }
    source.value = await file.text();
    update();
  });
  root.querySelector("#subtitle-extract-clear").addEventListener("click", () => {
    source.value = "";
    output.value = "";
    copy.disabled = true;
    download.disabled = true;
    setStatus(root, "", "");
  });
  copy.addEventListener("click", () => copyText(output.value, root));
  download.addEventListener("click", () => downloadBlob(
    new Blob([output.value], { type: "text/plain;charset=utf-8" }),
    "subtitle-text.txt"
  ));
  update();
}

function renderShortVideoCopyFormatter(root) {
  const platforms = [
    ["general", ui.shortCopyGeneral],
    ["tiktok", "TikTok"],
    ["instagram", "Instagram Reels"],
    ["youtube", "YouTube Shorts"],
    ["douyin", "抖音"],
    ["kuaishou", "快手"]
  ];
  root.innerHTML = `<div class="tool-panel creator-tool-panel">
    <div class="field-grid short-copy-inputs">
      <label class="field">${escapeHtml(ui.shortCopyTitle)}
        <input id="short-copy-title" type="text" maxlength="200">
      </label>
      <label class="field">${escapeHtml(ui.shortCopyPlatform)}
        <select id="short-copy-platform">${platforms.map(([value, label]) =>
          `<option value="${value}">${escapeHtml(label)}</option>`
        ).join("")}</select>
      </label>
    </div>
    <label class="field">${escapeHtml(ui.shortCopyBody)}
      <textarea id="short-copy-body" class="tool-textarea creator-textarea" dir="auto" spellcheck="false"></textarea>
    </label>
    <label class="field">${escapeHtml(ui.shortCopyHashtags)}
      <input id="short-copy-hashtags" type="text" dir="auto" placeholder="#video #creator">
    </label>
    <p class="field-hint">${escapeHtml(ui.shortCopyPlatformNote)}</p>
    <label class="field creator-output-label">${escapeHtml(ui.output)}
      <textarea id="short-copy-output" class="tool-textarea creator-textarea" dir="auto" spellcheck="false" readonly></textarea>
    </label>
    <div class="form-actions">
      <button class="button" id="short-copy-clear" type="button"><i data-lucide="trash-2"></i>${escapeHtml(ui.clear)}</button>
      <button class="button" id="short-copy-copy" type="button" disabled><i data-lucide="copy"></i>${escapeHtml(ui.copy)}</button>
      <button class="button button-primary" id="short-copy-download" type="button" disabled><i data-lucide="download"></i>${escapeHtml(ui.download)}</button>
    </div>
    <p class="status-line" id="tool-status" aria-live="polite"></p>
  </div>`;

  const title = root.querySelector("#short-copy-title");
  const body = root.querySelector("#short-copy-body");
  const hashtags = root.querySelector("#short-copy-hashtags");
  const platform = root.querySelector("#short-copy-platform");
  const output = root.querySelector("#short-copy-output");
  const copy = root.querySelector("#short-copy-copy");
  const download = root.querySelector("#short-copy-download");
  const update = () => {
    try {
      output.value = formatShortVideoCopy({
        title: title.value,
        body: body.value,
        hashtags: hashtags.value,
        platform: platform.value,
        labels: {
          title: ui.shortCopyTitleSection,
          description: ui.shortCopyDescriptionSection
        }
      });
      copy.disabled = false;
      download.disabled = false;
      setStatus(root, ui.success, "success");
    } catch {
      output.value = "";
      copy.disabled = true;
      download.disabled = true;
      setStatus(root, "", "");
    }
  };

  [title, body, hashtags, platform].forEach((field) => field.addEventListener("input", update));
  platform.addEventListener("change", update);
  root.querySelector("#short-copy-clear").addEventListener("click", () => {
    title.value = "";
    body.value = "";
    hashtags.value = "";
    output.value = "";
    copy.disabled = true;
    download.disabled = true;
    setStatus(root, "", "");
  });
  copy.addEventListener("click", () => copyText(output.value, root));
  download.addEventListener("click", () => downloadBlob(
    new Blob([output.value], { type: "text/plain;charset=utf-8" }),
    "short-video-caption.txt"
  ));
  update();
}

function renderStreamingBitrate(root) {
  root.innerHTML = `<div class="tool-panel creator-tool-panel">
    <div class="field-grid stream-inputs">
      <label class="field">${escapeHtml(ui.videoBitrate)}
        <input id="stream-video-kbps" type="number" min="1" max="100000" step="100" value="6000">
      </label>
      <label class="field">${escapeHtml(ui.audioBitrate)}
        <input id="stream-audio-kbps" type="number" min="0" max="1000" step="16" value="160">
      </label>
      <label class="field">${escapeHtml(ui.reservePercent)}
        <input id="stream-reserve" type="number" min="0" max="200" step="5" value="30">
      </label>
      <label class="field">${escapeHtml(ui.streamHours)}
        <input id="stream-hours" type="number" min="0" max="1000" step="0.5" value="1">
      </label>
    </div>
    <div class="stats-row stream-metrics">
      <div class="stat-item"><span class="stat-label">${escapeHtml(ui.totalBitrate)}</span><strong class="stat-value" id="stream-total">-</strong></div>
      <div class="stat-item"><span class="stat-label">${escapeHtml(ui.uploadTarget)}</span><strong class="stat-value" id="stream-upload">-</strong></div>
      <div class="stat-item"><span class="stat-label">${escapeHtml(ui.dataEstimate)}</span><strong class="stat-value" id="stream-data">-</strong></div>
    </div>
    <p class="field-hint creator-calculator-note">${escapeHtml(locale.tools["streaming-bitrate-calculator"].description)}</p>
    <p class="status-line" id="tool-status" aria-live="polite"></p>
  </div>`;
  const update = () => {
    try {
      const budget = calculateStreamBudget({
        videoKbps: numberValue(root, "stream-video-kbps"),
        audioKbps: numberValue(root, "stream-audio-kbps"),
        reservePercent: numberValue(root, "stream-reserve"),
        hours: numberValue(root, "stream-hours")
      });
      root.querySelector("#stream-total").textContent = `${formatNumber(budget.totalKbps)} kbps`;
      root.querySelector("#stream-upload").textContent = `${formatNumber(budget.uploadMbps)} Mbps`;
      root.querySelector("#stream-data").textContent = `${formatNumber(budget.dataGigabytes)} GB`;
      setStatus(root, "", "");
    } catch {
      for (const id of ["stream-total", "stream-upload", "stream-data"]) {
        root.querySelector(`#${id}`).textContent = "-";
      }
      setStatus(root, ui.invalidInput, "error");
    }
  };
  root.querySelectorAll("input").forEach((input) => input.addEventListener("input", update));
  update();
}

function renderVideoCover(root) {
  const colors = ["#146d5a", "#d86b4b", "#a98417", "#3f6f8f"];
  root.innerHTML = `<div class="tool-panel creator-tool-panel">
    <div class="cover-maker-layout">
      <div class="cover-maker-controls">
        <label class="field">${escapeHtml(ui.coverHeading)}
          <input id="cover-title" type="text" maxlength="90">
        </label>
        <label class="field">${escapeHtml(ui.coverSubheading)}
          <input id="cover-subtitle" type="text" maxlength="120">
        </label>
        <label class="field">${escapeHtml(ui.coverTag)}
          <input id="cover-kicker" type="text" maxlength="32" value="LIVE">
        </label>
        <label class="field">
          ${escapeHtml(ui.aspectRatio)}
          <select id="cover-ratio">
            <option value="16:9">16:9</option>
            <option value="1:1">1:1</option>
            <option value="9:16">9:16</option>
          </select>
        </label>
        <div class="field">
          <span>${escapeHtml(ui.coverAccent)}</span>
          <div class="creator-swatches" role="group" aria-label="${escapeAttr(ui.coverAccent)}">
            ${colors.map((color, index) => `<button type="button" data-cover-color="${color}" aria-label="${escapeAttr(color)}" title="${escapeAttr(color)}" aria-pressed="${index === 0}"></button>`).join("")}
          </div>
        </div>
        <label class="field">${escapeHtml(ui.backgroundImage)}
          <input id="cover-image" type="file" accept="image/jpeg,image/png,image/webp">
        </label>
        <div class="cover-control-actions">
          <button class="button" id="cover-clear-bg" type="button" title="${escapeAttr(ui.clear)}" aria-label="${escapeAttr(ui.clear)}"><i data-lucide="trash-2"></i></button>
          <button class="button button-primary" id="cover-download" type="button"><i data-lucide="download"></i>${escapeHtml(ui.downloadPng)}</button>
        </div>
      </div>
      <div class="cover-preview-column">
        <span class="cover-preview-label">${escapeHtml(ui.coverPreview)}</span>
        <div class="cover-canvas-frame"><canvas id="cover-canvas" aria-label="${escapeAttr(ui.coverPreview)}"></canvas></div>
        <p class="field-hint">${escapeHtml(ui.browserOnly)}</p>
      </div>
    </div>
    <p class="status-line" id="tool-status" aria-live="polite"></p>
  </div>`;
  const canvas = root.querySelector("#cover-canvas");
  const context = canvas.getContext("2d");
  const title = root.querySelector("#cover-title");
  const subtitle = root.querySelector("#cover-subtitle");
  const kicker = root.querySelector("#cover-kicker");
  const ratio = root.querySelector("#cover-ratio");
  let accent = colors[0];
  let background = null;
  let backgroundUrl = "";
  title.value = locale.tools["video-cover-maker"].title;
  subtitle.value = locale.tools["video-cover-maker"].description;

  const draw = () => {
    const dimensions = { "16:9": [1280, 720], "1:1": [1000, 1000], "9:16": [720, 1280] }[ratio.value];
    const [width, height] = dimensions;
    canvas.width = width;
    canvas.height = height;
    canvas.dataset.ratio = ratio.value;
    context.clearRect(0, 0, width, height);
    context.direction = "ltr";
    context.textAlign = "left";
    context.textBaseline = "top";
    if (background) {
      const scale = Math.max(width / background.naturalWidth, height / background.naturalHeight);
      const sourceWidth = width / scale;
      const sourceHeight = height / scale;
      context.drawImage(
        background,
        (background.naturalWidth - sourceWidth) / 2,
        (background.naturalHeight - sourceHeight) / 2,
        sourceWidth,
        sourceHeight,
        0,
        0,
        width,
        height
      );
      context.fillStyle = "rgba(15, 28, 24, 0.62)";
    } else {
      context.fillStyle = "#172521";
    }
    context.fillRect(0, 0, width, height);

    const compact = ratio.value === "9:16";
    const marginX = width * (compact ? 0.09 : 0.085);
    const contentWidth = width * (compact ? 0.82 : 0.72);
    const centerX = width * (compact ? 0.5 : 0.78);
    const circleRadius = Math.min(width, height) * (compact ? 0.27 : 0.42);
    const circleY = height * (compact ? 0.75 : 0.53);
    context.save();
    context.globalAlpha = background ? 0.32 : 0.72;
    context.strokeStyle = accent;
    context.lineWidth = Math.max(3, width * 0.006);
    context.beginPath();
    context.arc(centerX, circleY, circleRadius, 0, Math.PI * 2);
    context.stroke();
    context.restore();

    context.fillStyle = accent;
    context.fillRect(0, 0, width * 0.014, height);
    const top = height * (compact ? 0.27 : 0.3);
    context.font = `700 ${Math.max(22, width * 0.018)}px Inter, system-ui, sans-serif`;
    context.fillStyle = "#ffffff";
    context.globalAlpha = 0.9;
    context.fillText((kicker.value.trim() || "VIDEO").toLocaleUpperCase(localeCode), marginX, top - height * 0.1);
    context.globalAlpha = 1;

    let fontSize = Math.min(width * (compact ? 0.105 : 0.092), height * 0.17, 112);
    let lines = [];
    let lineHeight = 0;
    do {
      context.font = `800 ${fontSize}px Inter, system-ui, sans-serif`;
      lines = wrapCanvasText(context, title.value.trim() || locale.tools["video-cover-maker"].title, contentWidth);
      lineHeight = fontSize * 1.13;
      if (lines.length * lineHeight <= height * (compact ? 0.38 : 0.43)) break;
      fontSize *= 0.9;
    } while (fontSize > 22);
    context.font = `800 ${fontSize}px Inter, system-ui, sans-serif`;
    context.fillStyle = "#ffffff";
    const titleTop = top;
    lines.forEach((line, index) => context.fillText(line, marginX, titleTop + index * lineHeight, contentWidth));

    context.font = `500 ${Math.max(22, Math.min(width * (compact ? 0.036 : 0.023), 30))}px Inter, system-ui, sans-serif`;
    context.fillStyle = "#e6eeea";
    context.globalAlpha = 0.94;
    const subLines = wrapCanvasText(context, subtitle.value.trim(), contentWidth);
    const subTop = titleTop + lines.length * lineHeight + height * 0.055;
    subLines.slice(0, compact ? 3 : 2).forEach((line, index) => {
      context.fillText(line, marginX, subTop + index * Math.max(20, height * 0.04), contentWidth);
    });
    context.globalAlpha = 1;
    context.fillStyle = accent;
    context.fillRect(marginX, height * 0.87, Math.min(width * 0.16, 140), Math.max(5, height * 0.009));
  };

  title.addEventListener("input", draw);
  subtitle.addEventListener("input", draw);
  kicker.addEventListener("input", draw);
  ratio.addEventListener("change", draw);
  root.querySelectorAll("[data-cover-color]").forEach((button) => {
    button.style.backgroundColor = button.dataset.coverColor;
    button.addEventListener("click", () => {
      accent = button.dataset.coverColor;
      root.querySelectorAll("[data-cover-color]").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      draw();
    });
  });
  root.querySelector("#cover-image").addEventListener("change", async (event) => {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return setStatus(root, ui.invalidInput, "error");
    if (backgroundUrl) URL.revokeObjectURL(backgroundUrl);
    backgroundUrl = URL.createObjectURL(file);
    try {
      const loaded = await loadImage(backgroundUrl);
      if (loaded.src === backgroundUrl) {
        background = loaded;
        setStatus(root, ui.success, "success");
        draw();
      }
    } catch {
      setStatus(root, ui.invalidInput, "error");
    }
  });
  root.querySelector("#cover-clear-bg").addEventListener("click", () => {
    background = null;
    root.querySelector("#cover-image").value = "";
    if (backgroundUrl) URL.revokeObjectURL(backgroundUrl);
    backgroundUrl = "";
    draw();
    setStatus(root, "", "");
  });
  root.querySelector("#cover-download").addEventListener("click", () => {
    try {
      downloadDataUrl(canvas.toDataURL("image/png"), "video-cover.png");
      setStatus(root, ui.success, "success");
    } catch {
      setStatus(root, ui.error, "error");
    }
  });
  draw();
}

function wrapCanvasText(context, text, maxWidth) {
  const lines = [];
  for (const paragraph of String(text).split(/\r?\n/)) {
    if (!paragraph) {
      lines.push("");
      continue;
    }
    let line = "";
    for (const word of paragraph.match(/\S+\s*/gu) ?? [paragraph]) {
      if (context.measureText(`${line}${word}`).width <= maxWidth) {
        line += word;
        continue;
      }
      if (line.trim()) lines.push(line.trimEnd());
      if (context.measureText(word.trim()).width <= maxWidth) {
        line = word.trimStart();
        continue;
      }
      line = "";
      for (const character of Array.from(word.trim())) {
        if (line && context.measureText(`${line}${character}`).width > maxWidth) {
          lines.push(line);
          line = "";
        }
        line += character;
      }
    }
    if (line) lines.push(line.trimEnd());
  }
  return lines.length ? lines : [""];
}

function convertUnits(kind, value, from, to) {
  if (kind === "temperature") {
    let celsius = value;
    if (from === "f") celsius = (value - 32) * 5 / 9;
    if (from === "k") celsius = value - 273.15;
    if (to === "f") return celsius * 9 / 5 + 32;
    if (to === "k") return celsius + 273.15;
    return celsius;
  }
  const factors = kind === "length"
    ? { m: 1, ft: 0.3048, km: 1000, mi: 1609.344, cm: 0.01, in: 0.0254 }
    : { kg: 1, lb: 0.45359237, g: 0.001, oz: 0.028349523125 };
  return value * factors[from] / factors[to];
}

function parsePageRange(text, pageCount) {
  if (!text.trim()) throw new Error("range");
  const indexes = new Set();
  for (const part of text.split(",")) {
    const match = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) throw new Error("range");
    const start = Number(match[1]);
    const end = Number(match[2] ?? match[1]);
    if (start < 1 || end < start || end > pageCount) throw new Error("range");
    for (let page = start; page <= end; page++) indexes.add(page - 1);
  }
  return [...indexes].sort((a, b) => a - b);
}

function encodeBase64(value) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function decodeBase64(value) {
  const binary = atob(value.replace(/\s/g, ""));
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

function numberField(id, label, value) {
  return `<label class="field">${escapeHtml(label)}<input id="${id}" type="number" step="any" value="${value}"></label>`;
}

function resultItem(label, id) {
  return `<div class="result-item"><span class="result-label">${escapeHtml(label)}</span><strong class="result-value" id="${id}">-</strong></div>`;
}

function numberValue(root, id) {
  const value = Number(root.querySelector(`#${id}`).value);
  return Number.isFinite(value) ? value : 0;
}

function setResult(root, id, value, positive) {
  const element = root.querySelector(`#${id}`);
  if (!element) return;
  element.textContent = String(value);
  element.classList.toggle("is-positive", Boolean(positive));
  element.classList.toggle("is-negative", positive === false);
}

function setStatus(root, message, variant = "") {
  const status = root.querySelector("#tool-status");
  if (!status) return;
  status.textContent = String(message ?? "");
  status.classList.toggle("is-error", variant === "error");
  status.classList.toggle("is-success", variant === "success");
}

function formatNumber(value) {
  return new Intl.NumberFormat(localeCode, { maximumFractionDigits: 2 }).format(Number.isFinite(value) ? value : 0);
}

function formatMoney(value) {
  try {
    return new Intl.NumberFormat(localeCode, { style: "currency", currency: currencyForLocale(localeCode), maximumFractionDigits: 2 }).format(value);
  } catch {
    return formatNumber(value);
  }
}

function currencyForLocale(code) {
  return ({
    "zh-CN": "CNY", "zh-TW": "TWD", "ja": "JPY", "ko": "KRW", "hi": "INR",
    "ar": "SAR", "ur": "PKR", "bn": "BDT", "id": "IDR", "th": "THB",
    "tr": "TRY", "uk": "UAH", "ru": "RUB", "vi": "VND", "pl": "PLN",
    "de": "EUR", "fr": "EUR", "it": "EUR", "es": "EUR", "nl": "EUR",
    "pt-BR": "BRL", "en": "USD"
  })[code] ?? "USD";
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes)) return "-";
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let index = 0;
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index++;
  }
  return `${formatNumber(value)} ${units[index]}`;
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = url;
  });
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("encode")), type, quality);
  });
}

function downloadBlob(blob, name) {
  downloadUrl(URL.createObjectURL(blob), name, true);
}

function downloadUrl(url, name, revoke = false) {
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  if (revoke) window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadDataUrl(url, name) {
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
}

async function copyText(value, root) {
  if (!value) return setStatus(root, ui.invalidInput, "error");
  try {
    await navigator.clipboard.writeText(value);
    setStatus(root, ui.copySuccess, "success");
  } catch {
    setStatus(root, ui.error, "error");
  }
}

function isEditable(target) {
  return target instanceof HTMLElement && (
    target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
  );
}

function toLocalDateTimeInput(date) {
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}
