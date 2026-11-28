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
- `build/` — 25 ordered source parts plus `pack-audit.json`; the registry/audit are injected at assembly time.
- `tooling/` — canonical feature suite, debug helpers, and Cloudflare package build/verify scripts.
- `docs/` — technical, configuration, release, Cloudflare, MCP, troubleshooting, and file-manifest documentation.
- `cloudflare-dist/` — generated Cloudflare Pages Direct Upload folder (26 files / 2,940,200 bytes); not part of the release ZIP.
- `PRESSHERETOSTART.html` — redirect for legacy hub “return home” links.
- `.manifest.json` — install manifest referenced by hub pages.

## Verification

The release was gated on the canonical 420-check suite, the 100-check Online suite, the 13-check catalog suite, the 7-check layout suite, an 18-check Oxygen/glyph/menu suite, and a 9-check release/runtime audit covering all 31 registered apps and 15 hub pages. All passed with zero failures.

Verified artifact values:

- Internal HTML bytes: `2020247`
- Internal HTML SHA-256: `094f4015527ec7b83d28fcef4c9502fe9c1c704dcd7ace747048d6af0e33b614`
- ZIP bytes: `1469561`; ZIP entries: `54`
- ZIP SHA-256: `5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d`

## Cloudflare hosting

The generated `cloudflare-dist/` folder is a locally validated Cloudflare Pages Direct Upload package, not a ZIP. Rebuild with `node tooling/build-cloudflare-package.mjs`, verify with `node tooling/verify-cloudflare-package.mjs`, and deploy with `npx wrangler pages deploy "<path>\cloudflare-dist" --project-name <PROJECT_NAME>`. The verifier reported 26 files / 2,940,200 bytes, 45 routes plus 20 relative references, 21 rewrites, and 10 header blocks, all passing.

The package serves one canonical `index.html`; `/v2-arcade.html` is rewritten to it. Dot-prefixed hub files are mirrored to `hub/*` and preserved with exact rewrites. HTML uses `public, max-age=0, must-revalidate`; non-fingerprinted JS/metadata use `public, max-age=3600`; same-name HTML is never immutable. No restrictive CSP is applied because the app uses inline scripts, blob iframes, canvases, WebAudio, and same-origin hub pages. Rollback is performed in the Cloudflare dashboard from Deployments → **Rollback to this deployment**. No live deployment was performed because no Cloudflare account/project/credentials were supplied. See `docs/CLOUDFLARE-DEPLOYMENT.md` in the repository for the full runbook.
