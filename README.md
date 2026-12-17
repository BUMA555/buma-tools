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

## Open source components

- `pdf-lib` (MIT) for client-side PDF page copying and export
- `qrcode` (MIT) for client-side QR generation
- `lucide` (ISC) for interface icons
- `vite` (MIT) for the development and static build pipeline

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for license notices.

## Privacy

Selected images and PDFs are read by the browser and are never sent to a project server. No accounts, tracking, ads, or analytics are included.
