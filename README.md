# Buma Tools

A multilingual collection of browser-based utilities. File tools run locally in the browser; this project has no upload API, account system, analytics, or external service calls at runtime.

## Tools

- QR code generator
- Image compressor and resizer
- PDF merger and page extractor
- JSON formatter and minifier
- Text counter and line cleanup
- Base64 and URL encoder/decoder
- Profit, margin, markup, and discount calculators
- Unix timestamp converter
- Length, weight, and temperature converter
- Subtitle file maker (SRT and WebVTT)
- Subtitle text extractor for local SRT and WebVTT files
- Short-video caption formatter for TikTok, Reels, Shorts, Douyin, and Kuaishou
- Livestream bitrate, upload-speed, and data-use calculator
- Video and livestream cover designer with local PNG export

The subtitle maker formats a supplied transcript with adjustable fixed timing. It does not transcribe audio or automatically align speech.
The subtitle text extractor cleans subtitle text that you paste or select from your device; it does not fetch videos or remove watermarks. Social platform presets only format supplied text and do not publish content or enforce changing platform limits.

Every route is statically generated in 22 languages for crawlable titles, descriptions, canonical URLs, `hreflang`, and sitemap entries.

## Games

- Crossfall (交错坍缩): a daily chain puzzle where each directional move shifts the board, collapses matching runs, leaves gaps, and introduces one new shape from the far edge; later stages add blockers and tighter move targets
- Turngate (旋门迷阵): a daily rotating-gate maze with a short tutorial, an escalating campaign, deterministic challenge links, and downloadable result cards
- Stacklock: layered triple-tile match
- Number Shift (2048-style puzzle)
- Hidden Field (minesweeper)
- Snake Circuit

The games use original names and visuals, run in the browser, and keep best scores locally. Each game has localized routes in the same 22 languages.

## Development

```sh
npm ci
npm run dev
npm run build
```

The static production site is written to `dist/`. For a project GitHub Pages site, build with:

```sh
BASE_PATH=/buma-tools/ SITE_ORIGIN=https://buma555.github.io npm run build
```

## Deployment

The GitHub Actions workflow publishes `dist/` to GitHub Pages. It currently targets:

`https://buma555.github.io/buma-tools/`

`buma55.com` is currently configured for the separate `buma55-home` Pages project, so it is not attached here and its DNS should not be changed for this site. To use a dedicated subdomain, configure that hostname in this repository's Pages settings and add the matching DNS record, then set `SITE_ORIGIN` to the canonical origin and rebuild.

### Release Checks

1. Run `npm test`.
2. Build using the production `BASE_PATH` and `SITE_ORIGIN` above, not the default root-path build.
3. Preview `dist/` with `npm run preview -- --outDir dist --base /buma-tools/ --port 4176 --strictPort`.
4. Set `TOOL_TEST_BASE` and `GAME_TEST_BASE` to `http://127.0.0.1:4176/buma-tools`, then run `tests/creator_tools_playwright.py` and `tests/games_playwright.py` with Python and Playwright installed.
5. Check `git diff --check`, commit the intended source files, and push to `main`.
6. Confirm the Pages workflow succeeds, then repeat the creator-tools test with `TOOL_TEST_BASE=https://buma555.github.io/buma-tools`.

On Windows, set environment variables using `$env:NAME = 'value'` in PowerShell and use `py -3.12` if `python` resolves to the Windows Store alias. Do not commit `dist/`, screenshots, or local credentials.

## Open source components

- `pdf-lib` (MIT) for client-side PDF page copying and export
- `qrcode` (MIT) for client-side QR generation
- `lucide` (ISC) for interface icons
- `vite` (MIT) for the development and static build pipeline

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for license notices.

## Privacy

Selected images and PDFs are read by the browser and are never sent to a project server. No accounts, tracking, ads, or analytics are included.
