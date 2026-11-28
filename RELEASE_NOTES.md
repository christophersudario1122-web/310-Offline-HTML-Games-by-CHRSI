# V2 ARCADE — Oxygen Home Redesign

This release keeps the dependency-free single-file arcade from v2.0.0 and adds a deeper Oxygen-style home shell, browser UI corrections, and validation fixes. The existing `v2.0.0` release and its download remain unchanged.

## Download

- App ZIP: `v2-arcade-app.zip`
- SHA-256: `v2-arcade-app.zip.sha256`
- SHA-256 value: `5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d`
- GitHub release: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/tag/v2.1.0
- Direct download: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.0/v2-arcade-app.zip?v=5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d
- Checksum download: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.0/v2-arcade-app.zip.sha256?v=5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d

Extract the ZIP into one folder and open `v2-arcade.html`. The 7.8 GB USB game corpus is intentionally not included in the app ZIP; place it at `./.games/pack/offline/` beside the app if you want the bundled offline games.

## What changed

- Home shell now uses an Oxygen-inspired top bar, tab strip, centered symbol, moving web background, animated grid, and cursor trail.
- The global sidebar is visually removed from the home shell while its DOM remains available for compatibility checks.
- The browser-style `+` and the shared home `+` open the same new-tab menu with Game library, Calculator, AI, Browser, Movies, Music, USB pack, and Settings.
- Fixed the first three bottom-bar glyphs: Games now shows 🎮, USB Game Pack shows 🧩, and Movies shows 🎬. Related catalog emoji mojibake was repaired.
- Wallpaper pause/resume now uses a heartbeat that mirrors the active animation-loop state, so status remains correct when animation frames are throttled.
- Window-enter animation is opacity-only, preventing transient scaled measurements from breaking resize and titlebar target checks.

## Provider and A2A validation

Three isolated chains were used on the universal port `3001` and then removed after collection:

- `oxygen-layout-audit`: Big Pickle A completed the read-only layout audit and confirmed the dock glyph corruption and minimal edit map. Big Pickle B became stuck waiting on a bash command, so that task was canceled.
- `rpm-openrouter-free`: four concurrent probes all hit rate-limit retries up to `7/20` with 0–5s backoff and finished without usable final text.
- `rpm-nvidia-super-vl`: four concurrent probes completed quickly with no observed rate-limit signal. Three answers were `OK 4`, so this confirms responsiveness under burst but not distinct per-probe answers.

OpenRouter Free was left in place unchanged.

## Verification results

- Canonical V2 feature suite: `420 passed, 0 failed of 420 feature checks`
- Online 1601-1700 suite: `100 passed, 0 failed of 100 feature checks`
- Catalog smoke suite: `13 passed, 0 failed of 13 catalog checks`
- Layout smoke suite: `7 passed, 0 failed of 7 layout checks`
- Oxygen/glyph/menu smoke suite: `18 passed, 0 failed of 18 checks`
- Release/runtime audit: `9 passed, 0 failed of 9 release checks`
- Reassembled `v2-arcade.html`: `2017015 bytes`
- Release package: app ZIP plus separate SHA-256 checksum; no `.games` corpus included.

Tolerated suite console exceptions remain the closed-AudioContext suspend/resume messages from audio teardown tests.

---

# V2 ARCADE — Major Overhaul

This is a major overhaul of the arcade: a clean Nebula-style desktop rebuilt as one dependency-free HTML file, with the Oxygen-styled Online window, a 1,383-row offline game catalog index, the bundled hub pages, and a full button/page audit.

## Download

- App ZIP: `v2-arcade-app.zip`
- SHA-256: `v2-arcade-app.zip.sha256`
- GitHub release: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/tag/v2.0.0
- Direct download: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.0.0/v2-arcade-app.zip

Extract the ZIP into one folder and open `v2-arcade.html`. The 7.8 GB USB game corpus is intentionally not included in the app ZIP; place it at `./.games/pack/offline/` beside the app if you want the bundled offline games.

## Highlights

- Oxygen-style Online shell: 72 px icon rail, browser bar, section tabs, and dense cards.
- Full captured catalog metadata: 1,383 rows, favorites, recents, search, sort, JSON import/export, and source-host launch policy.
- Offline-first artwork: remote thumbnails are suppressed when `navigator.onLine` is false; letter tile fallback remains.
- Added `.manifest.json` and `PRESSHERETOSTART.html` so the bundled hub pages have their expected manifest and “return home” target.
- Games hub now exposes a working infinite-scroll toggle backed by `gamesInfiniteScroll`.
- Diagnostics Profiles now has a working Import profile button wired to `window.__profileImport`.
- Dead `hub-pin-favs` handler and unreachable `packFallbackHTML` fallback markup removed.

## Bug-check method

Two isolated A2A chains were used:

- `v2-release-button-audit`: Big Pickle A + Big Pickle B, button/handler/dead-control audit.
- `v2-release-render-audit`: NVIDIA Super VL + OpenRouter Free, rendering/UI/release-target audit.

Both chains reported their findings to separate report files, then rechecked the fixes read-only. Their findings were combined with headless runtime verification that opened all 31 registered apps and all 15 bundled hub pages.

## Verification results

- Canonical V2 feature suite: `420 passed, 0 failed of 420 feature checks`
- Online 1601-1700 suite: `100 passed, 0 failed of 100 feature checks`
- Catalog smoke suite: `13 passed, 0 failed of 13 catalog checks`
- Online layout smoke suite: `7 passed, 0 failed of 7 layout checks`
- Release/runtime audit: `9 passed, 0 failed of 9 release checks`
- Release package: app ZIP plus separate SHA-256 checksum; no `.games` corpus included.

Tolerated suite console exceptions remain the closed-AudioContext suspend/resume messages from audio teardown tests.
