# V2 ARCADE configuration reference

This document lists the constants, paths, identifiers, and storage keys that are safe to rely on when maintaining the app or wiring a host such as Cloudflare.

## 1. Literal asset paths

| Constant / literal | Value | Defined or used in |
| --- | --- | --- |
| `PACK_BASE` | `.games/` | `build/07-games.js` |
| `PACK_DIR` | `.games/pack/offline/` | `build/07-games.js` |
| `PACK_BOOT_WRAPPER` | `.hub/.boot-launch.html` | `build/07-games.js` |
| `HUB_BASE` | `./.hub/` | `build/18-extras.js` |
| Manifest link | `../.manifest.json` from hub pages | `.hub/*.html` |
| Home link | `../PRESSHERETOSTART.html` from hub pages | `.hub/*.html` |
| App manifest `start_url` | `./v2-arcade.html` | `.manifest.json` |

Do not change these literals without changing the app, the hub pages, and the Cloudflare rewrite table together.

## 2. Pack candidate resolution

`packCandidates(slug)` in `build/07-games.js` probes these relative paths:

1. `.games/<slug>/index.html`
2. `.games/pack/<slug>/index.html`
3. `.games/<slug>.html`
4. `.games/pack/<slug>/index.html`
5. `.games/<slug>/index.html`
6. `.games/<slug>/<slug>.html`
7. `.games/<slug>/game.html`

The normal installed corpus lives at `.games/pack/offline/<slug>.html` or `.games/pack/offline/<slug>/index.html`. Any online mirror must preserve this relative layout or rewrite it at the edge.

## 3. App identifiers

The lazy-loading registry in `build/18-extras.js` identifies these secondary apps:

`movies`, `anime`, `music`, `code`, `calculator`, `calendar`, `notepad`, `browser`, `terminal`, `paint`, `clock`, `wallpapers`, `online`, `soundboard`, `stats`, `secrets`, `shortcuts`, `notes`, `keybinds`, `konami`, `scicalc`, `hubsnake`, `motion`, `login`, `legacysettings`.

Together with the primary desktop/games/catalog apps, the release audit registers 31 apps.

## 4. Built-in games

From `build/11-engine.js`:

| ID | Name | Category |
| --- | --- | --- |
| `snake` | Neon Snake | Arcade |
| `block` | Block Stack | Puzzle |
| `g2048` | 2048 | Puzzle |
| `flappy` | Flappy Orb | Arcade |
| `breakout` | Brick Breaker | Arcade |
| `pong` | Pong Duel | Arcade |
| `dash` | Cube Dash | Arcade |
| `memory` | Memory Match | Puzzle |
| `mines` | Minesweeper | Puzzle |
| `ttt` | Tic Tac Toe | Strategy |
| `invaders` | Space Invaders | Arcade |
| `c4` | Connect Four | Strategy |
| `drift` | Nebula Drift | Arcade |

Additional game modules in `12-games1.js` … `16-games5.js` complete the 15 built-in canvas games: Simon Says and Whack-a-Mole plus the remaining support logic and UI paths.

## 5. Wallpapers

From `build/04-core.js`:

`aurora`, `nebula`, `stars`, `matrix`, `waves`, `particles`, `grid`, `rain`, `fireflies`, `image`.

## 6. Themes

`build/04-core.js` contains 47 theme definitions. Representative IDs:

- Dark: `midnight`, `ember`, `crimson`, `moss`, `ocean`, `sunset`, `sakura`, `grape`, `cyberpunk`, `toxic`, `bloodmoon`, `arctic`, `coffee`, `lavender`, `mint`, `royal`, `copper`, `cherry`, `steel`, `void`, `retro`, `vaporwave`, `forest`, `rosegold`, `matrix`, `bubblegum`, `noir`, `onyx`.
- Bright: `paper`, `daylight`, `sand`.
- Color-vision friendly: `cb-deuteranopia` family IDs `cb-deutan`, `cb-protan`, `cb-tritan`.
- High contrast: `contrast`.

Older documentation saying “44 themes” is stale; the source registry has 47 entries at this build.

## 7. Bundled hub pages

`.hub/` contains 19 files: 15 HTML pages and 4 JavaScript helpers.

HTML: `.boot-launch.html`, `.calculator.html`, `.keybinds.html`, `.konami.html`, `.library.html`, `.login.html`, `.motion-showreel.html`, `.notes.html`, `.secrets.html`, `.settings.html`, `.shortcuts.html`, `.snake.html`, `.soundboard.html`, `.stats.html`, `services-hub.html`.

JavaScript: `.arcade-features.js`, `.boot-transition.js`, `.motion.js`, `.shared-features.js`.

The release audit opens all 15 HTML pages cleanly.

## 8. Storage keys

| Key / prefix | Meaning |
| --- | --- |
| `v2.settings` | Main settings object |
| `v2.favorites` | Favorites list |
| `v2.recents` | Recent items |
| `v2.gameplays` | Play counters |
| `v2.htmlgames` | Imported HTML games |
| `v2.term.history` | Terminal command history |
| `v2.term.aliases` | Terminal aliases |
| `v2.notify.log` | Notification log |
| `v2.desk.order` | Desktop icon order; literal `"null"` resets it |
| `v2.desk.pos` | Desktop icon positions; literal `"{}"` resets them |
| `v2.lastExport` | Last export timestamp |
| `v2.stats.legacyImported` | Legacy stats migration marker |
| `v2.migration.<id>` | Per-migration one-shot flag |
| `v2.quarantine.<name>` | Malformed JSON preserved for debugging |
| `v2.fixtures`, `v2.fixtureBackup`, `v2.fixtureFolders` | Test fixture state cleared by debug tools |

Typed storage helpers quarantine malformed values instead of throwing, and UI code shows one-time corruption warnings for favorites, recents, and play counts.

## 9. Terminal commands

Confirmed command families from `build/25-term.js` and feature checks:

`help`, `whoami`, `date`, `echo`, `clear`, `theme`, `nexttheme`, `calc`, `df`, `notify`, `alias`, `unalias`, `history`, `set`, `boot`, `neofetch`, `open`, `ls`, `cat`, `mkdir`, `touch`, `rm`, `pwd`, `export`, plus extended feature commands registered by `19-features.js` and `20-keys.js`.

Use `help` in the running app for the authoritative list at that build.

## 10. Provider and A2A constants

| Setting | Value |
| --- | --- |
| Universal A2A port | `3001` |
| Big Pickle A worker port | `3002` |
| Big Pickle B worker port | `3003` |
| OpenRouter Free worker port | `3006` |
| NVIDIA Super VL worker port | `3007` |
| `syncBudgetMs` | `0` |
| `A2A_MCP_SYNC_BUDGET_MS` | `"0"` |
| NVIDIA key path | `C:\Users\Tommy\a2a-wrapper\runtime\nvidia.key` (never print the key) |

OpenRouter Free remains available and unchanged. The RPM checks recorded rate-limit retries there; NVIDIA Super VL showed no observed rate-limit signal under the same burst pattern.

## 11. Release links

| Item | URL |
| --- | --- |
| Release page | https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/tag/v2.1.2 |
| Versioned ZIP | https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.2/v2-arcade-app.zip?v=7fd8fa7473db97a333246a5e110e89252d7c281d504fa36d428f2ac47b117287 |
| Versioned checksum | https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.2/v2-arcade-app.zip.sha256?v=7fd8fa7473db97a333246a5e110e89252d7c281d504fa36d428f2ac47b117287 |

The `?v=<hash>` suffix is intentional: GitHub cached an earlier upload under the same asset name, while the versioned URL and API asset download serve the corrected final bytes.
