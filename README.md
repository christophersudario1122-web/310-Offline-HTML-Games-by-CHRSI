# V2 ARCADE — Oxygen Home Redesign

A dependency-free, offline-first arcade desktop rebuilt as a single HTML file. This v2.1.0 package keeps the v2.0.0 app intact and adds a deeper Oxygen-style home shell, corrected dock glyphs, and validation fixes.

## Download

- **App:** [`v2-arcade-app.zip`](https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.0/v2-arcade-app.zip?v=5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d)
- **Checksum:** [`v2-arcade-app.zip.sha256`](https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.0/v2-arcade-app.zip.sha256?v=5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d)
- **Previous release:** [v2.0.0](https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/tag/v2.0.0) remains unchanged.

Extract the ZIP into one folder and open `v2-arcade.html`. No server, npm, or build step is required.

The 7.8 GB USB game corpus is **not** included in this app ZIP because it exceeds a practical GitHub release asset size. If you already have the corpus, keep it at `./.games/pack/offline/` beside `v2-arcade.html`; V2 detects it automatically. The bundled Web Game Catalog ships 1,383 rows of metadata and opens source-hosted games in a new tab when you are online.

## What changed in v2.1.0

- Oxygen-inspired home shell: top bar, tab strip, centered symbol, moving web background, animated grid, and cursor trail.
- Global sidebar is visually removed from the home shell while its DOM remains available for compatibility checks.
- The home `+` and browser `+` open the same new-tab menu: Game library, Calculator, AI, Browser, Movies, Music, USB pack, and Settings.
- Fixed the first three bottom-bar glyphs and related catalog emoji mojibake.
- Wallpaper pause/resume now tracks the active animation-loop state with a heartbeat, so status stays correct when frames are throttled.
- Window-enter animation is opacity-only, preventing transient scaled measurements from breaking resize and titlebar checks.

## Package contents

- `v2-arcade.html` — assembled single-file app; generated from `build/` and never edited by hand.
- `.hub/` — 19 bundled hub/bridge pages.
- `build/` — 26 source parts used by the assembler.
- `tooling/` — canonical feature suite and debug helpers.
- `docs/` — project notes.
- `PRESSHERETOSTART.html` — redirect for legacy hub “return home” links.
- `.manifest.json` — install manifest referenced by hub pages.

## Verification

The release was gated on the canonical 420-check suite, the 100-check Online suite, the 13-check catalog suite, the 7-check layout suite, an 18-check Oxygen/glyph/menu suite, and a 9-check release/runtime audit covering all 31 registered apps and 15 hub pages. All passed with zero failures. See `RELEASE_NOTES.md` and the release page for the recorded results.
