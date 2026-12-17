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
  Map
} from "lucide";
import { catalog, categoryKeys } from "./catalog.js";
import { games } from "./games/catalog.js";
import { gameCopy } from "./game-copy.js";
import { stacklockCopy } from "./games/stacklock-copy.js";
import { turngateCopy } from "./games/turngate-copy.js";
import { collapseCopy } from "./games/collapse-copy.js";
import { locales, supportedLocales } from "./locales.js";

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
  Map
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
  "unit-converter": renderUnitConverter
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
