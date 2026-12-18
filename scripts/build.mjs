import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { catalog, categoryKeys } from "../src/catalog.js";
import { games } from "../src/games/catalog.js";
import { gameCopy } from "../src/game-copy.js";
import { stacklockCopy } from "../src/games/stacklock-copy.js";
import { turngateCopy } from "../src/games/turngate-copy.js";
import { collapseCopy } from "../src/games/collapse-copy.js";
import { locales, supportedLocales } from "../src/locales.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = path.join(root, "dist");
const temp = path.join(root, ".vite-build");
const basePath = normalizeBase(process.env.BASE_PATH ?? "/");
const origin = (process.env.SITE_ORIGIN ?? "https://buma555.github.io").replace(/\/+$/, "");
const siteRoot = `${origin}${basePath}`;
const requiredUi = [
  "allTools", "search", "categories", "home", "open", "back", "input", "output", "clear",
  "copy", "download", "generate", "convert", "format", "minify", "compress", "merge",
  "extract", "loading", "noFile", "privacy", "browserOnly", "trySample", "result",
  "language", "pageTitle", "pageDescription", "sample", "text", "characters", "words",
  "lines", "quality", "maxWidth", "originalSize", "newSize", "selectFiles", "pages",
  "pageRange", "cost", "price", "fee", "quantity", "discount", "salePrice", "profit",
  "margin", "markup", "seconds", "milliseconds", "dateTime", "from", "to", "length",
  "weight", "temperature", "celsius", "fahrenheit", "meters", "feet", "kilograms",
  "pounds", "formatHint", "invalidInput", "success", "error", "copySuccess", "downloadResult",
  "dropFiles", "generateAgain", "category", "aboutTool", "uppercase", "lowercase",
  "deduplicate", "trimLines", "now", "formatDate", "selectCategory", "qualityValue",
  "createPdf", "downloadPng", "color", "timestamp", "unit", "savings", "profitHint",
  "creatorCategory", "subtitleHint", "startOffset", "captionSeconds", "gapSeconds",
  "captionCount", "videoBitrate", "audioBitrate", "reservePercent", "streamHours",
  "totalBitrate", "uploadTarget", "dataEstimate", "coverHeading", "coverSubheading",
  "coverTag", "aspectRatio", "backgroundImage", "coverAccent", "coverPreview",
  "subtitleFile", "subtitleExtractorHint", "shortCopyTitle",
  "shortCopyBody", "shortCopyHashtags", "shortCopyPlatform", "shortCopyPlatformNote",
  "shortCopyGeneral", "shortCopyTitleSection", "shortCopyDescriptionSection"
];

assertInside(root, output);
assertInside(root, temp);
validateLocales();

const build = spawnSync(
  process.execPath,
  [path.join(root, "node_modules", "vite", "bin", "vite.js"), "build"],
  {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, BASE_PATH: basePath }
  }
);
if (build.status !== 0) process.exit(build.status ?? 1);

const compiledTemplate = await readFile(path.join(temp, "index.html"), "utf8");
const assetDir = path.join(temp, "assets");
const assets = (await readdir(assetDir)).filter((file) => !file.endsWith(".map"));

await rm(output, { recursive: true, force: true });
await mkdir(path.join(output, "assets"), { recursive: true });
for (const asset of assets) await cp(path.join(assetDir, asset), path.join(output, "assets", asset));
await cp(path.join(root, "src", "favicon.svg"), path.join(output, "assets", "favicon.svg"));
await cp(path.join(root, "src", "og-card.svg"), path.join(output, "assets", "og-card.svg"));

for (const localeCode of supportedLocales) {
  const locale = locales[localeCode];
  await writeRoute(localeCode, null);
  for (const tool of catalog) await writeRoute(localeCode, tool.slug);
  await writeRoute(localeCode, null, null, true);
  for (const game of games) await writeRoute(localeCode, null, game.slug);

  async function writeRoute(code, slug = null, gameSlug = null, gamesIndex = false) {
    const currentLocale = locales[code];
    const currentGame = gameSlug ? games.find((item) => item.slug === gameSlug) : null;
    if (gameSlug && !currentGame) throw new Error(`Unknown game route: ${gameSlug}`);
    const gameLocale = gameCopy[code];
    const currentGameCopy = currentGame
      ? currentGame.module === "stacklock"
        ? stacklockCopy[code]
        : currentGame.module === "turngate"
          ? turngateCopy[code]
          : currentGame.module === "collapse"
            ? collapseCopy[code]
          : gameLocale.games[currentGame.module]
      : null;
    const route = currentGame
      ? `${code}/games/${currentGame.slug}/`
      : gamesIndex
        ? `${code}/games/`
        : slug
          ? `${code}/${slug}/`
          : `${code}/`;
    const canonical = `${siteRoot}${route}`;
    const title = currentGame
      ? `${currentGameCopy.title} | ${gameLocale.ui.gamesNav} | Buma Tools`
      : gamesIndex
        ? `${gameLocale.ui.gamesTitle} | Buma Tools`
        : slug
      ? `${currentLocale.tools[slug].title} | Buma Tools`
      : currentLocale.ui.pageTitle;
    const description = currentGame
      ? currentGameCopy.description
      : gamesIndex
        ? gameLocale.ui.gamesDescription
        : slug
      ? currentLocale.tools[slug].description
      : `${currentLocale.ui.pageDescription} ${currentLocale.categories.shortVideo}: ${
          ["subtitle-maker", "subtitle-text-extractor", "short-video-copy-formatter", "video-cover-maker"]
            .map((toolSlug) => currentLocale.tools[toolSlug].title)
            .join(", ")
        }. ${currentLocale.categories.creator}: ${currentLocale.tools["streaming-bitrate-calculator"].title}.`;
    const alternates = [
      ...supportedLocales.map((alternate) =>
        `<link rel="alternate" hreflang="${alternate}" href="${escapeAttribute(`${siteRoot}${pagePath(alternate, { slug, gameSlug, gamesIndex })}`)}">`
      ),
      `<link rel="alternate" hreflang="x-default" href="${escapeAttribute(`${siteRoot}${pagePath("en", { slug, gameSlug, gamesIndex })}`)}">`
    ].join("\n    ");
    const schema = {
      "@context": "https://schema.org",
      "@type": currentGame
        ? "VideoGame"
        : gamesIndex
          ? "CollectionPage"
          : slug
            ? "WebApplication"
            : "WebSite",
      name: currentGame
        ? currentGameCopy.title
        : gamesIndex
          ? gameLocale.ui.gamesTitle
          : slug
            ? currentLocale.tools[slug].title
            : "Buma Tools",
      url: canonical,
      inLanguage: code,
      description,
      ...(currentGame
        ? {
            applicationCategory: "Game",
            gamePlatform: "Web browser",
            genre: currentGame.module === "snake-circuit" ? "Arcade" : "Puzzle",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
          }
        : slug
        ? {
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
          }
        : {})
    };

    const siteConfig = {
      locale: code,
      tool: slug,
      game: gameSlug,
      gamesIndex,
      basePath,
      homeHref: `${basePath}${code}/`,
      gamesHref: `${basePath}${code}/games/`
    };
    const mainContent = renderMainContent(code, slug, gameSlug, gamesIndex);
    const replacements = {
      "@@LANG@@": code,
      "@@DIR@@": ["ar", "ur"].includes(code) ? "rtl" : "ltr",
      "@@TITLE@@": escapeHtml(title),
      "@@DESCRIPTION@@": escapeAttribute(description),
      "@@CANONICAL@@": escapeAttribute(canonical),
      "@@ALTERNATES@@": alternates,
      "@@SCHEMA@@": `<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>`,
      "@@OG_IMAGE@@": escapeAttribute(`${siteRoot}assets/og-card.svg`),
      "@@HOME_HREF@@": escapeAttribute(`${basePath}${code}/`),
      "@@GAMES_HREF@@": escapeAttribute(`${basePath}${code}/games/`),
      "@@SEARCH@@": escapeAttribute(gamesIndex ? gameLocale.ui.search : currentLocale.ui.search),
      "@@SEARCH_HIDDEN@@": slug || gameSlug ? "hidden" : "",
      "@@LANGUAGE@@": escapeAttribute(currentLocale.ui.language),
      "@@ALL_TOOLS@@": escapeHtml(currentLocale.ui.allTools),
      "@@GAMES_NAV@@": escapeHtml(gameLocale.ui.gamesNav),
      "@@CATEGORIES@@": escapeHtml(currentLocale.ui.categories),
      "@@BROWSER_ONLY@@": escapeHtml(currentLocale.ui.browserOnly),
      "@@PRIVACY@@": escapeHtml(currentLocale.ui.privacy),
      "@@CATEGORY_LINKS@@": renderCategoryLinks(code, slug),
      "@@MAIN_CONTENT@@": mainContent,
      "@@SITE_CONFIG@@": JSON.stringify(siteConfig).replace(/</g, "\\u003c"),
      "@@ASSET_BASE@@": basePath,
      "@@HOME_ACTIVE@@": !slug && !gameSlug && !gamesIndex ? "is-active" : "",
      "@@GAMES_ACTIVE@@": gameSlug || gamesIndex ? "is-active" : ""
    };

    let html = compiledTemplate;
    for (const [token, value] of Object.entries(replacements)) html = html.replaceAll(token, value);
    if (html.includes("@@")) throw new Error(`Unreplaced template token in ${route}`);

    const file = path.join(output, route, "index.html");
    assertInside(output, file);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html, "utf8");
  }
}

await writeFile(path.join(output, "index.html"), await readFile(path.join(output, "en", "index.html"), "utf8"), "utf8");
const sitemap = createSitemap();
await writeFile(path.join(output, "sitemap.xml"), sitemap, "utf8");
await writeFile(path.join(output, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${siteRoot}sitemap.xml\n`, "utf8");
await writeFile(path.join(output, ".nojekyll"), "", "utf8");
await writeFile(path.join(output, "404.html"), createNotFound(), "utf8");
await rm(temp, { recursive: true, force: true });

console.log(`Built ${supportedLocales.length * (catalog.length + games.length + 2)} localized routes to ${output}`);

function renderMainContent(localeCode, slug, gameSlug, gamesIndex) {
  const locale = locales[localeCode];
  const gameLocale = gameCopy[localeCode];
  if (gamesIndex) {
    const cards = games.map((game) => {
      const copy = game.module === "collapse"
        ? collapseCopy[localeCode]
        : game.module === "stacklock"
        ? stacklockCopy[localeCode]
        : game.module === "turngate"
          ? turngateCopy[localeCode]
          : gameLocale.games[game.module];
      const featured = game.module === "stacklock";
      return `<a class="tool-card game-directory-card${featured ? " game-featured" : ""}" data-game-card="true" data-slug="${escapeAttribute(game.slug)}" href="${escapeAttribute(`${basePath}${localeCode}/games/${game.slug}/`)}">
        <span class="tool-icon"><i data-lucide="${escapeAttribute(game.icon)}" aria-hidden="true"></i></span>
        <span class="tool-card-copy"><strong>${escapeHtml(copy.title)}</strong><span>${escapeHtml(copy.description)}</span></span>
        <i class="card-arrow" data-lucide="arrow-up-right" aria-hidden="true"></i>
      </a>`;
    }).join("\n");
    return `<section class="page-heading">
      <div><p class="eyebrow">${escapeHtml(gameLocale.ui.gamesNav)}</p><h1>${escapeHtml(gameLocale.ui.gamesTitle)}</h1>
      <p class="page-description">${escapeHtml(gameLocale.ui.gamesDescription)}</p></div>
      <span class="tool-count">${games.length}</span>
    </section>
    <section class="games-grid" id="game-grid" aria-label="${escapeAttribute(gameLocale.ui.gamesTitle)}">${cards}</section>
    <p class="empty-state" id="empty-state" hidden>${escapeHtml(gameLocale.ui.noGames)}</p>`;
  }

  if (gameSlug) {
    const game = games.find((item) => item.slug === gameSlug);
    const copy = game.module === "collapse"
      ? collapseCopy[localeCode]
      : game.module === "stacklock"
      ? stacklockCopy[localeCode]
      : game.module === "turngate"
        ? turngateCopy[localeCode]
        : gameLocale.games[game.module];
    return `<nav class="breadcrumbs"><a href="${escapeAttribute(`${basePath}${localeCode}/games/`)}">${escapeHtml(gameLocale.ui.gamesNav)}</a><span>/</span><span>${escapeHtml(copy.title)}</span></nav>
      <section class="page-heading tool-page-heading">
        <div><p class="eyebrow">${escapeHtml(gameLocale.ui.gamesNav)}</p>
        <h1>${escapeHtml(copy.title)}</h1><p class="page-description">${escapeHtml(copy.description)}</p></div>
      </section>
      <section id="game-app" class="game-workspace" aria-label="${escapeAttribute(copy.title)}"></section>`;
  }

  if (!slug) {
    const cards = catalog.map((tool) => {
      const copy = locale.tools[tool.slug];
      return `<a class="tool-card" data-tool-card data-slug="${escapeAttribute(tool.slug)}" data-category="${tool.category}" href="${escapeAttribute(`${basePath}${localeCode}/${tool.slug}/`)}">
        <span class="tool-icon"><i data-lucide="${escapeAttribute(tool.icon)}" aria-hidden="true"></i></span>
        <span class="tool-card-copy"><strong>${escapeHtml(copy.title)}</strong><span>${escapeHtml(copy.description)}</span></span>
        <i class="card-arrow" data-lucide="arrow-up-right" aria-hidden="true"></i>
      </a>`;
    }).join("\n");
    const categoryButtons = categoryKeys.map((category) =>
      `<button class="category-chip" type="button" data-category-filter="${category}">${escapeHtml(locale.categories[category])}</button>`
    ).join("");
    return `<section class="page-heading">
      <div><p class="eyebrow">${escapeHtml(locale.ui.allTools)}</p><h1>${escapeHtml(locale.ui.pageTitle)}</h1>
      <p class="page-description">${escapeHtml(locale.ui.pageDescription)}</p></div>
      <span class="tool-count">${catalog.length}</span>
    </section>
    <nav class="category-strip" aria-label="${escapeAttribute(locale.ui.categories)}">${categoryButtons}</nav>
    <section class="tool-grid" id="tool-grid" aria-label="${escapeAttribute(locale.ui.allTools)}">${cards}</section>
    <p class="empty-state" id="empty-state" hidden>${escapeHtml(locale.ui.noFile)}</p>`;
  }

  const toolCopy = locale.tools[slug];
  return `<nav class="breadcrumbs"><a href="${escapeAttribute(`${basePath}${localeCode}/`)}">${escapeHtml(locale.ui.allTools)}</a><span>/</span><span>${escapeHtml(toolCopy.title)}</span></nav>
    <section class="page-heading tool-page-heading">
      <div><p class="eyebrow">${escapeHtml(locale.categories[catalog.find((item) => item.slug === slug).category])}</p>
      <h1>${escapeHtml(toolCopy.title)}</h1><p class="page-description">${escapeHtml(toolCopy.description)}</p></div>
    </section>
    <section id="tool-app" class="tool-workspace" aria-label="${escapeAttribute(toolCopy.title)}"></section>
    <section class="tool-intro"><h2>${escapeHtml(locale.ui.aboutTool)}</h2><p>${escapeHtml(toolCopy.intro)}</p></section>`;
}

function pagePath(localeCode, { slug = null, gameSlug = null, gamesIndex = false }) {
  if (gameSlug) return `${localeCode}/games/${gameSlug}/`;
  if (gamesIndex) return `${localeCode}/games/`;
  return slug ? `${localeCode}/${slug}/` : `${localeCode}/`;
}

function renderCategoryLinks(localeCode, currentSlug) {
  const locale = locales[localeCode];
  return categoryKeys.map((category) => {
    const items = catalog.filter((tool) => tool.category === category);
    return `<details class="category-group" ${items.some((item) => item.slug === currentSlug) ? "open" : ""}>
      <summary><span>${escapeHtml(locale.categories[category])}</span><i data-lucide="chevron-down" aria-hidden="true"></i></summary>
      <div>${items.map((tool) => `<a class="${tool.slug === currentSlug ? "is-current" : ""}" href="${escapeAttribute(`${basePath}${localeCode}/${tool.slug}/`)}">
        <i data-lucide="${escapeAttribute(tool.icon)}" aria-hidden="true"></i><span>${escapeHtml(locale.tools[tool.slug].title)}</span></a>`).join("")}</div>
    </details>`;
  }).join("");
}

function createSitemap() {
  const pages = [
    { slug: null },
    ...catalog.map((tool) => ({ slug: tool.slug })),
    { gamesIndex: true },
    ...games.map((game) => ({ gameSlug: game.slug }))
  ];
  const urls = [];
  for (const page of pages) {
    const alternates = supportedLocales.map((localeCode) => {
      const href = `${siteRoot}${pagePath(localeCode, page)}`;
      return `<xhtml:link rel="alternate" hreflang="${localeCode}" href="${escapeXml(href)}"/>`;
    }).join("");
    for (const localeCode of supportedLocales) {
      const href = `${siteRoot}${pagePath(localeCode, page)}`;
      urls.push(`<url><loc>${escapeXml(href)}</loc>${alternates}</url>`);
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.map((url) => `  ${url}`).join("\n")}\n</urlset>\n`;
}

function createNotFound() {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=${escapeAttribute(`${basePath}en/`)}"><title>Page not found | Buma Tools</title></head><body><p>Page not found. <a href="${escapeAttribute(`${basePath}en/`)}">Open Buma Tools</a>.</p></body></html>\n`;
}

function validateLocales() {
  for (const code of supportedLocales) {
    const locale = locales[code];
    const gameLocale = gameCopy[code];
    if (!locale) throw new Error(`Missing locale: ${code}`);
    for (const key of requiredUi) {
      if (typeof locale.ui[key] !== "string" || !locale.ui[key].trim()) {
        throw new Error(`Missing UI translation "${key}" in ${code}`);
      }
    }
    for (const category of categoryKeys) {
      if (typeof locale.categories[category] !== "string" || !locale.categories[category].trim()) {
        throw new Error(`Missing category "${category}" in ${code}`);
      }
    }
    for (const tool of catalog) {
      const copy = locale.tools[tool.slug];
      if (!copy?.title?.trim() || !copy?.description?.trim() || !copy?.intro?.trim()) {
        throw new Error(`Missing localized content for ${tool.slug} in ${code}`);
      }
    }
    if (!gameLocale?.ui?.gamesNav?.trim() || !gameLocale.ui.gamesTitle?.trim() ||
        !gameLocale.ui.gamesDescription?.trim() || !gameLocale.ui.noGames?.trim()) {
      throw new Error(`Missing localized game navigation copy in ${code}`);
    }
    for (const game of games) {
      const copy = game.module === "collapse"
        ? collapseCopy[code]
        : game.module === "stacklock"
        ? stacklockCopy[code]
        : game.module === "turngate"
          ? turngateCopy[code]
          : gameLocale.games[game.module];
      if (!copy?.title?.trim() || !copy?.description?.trim()) {
        throw new Error(`Missing localized content for game ${game.module} in ${code}`);
      }
      if (game.module === "stacklock" &&
          ["tapTile", "followGlow", "matchThree", "clearBoard", "undo", "hint", "hintUsed", "warning", "stars", "progress"]
            .some((key) => !copy[key]?.trim())) {
        throw new Error(`Missing localized gameplay instruction for Stacklock in ${code}`);
      }
      if (game.module === "stacklock" && !copy.starGoal?.trim()) {
        throw new Error(`Missing localized star goal for Stacklock in ${code}`);
      }
    }
  }
}

function normalizeBase(value) {
  const trimmed = value.trim();
  const leading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return leading.endsWith("/") ? leading : `${leading}/`;
}

function assertInside(parent, target) {
  const relative = path.relative(path.resolve(parent), path.resolve(target));
  if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) {
    if (path.resolve(parent) !== path.resolve(target)) throw new Error(`Refusing path outside project: ${target}`);
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttribute(value) {
  return escapeHtml(value);
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}
