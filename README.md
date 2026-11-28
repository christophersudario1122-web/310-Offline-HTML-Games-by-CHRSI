# V2 ARCADE

A Nebula-style offline arcade desktop, rebuilt from scratch as one dependency-free HTML file. This repository is the working tree for the published **v2.1.0** release.

## Current release

| Item | Value |
| --- | --- |
| Tag | `v2.1.0` |
| Release ID | `461636162` |
| Target commit | `ac8ea33ab6e61a9a647d282c5af259d8a3cb995e` |
| Release page | https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/tag/v2.1.0 |
| App ZIP SHA-256 | `5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d` |
| Generated HTML bytes | `2020247` |
| Generated HTML SHA-256 | `094f4015527ec7b83d28fcef4c9502fe9c1c704dcd7ace747048d6af0e33b614` |

The previous `v2.0.0` release and its download remain unchanged. The `v2.1.0` ZIP was downloaded back from GitHub and its internal `v2-arcade.html` matched the local generated file byte-for-byte. Older documentation saying `2017015 bytes` is stale.

Versioned asset links avoid GitHub's cached first upload under the same asset name:

- ZIP: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.0/v2-arcade-app.zip?v=5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d
- SHA-256 file: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.0/v2-arcade-app.zip.sha256?v=5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d

## What it is

- **`v2-arcade.html`** — the whole app. Open it in any modern browser (double-click or `file://`). No server, no build step, no network access required, no npm.
- **`.hub/`** — bundled copy of the old hub's launcher pages (0.9 MB, 19 files). Holds `.boot-launch.html` (the ~2 s boot animation + redirect wrapper every pack game routes through) plus the bridged pages (Notes, Keybinds, Sci-Calc, Hub Snake, Motion, Login, Legacy Settings, etc.). Resolved by the app as `./.hub/…`.
- **`.games/`** — local-only USB pack corpus (~7.8 GB, 14,316 files): `.games/pack/offline/` with 512 top-level game files (488 `.html` + 23 `.htm` + 1 `.js`) and 150 asset folders. Resolved by the app as `./.games/pack/offline/`. The folders carry the hidden attribute — use `Get-ChildItem -Force` / `dir /a` to see them. This corpus is intentionally excluded from the release ZIP and Cloudflare deploy package.
- **`nebula-os.html`** — the design reference this format was reverse-engineered from. Untouched; do not ship it as V2.
- **`build/`** — 25 ordered source parts (`01-head.css` … `25-term.js`) plus `pack-audit.json`. The parts are concatenated in a fixed order to produce `v2-arcade.html`. Edit parts here, never the assembled file, or your changes will be lost on the next join.
- **`tooling/`** — canonical `feature-suite.mjs`, debug helpers, and Cloudflare package build/verify scripts.
- **`docs/`** — full technical, configuration, release, Cloudflare, MCP, troubleshooting, and file-manifest documentation. Start at [docs/README.md](./docs/README.md).
- **`cloudflare-dist/`** — generated Cloudflare Pages Direct Upload package: one canonical `index.html`, mirrored hub files under `hub/`, `_headers`, `_redirects`, `manifest.json`, `PRESSHERETOSTART.html`, `robots.txt`, and `deploy-info.json`. It is 26 files / 2,940,994 bytes and is locally validated. It is live at https://hydrogengames.pages.dev/ (production deployment `5e0f55fa-0c27-43e3-9cf6-7dbffc8c8cf0`).

The folder is fully self-contained for local use: the pack and the hub pages live **inside** `V2 ARCADE`, so nothing here depends on the sibling `TERMINAL ARCADE` folder anymore. Copy the whole `V2 ARCADE` directory anywhere (USB stick included) and it works as-is. Note the online Mantle services (Basalt/Slate/Vent/Magma) still require network access by nature; only Mineral's local offline builds work with no connection.

## What it does

- Nebula-format desktop shell: sidebar with collapsible, labeled folder groups (Apps / Tools / Extras — click the folder header to collapse/expand; state persists), dock, tray, big clock, wallpaper canvas (10 animated wallpapers), 3-step onboarding, tab cloak.
- Oxygen-inspired home shell with top bar, tab strip, centered symbol, moving web background, animated grid, and cursor trail. The sidebar is visually hidden on the home shell while its DOM remains available for compatibility checks.
- Arch Linux TTY boot screen (~2 s, skippable) on every launch: figlet ARCH wordmark in Arch blue, kernel dmesg filler plus systemd-style `[ OK ]` lines (627 pack games registered, .hub mounted…), scanline sweep, progress bar, CRT power-on flash. Click / Esc / Enter / Space skips it; it auto-disables with reduce-motion, can be turned off in Settings → Layout ("Boot animation"), and replays on demand with the `boot` Terminal command.
- 15 built-in mini-games (canvas): Neon Snake, Block Stack, 2048, Flappy Orb, Brick Breaker, Pong Duel, Cube Dash, Memory Match, Minesweeper, Tic Tac Toe AI, Star Invaders, Connect Four AI, Nebula Drift, Simon Says, Whack-a-Mole.
- One merged Games tab: built-in games, all 627 USB pack games and imported HTML games live in a single window with a left rail (🎮 Built-in / 📦 USB Pack / ⬇ Imported). Built-in section keeps categories (All / Favorites / Recent / Action / Arcade / Puzzle / Sports / Strategy); pack section keeps All / Favorites / Recent. Pack entries are slugs, extensions come from the HTM set embedded in the launcher and verified against on-disk files. The sidebar/dock still have both "Games" and "USB Game Pack" entries — they open the merged window on the matching section.
- Import HTML games into the merged tab: give it a name, an emoji icon and one `.html` file (max 4 MB). Stored as `v2.htmlgames` in localStorage, shown as your cards, launched via a blob iframe window with `allow-same-origin` so canvas games work. Mind the ~5 MB localStorage quota — the app tells you when storage is full.
- Desktop folders: double-click the ＋ New folder icon on the desktop to create a labeled folder, tick the apps that belong in it, then double-click the folder to open it. Right-click any folder for Rename / Edit contents / Delete. Folders persist in `v2.settings` (`deskFolders`).
- Pack network audit (from `build/pack-audit.json`, injected at join time as `__NET_GAMES__`): 111 of the 627 games load remote assets and 6 are multiplayer relays. The USB Game Pack tab presents the pack fully offline; the audit is listed only in the System app's "Pack network audit" row.
- Deep customization (Settings → Appearance / Layout / Terminal): 47 themes (including light Paper / Daylight / Sand and High Contrast), accent presets + one-click random accent generator, custom override colors, accent glow, flat buttons, font family (System / Mono / Serif / Rounded), font scale, corner radius, icon size, window shadow, game/pack card sizes, surface style (Glass / Solid / Flat), dock position (Bottom / Left / Right), sidebar side, big-clock toggle, 12h/24h clock, reduce motion, sticker toggle. Terminal looks: Modern dark, Paper light, CRT Green / Amber / Ice with scanlines, phosphor glow, flicker and a power-on animation (`look <modern|paper|green|amber|ice>` in the shell, plus `theme <id|random>`). Export/reset everything from Settings → Storage.
- Extras ported from the old hub: **Online** (Mantle services menu — Mineral/Basalt/Vent/Slate/Magma with mirror failover, local offline builds and terms modal), **Stats**, **Secrets** (needs 3 achievements), **Shortcuts**, **Soundboard** (native), plus **Notes, Keybinds, Hidden Arcade, Sci Calculator, Hub Snake, Motion Showreel, Login, Legacy Settings** as bridge buttons that open the bundled `.hub` pages in a new tab.
- Supporting apps: Movies, Anime, Music (generative WebAudio), Code (sandboxed live preview), Calculator, Calendar, Notepad, Browser, Terminal (incl. `neofetch`), Paint, Clock, System, Wallpapers, Settings.
- Shared new-tab menu: the Oxygen shell `+` and the browser `+` open the same menu with Game library, Calculator, AI, Browser, Movies, Music, USB pack, and Settings.

## Documentation

- [Documentation index](./docs/README.md)
- [Technical reference](./docs/V2-ARCADE-TECHNICAL-REFERENCE.md) — architecture, assembly, storage, diagnostics, security model
- [Configuration reference](./docs/CONFIGURATION-REFERENCE.md) — paths, identifiers, apps, games, 47 themes, wallpapers, storage keys, provider constants
- [Release and verification record](./docs/RELEASE-AND-VERIFICATION.md) — suite results, hashes, GitHub cache caveat, A2A validation
- [Cloudflare deployment runbook](./docs/CLOUDFLARE-DEPLOYMENT.md) — Direct Upload, rewrites, headers, cache policy, R2, rollback, live verification
- [Cloudflare MCP discovery](./docs/CLOUDFLARE-MCP-DISCOVERY.md) — official endpoints and why no Cloudflare MCP was used here
- [Troubleshooting](./docs/TROUBLESHOOTING.md) — symptom-first fixes
- [File manifest](./docs/FILE-MANIFEST.md) — sizes and SHA-256 hashes for source/deploy files

## Rebuild the single file

**Never edit `v2-arcade.html` directly.** It is generated. Use the fixed assembler from its exact location:

```powershell
node C:/Users/Tommy/AppData/Local/Temp/opencode/assemble-v2.js
```

The assembler concatenates the 25 ordered parts in `build/` and appends `17-init.js` last so initialization runs after every definition. It replaces `__PACK_REGISTRY__` and `__NET_GAMES__` in `build/07-games.js` with the 627-slug registry and the network/ws audit derived from `build/pack-audit.json`. Keep those placeholder literals intact and never modify `tooling/feature-suite.mjs`.

After any `build/` edit, reassemble and rerun:

```powershell
node tooling/feature-suite.mjs
node C:/Users/Tommy/AppData/Local/Temp/opencode/feature-suite-1601-1700.mjs
node C:/Users/Tommy/AppData/Local/Temp/opencode/catalog-smoke.mjs
node C:/Users/Tommy/AppData/Local/Temp/opencode/layout-smoke.mjs
node C:/Users/Tommy/AppData/Local/Temp/opencode/oxygen-smoke.mjs
node C:/Users/Tommy/AppData/Local/Temp/opencode/release-audit.mjs
```

Latest results after the v2.1.0 build edits:

```text
419 passed, 1 failed of 420 feature checks (timing-sensitive; focused rechecks pass; see docs/RELEASE-AND-VERIFICATION.md)
100 passed, 0 failed of 100 feature checks
13 passed, 0 failed of 13 catalog checks
7 passed, 0 failed of 7 layout checks
18 passed, 0 failed of 18 Oxygen checks
9 passed, 0 failed of 9 release checks
```

The only tolerated console exceptions are the closed-AudioContext teardown messages `InvalidStateError: Cannot suspend a closed AudioContext.` and `InvalidStateError: Cannot resume a closed AudioContext.`

## Cloudflare package

Regenerate and validate the deploy bundle with:

```powershell
node tooling/build-cloudflare-package.mjs
node tooling/verify-cloudflare-package.mjs
```

Expected verifier result:

```text
files: 26 bytes: 2940994
routes checked: 63 relative refs checked: 20
redirects: 39 header blocks: 10
PASS: package structure, rewrites, headers, and relative references are valid locally
```

The package serves `index.html` at `/` and rewrites `/v2-arcade.html` to `/index.html` so the ~2 MB HTML is not duplicated. Dot-prefixed hub files are mirrored to ordinary `hub/*` names and exact rewrites preserve the app's literal `./.hub/…` URLs. HTML uses `public, max-age=0, must-revalidate`; hub JS uses a short `max-age=3600`; no same-name HTML is `immutable`. A restrictive CSP is deliberately not applied because the app uses inline scripts, blob iframes, canvases, WebAudio, and same-origin hub pages.

Live production URL: https://hydrogengames.pages.dev/ (Cloudflare Pages project `hydrogengames`, production deployment `5e0f55fa-0c27-43e3-9cf6-7dbffc8c8cf0`). Preview: https://preview.hydrogengames.pages.dev. There is no custom domain attached; attaching a domain you already own is free, but the domain registration itself is not.

For live deployment steps, cache rationale, R2 options, live verification, and rollback, see [docs/CLOUDFLARE-DEPLOYMENT.md](./docs/CLOUDFLARE-DEPLOYMENT.md). No Cloudflare MCP was exposed in the current tool catalog; official endpoints are recorded in [docs/CLOUDFLARE-MCP-DISCOVERY.md](./docs/CLOUDFLARE-MCP-DISCOVERY.md).
