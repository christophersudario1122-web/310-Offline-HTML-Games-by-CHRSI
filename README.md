# V2 ARCADE

A Nebula-style offline arcade desktop, rebuilt from scratch as one dependency-free HTML file. This repository is the working tree for the published **v2.1.2** release.

## Current release

| Item | Value |
| --- | --- |
| Tag | `v2.1.2` |
| Release ID | `462114844` |
| Target commit | `8f36e83f5979f1ee153bf1943f723e8cb9460f14` |
| State | Published, not draft, not prerelease |
| Release page | https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/tag/v2.1.2 |
| App ZIP SHA-256 | `7fd8fa7473db97a333246a5e110e89252d7c281d504fa36d428f2ac47b117287` (`1489181` bytes) |
| Generated HTML bytes | `2029991` |
| Generated HTML SHA-256 | `6155ef54c5d22f9e6e0a24b9da9469f05066b3910d015a771433ed83c0985976` |

Versioned asset links avoid GitHub's cached first upload under the same asset name:

- ZIP: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.2/v2-arcade-app.zip?v=7fd8fa7473db97a333246a5e110e89252d7c281d504fa36d428f2ac47b117287
- SHA-256 file: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.2/v2-arcade-app.zip.sha256?v=7fd8fa7473db97a333246a5e110e89252d7c281d504fa36d428f2ac47b117287

The `v2.0.0`, `v2.1.0`, and `v2.1.1` releases and their downloads remain unchanged. v2.1.2 is additive: it changes the live homepage shell and the source parts that generate the app, but it does not rewrite historical tags or assets.

## What changed in v2.1.2

- Rebuilt the Oxygen home shell from the real post-redirect target UI's DOM and computed CSS instead of the earlier light “study desk” approximation.
- Added a black full-bleed background, two-row full-width browser chrome, animated red/black wallpaper stand-in, a large centered Hydrogen wordmark, centered search, a single-row horizontally scrollable 22-button quick launcher, translucent side rails, and a floating eight-item dock with a sliding highlight.
- Preserved every compatibility hook: `.ox-topbar`, `#ox-symbol` with two `.h2-atom`, animated `.ox-webmotion`/`.ox-webgrid`, 22 `.ox-quick button[data-item]`, hidden focusable `#desktop`, `#ox-newtab`, `#ox-tabstrip .ox-tab`, `#ox-tabmenu`, and `window.__v2OxygenShell()`.
- Replaced the heavy full-screen blur/filter animations with compositor-only transforms so timed canvas and speech-assistant checks are no longer delayed. The canonical suite is `420/420` again.
- Kept Hydrogen branding in the wordmark and side rails while copying the target's layout, geometry, colors, and behavior. The published v2.1.1 app and ZIP were not modified.

## What it is

- **`v2-arcade.html`** — the whole app. Open it in any modern browser (double-click or `file://`). No server, no build step, no network access required, no npm.
- **`.hub/`** — bundled copy of the old hub's launcher pages (19 files). Holds `.boot-launch.html` (the boot animation + redirect wrapper every pack game routes through) plus the bridged pages (Notes, Keybinds, Sci-Calc, Hub Snake, Motion, Login, Legacy Settings, etc.). Resolved by the app as `./.hub/…`.
- **`.games/`** — local-only USB pack corpus (~6 GB, 14,299 files): `.games/pack/offline/` with 512 top-level game files and 150 asset folders. Resolved by the app as `./.games/pack/offline/`. The folders carry the hidden attribute — use `Get-ChildItem -Force` / `dir /a` to see them. This corpus is intentionally excluded from the release ZIP and Cloudflare deploy package.
- **`nebula-os.html`** — the design reference this format was reverse-engineered from. Untouched; do not ship it as V2.
- **`build/`** — 25 ordered source parts (`01-head.css` … `25-term.js`) plus `pack-audit.json`. The parts are concatenated in a fixed order to produce `v2-arcade.html`. Edit parts here, never the assembled file, or your changes will be lost on the next join.
- **`tooling/`** — canonical `feature-suite.mjs`, debug helpers, and Cloudflare package build/verify scripts.
- **`docs/`** — full technical, configuration, release, Cloudflare, MCP, troubleshooting, and file-manifest documentation. Start at [docs/README.md](./docs/README.md).
- **`cloudflare-dist/`** — generated Cloudflare Pages Direct Upload package: one canonical `index.html`, mirrored hub files under `hub/`, `_headers`, `_redirects`, `manifest.json`, `PRESSHERETOSTART.html`, `robots.txt`, and `deploy-info.json`. It is 26 files / 2,951,321 bytes and is locally validated. It is live at https://hydrogengames.pages.dev/ (production deployment `ccb0fc84-f1f6-4c32-b3e0-f8076587adf3`).

The folder is fully self-contained for local use: the pack and the hub pages live **inside** `V2 ARCADE`, so nothing here depends on the sibling `TERMINAL ARCADE` folder anymore. Copy the whole `V2 ARCADE` directory anywhere (USB stick included) and it works as-is. Note the online Mantle services (Basalt/Slate/Vent/Magma) still require network access by nature; only Mineral's local offline builds work with no connection.

## What it does

- Nebula-format desktop shell: sidebar with collapsible, labeled folder groups (Apps / Tools / Extras — click the folder header to collapse/expand; state persists), dock, tray, big clock, wallpaper canvas (10 animated wallpapers), 3-step onboarding, tab cloak.
- Oxygen-inspired home shell with full-width two-row browser chrome, back/forward/reload controls, a live tab strip, a moving red/black wallpaper with animated grid and cursor trail, a large Hydrogen wordmark, centered search, 22 one-click launchers in a scrollable row, translucent side rails, and a floating eight-item dock.
- Arch Linux TTY boot screen (~2 s, skippable) on every launch: figlet ARCH wordmark in Arch blue, kernel dmesg filler plus systemd-style `[ OK ]` lines, scanline sweep, progress bar, CRT power-on flash. Click / Esc / Enter / Space skips it; it auto-disables with reduce-motion, can be turned off in Settings → Layout ("Boot animation"), and replays on demand with the `boot` Terminal command.
- 15 built-in mini-games (canvas): Neon Snake, Block Stack, 2048, Flappy Orb, Brick Breaker, Pong Duel, Cube Dash, Memory Match, Minesweeper, Tic Tac Toe AI, Star Invaders, Connect Four AI, Nebula Drift, Simon Says, Whack-a-Mole.
- One merged Games tab: built-in games, all 627 USB pack games and imported HTML games live in a single window with a left rail (🎮 Built-in / 📦 USB Pack / ⬇ Imported). Pack entries are slugs; the corrected 23-entry HTM set covers only the files that really use `.htm`, and hosted launches use public R2 while local launches use the USB corpus.
- Import HTML games into the merged tab: give it a name, an emoji icon and one `.html` file (max 4 MB). Stored as `v2.htmlgames` in localStorage, shown as your cards, launched via a blob iframe window with `allow-same-origin` so canvas games work.
- Desktop folders: double-click the ＋ New folder icon on the desktop to create a labeled folder, tick the apps that belong in it, then double-click the folder to open it. Right-click any folder for Rename / Edit contents / Delete. Folders persist in `v2.settings` (`deskFolders`).
- Pack network audit (from `build/pack-audit.json`, injected at join time as `__NET_GAMES__`): 111 of the 627 games load remote assets and 6 are multiplayer relays. The USB Game Pack tab presents the pack fully offline; the audit is listed only in the System app's "Pack network audit" row.
- Deep customization (Settings → Appearance / Layout / Terminal): 47 themes, accent presets + one-click random accent generator, custom override colors, accent glow, flat buttons, font family, font scale, corner radius, icon size, window shadow, game/pack card sizes, surface style, dock position, sidebar side, big-clock toggle, 12h/24h clock, reduce motion, sticker toggle. Terminal looks: Modern dark, Paper light, CRT Green / Amber / Ice with scanlines, phosphor glow, flicker and a power-on animation.
- Extras ported from the old hub: **Online** (Mantle services menu with mirror failover, local offline builds and terms modal), **Stats**, **Secrets**, **Shortcuts**, **Soundboard** (native), plus **Notes, Keybinds, Hidden Arcade, Sci Calculator, Hub Snake, Motion Showreel, Login, Legacy Settings** as bridge buttons that open the bundled `.hub` pages in a new tab.
- Supporting apps: Movies, Anime, Music (generative WebAudio), Code (sandboxed live preview), Calculator, Calendar, Notepad, Browser, Terminal (incl. `neofetch`), Paint, Clock, System, Wallpapers, Settings.
- Shared new-tab menu: the Oxygen shell `+` and the browser `+` open the same menu with Game library, Calculator, AI, Browser, Movies, Music, USB pack, and Settings.

## Documentation

- [Documentation index](./docs/README.md)
- [Technical reference](./docs/V2-ARCADE-TECHNICAL-REFERENCE.md)
- [Configuration reference](./docs/CONFIGURATION-REFERENCE.md)
- [Release and verification record](./docs/RELEASE-AND-VERIFICATION.md)
- [Cloudflare deployment runbook](./docs/CLOUDFLARE-DEPLOYMENT.md)
- [Cloudflare MCP discovery](./docs/CLOUDFLARE-MCP-DISCOVERY.md)
- [Troubleshooting](./docs/TROUBLESHOOTING.md)
- [File manifest](./docs/FILE-MANIFEST.md)

## Rebuild the single file

**Never edit `v2-arcade.html` directly.** It is generated. Use the fixed assembler from its exact location:

```powershell
node C:/Users/Tommy/AppData/Local/Temp/opencode/assemble-v2.js
```

The assembler concatenates the 25 ordered parts in `build/` and appends `17-init.js` last so initialization runs after every definition. It replaces `__PACK_REGISTRY__` and `__NET_GAMES__` in `build/07-games.js` with the registry and network audit derived from `build/pack-audit.json`. Keep those placeholder literals intact and never modify `tooling/feature-suite.mjs`.

After any `build/` edit, reassemble and rerun:

```powershell
node tooling/feature-suite.mjs
node C:/Users/Tommy/AppData/Local/Temp/opencode/feature-suite-1601-1700.mjs
node C:/Users/Tommy/AppData/Local/Temp/opencode/feature-suite-1701-1800.mjs
node C:/Users/Tommy/AppData/Local/Temp/opencode/feature-suite-1801-1900.mjs
node C:/Users/Tommy/AppData/Local/Temp/opencode/feature-suite-1901-2000.mjs
node C:/Users/Tommy/AppData/Local/Temp/opencode/catalog-smoke.mjs
node C:/Users/Tommy/AppData/Local/Temp/opencode/layout-smoke.mjs
node C:/Users/Tommy/AppData/Local/Temp/opencode/oxygen-smoke.mjs
node C:/Users/Tommy/AppData/Local/Temp/opencode/target-ui-audit.mjs
node C:/Users/Tommy/AppData/Local/Temp/opencode/release-audit.mjs
node C:/Users/Tommy/AppData/Local/Temp/opencode/pack-online-smoke.mjs
```

Latest results after the v2.1.2 build edits:

```text
420 passed, 0 failed of 420 feature checks
100 passed, 0 failed of 100 feature checks (online 1601–1700, 1701–1800, 1801–1900, 1901–2000)
13 passed, 0 failed of 13 catalog checks
7 passed, 0 failed of 7 layout checks
21 passed, 0 failed of 21 Oxygen checks
PASS target-style geometry (85px header, 40px tab row, 42px tool row, 560x50 search, 36px quick row, 533x66 dock, 22 quick buttons)
9 passed, 0 failed of 9 release checks
8 passed, 0 failed of 8 pack-online checks
13 passed, 0 failed of 13 live deployment checks (preview and production)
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
files: 26 bytes: 2951321
routes checked: 63 relative refs checked: 20
redirects: 40 header blocks: 10
PASS: package structure, rewrites, headers, and relative references are valid locally
```

The package serves `index.html` at `/` and rewrites `/v2-arcade.html` to `/index.html` so the ~2 MB HTML is not duplicated. Dot-prefixed hub files are mirrored to ordinary `hub/*` names and exact rewrites preserve the app's literal `./.hub/…` URLs. HTML uses `public, max-age=0, must-revalidate`; hub JS uses a short `max-age=3600`; no same-name HTML is `immutable`. A restrictive CSP is deliberately not applied because the app uses inline scripts, blob iframes, canvases, WebAudio, and same-origin hub pages.

Live production URL: https://hydrogengames.pages.dev/ (Cloudflare Pages project `hydrogengames`, production deployment `ccb0fc84-f1f6-4c32-b3e0-f8076587adf3`, deployment URL https://ccb0fc84.hydrogengames.pages.dev). Verified preview: https://ca238975.hydrogengames.pages.dev (deployment `ca238975-679c-4c5c-a313-1aa72aef737c`, alias https://preview.hydrogengames.pages.dev). There is no custom domain attached; the free `pages.dev` URL is active.

For live deployment steps, cache rationale, the public R2 pack mirror, live verification, and rollback, see [docs/CLOUDFLARE-DEPLOYMENT.md](./docs/CLOUDFLARE-DEPLOYMENT.md). No Cloudflare MCP was exposed in the current tool catalog; official endpoints are recorded in [docs/CLOUDFLARE-MCP-DISCOVERY.md](./docs/CLOUDFLARE-MCP-DISCOVERY.md).
