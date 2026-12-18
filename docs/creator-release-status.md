# Creator Tools Release

Date: 2026-12-19

## Completed

- Added transcript-to-SRT/WebVTT export, livestream bitrate estimates, and video-cover PNG export.
- Added all three tools to the existing 22 locales and prioritized the creator category.
- Added localized metadata, canonical links, alternate-language links, and sitemap entries.
- Independent code review completed; reported issues addressed.
- Unit tests: 16 passed.
- Production build: 484 localized routes using `/buma-tools/`.
- Creator-tools browser checks passed against the production-path local build.
- Cover corner-label/title overlap fixed and covered by a canvas layout assertion.
- Existing directory, games, SEO, and mobile browser regression checks passed.

## Verified

- Commit `70249a913cf1ec36ea6689dd44289fb6f7c5d370` pushed to `main`.
- GitHub Pages Actions run `50339863434` completed successfully.
- Live creator-tools Playwright checks passed at the public Pages origin.
- Five representative English, Simplified Chinese, and Arabic routes returned HTTP 200.
- The published sitemap returned HTTP 200 and contains 484 localized routes.
- Public deployment entry recorded in the desktop server inventory.
- Temporary local preview stopped after verification.

## Boundaries

- No DNS changes. `buma55.com` remains attached to `buma55-home`.
- No advertising, analytics, payments, or guaranteed traffic/revenue.
- Subtitles use supplied text and fixed timing, not speech recognition.

## Resume

Repository: `BUMA555/buma-tools`, branch `main`.

Use the release checks in `README.md` for future updates. The public URL is
`https://buma555.github.io/buma-tools/`.
