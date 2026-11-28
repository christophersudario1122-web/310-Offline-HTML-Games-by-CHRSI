# V2 ARCADE — Major Overhaul

A dependency-free, offline-first arcade desktop rebuilt as a single HTML file. This release package contains the V2 app, the bundled hub pages, the build sources, the verification tooling, and a compatibility launcher for old hub links.

## Download

- **App:** [`v2-arcade-app.zip`](https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.0.0/v2-arcade-app.zip)
- **Checksum:** [`v2-arcade-app.zip.sha256`](https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.0.0/v2-arcade-app.zip.sha256)

Extract the ZIP into one folder and open `v2-arcade.html`. No server, npm, or build step is required.

The 7.8 GB USB game corpus is **not** included in this app ZIP because it exceeds a practical GitHub release asset size. If you already have the corpus, keep it at `./.games/pack/offline/` beside `v2-arcade.html`; V2 detects it automatically. The bundled Web Game Catalog ships 1,383 rows of metadata and opens source-hosted games in a new tab when you are online.

## What changed

- Complete Oxygen-style restyle of the Online window: 72 px icon rail, browser bar, section tabs, and dense catalog cards.
- Full captured catalog metadata installed offline: 1,383 rows, searchable/filterable, with favorites and recents.
- Offline-first catalog artwork: remote thumbnails are suppressed when the browser is offline, with a letter tile fallback.
- Every registered app, hub page, toolbar control, and catalog action was audited by two isolated A2A chains and headless runtime checks.
- Added the missing `.manifest.json` and `PRESSHERETOSTART.html` compatibility launcher used by bundled hub pages.
- Fixed the Games hub infinite-scroll control and Diagnostics profile import button; removed dead handlers and dead fallback markup.

## Package contents

- `v2-arcade.html` — assembled single-file app; generated from `build/` and never edited by hand.
- `.hub/` — 19 bundled hub/bridge pages.
- `build/` — 26 source parts used by the assembler.
- `tooling/` — canonical feature suite and debug helpers.
- `docs/` — project notes.
- `PRESSHERETOSTART.html` — redirect for legacy hub “return home” links.
- `.manifest.json` — install manifest referenced by hub pages.

## Verification

The release was gated on the canonical 420-check suite, the 100-check Online suite, the 13-check catalog suite, the 7-check layout suite, and a 9-check release/runtime audit covering all 31 registered apps and 15 hub pages. See `RELEASE_NOTES.md` for the recorded results.
