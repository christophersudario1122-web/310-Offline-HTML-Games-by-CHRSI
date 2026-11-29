# V2 ARCADE v2.1.2 — Target-Style Hydrogen Home

This additive release rebuilds the Oxygen home shell from the real post-redirect target UI while keeping the dependency-free single-file arcade unchanged underneath. The `v2.0.0`, `v2.1.0`, and `v2.1.1` releases and their downloads remain untouched.

## Download

- App ZIP: `v2-arcade-app.zip`
- SHA-256 checksum: `v2-arcade-app.zip.sha256`
- Release page: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/tag/v2.1.2

Extract the ZIP into one folder and open `v2-arcade.html`. The USB game corpus is intentionally not included. For local offline play, place it at `./.games/pack/offline/` beside the app; on the hosted build it is served from public R2.

## What changed

- Replaced the earlier light “study desk” approximation with the target's real geometry: black full-bleed background, two-row full-width browser chrome, animated red/black wallpaper stand-in, 560x50 centered search, 36px scrollable quick row with all 22 launchers, translucent side rails, and a floating 533x66 dock with eight items and a sliding highlight.
- Kept the Hydrogen wordmark and side-rail branding, the tab strip and new-tab menu, the hidden focusable desktop, and every compatibility hook including `window.__v2OxygenShell()`.
- Changed the wallpaper animations from expensive filtered/blurred layers to compositor-only transforms so timed canvas and speech-assistant checks pass reliably again.
- Republished the generated app and Cloudflare package with the new hash; `v2.1.0` and `v2.1.1` downloads were not replaced.

## Verification results

Exact final suite results are recorded in `docs/RELEASE-AND-VERIFICATION.md`. The finalized checks included:

- Canonical V2 feature suite against the final assembled HTML: `420 passed, 0 failed of 420 feature checks`
- Online 1601–1700, 1701–1800, 1801–1900, and 1901–2000 suites: `100/100` each
- Catalog `13/13`, layout `7/7`, Oxygen `21/21`, release/runtime `9/9`, pack-online `8/8`, target geometry audit PASS
- Cloudflare package build/verify, preview verification `13/13`, then production verification `13/13`

Verified artifacts:

- Reassembled `v2-arcade.html`: `2029991 bytes`
- Internal HTML SHA-256: `6155ef54c5d22f9e6e0a24b9da9469f05066b3910d015a771433ed83c0985976`
- Cloudflare package: 26 files / `2,951,321` bytes, 40 rewrites, 10 header blocks, PASS

Tolerated suite console exceptions remain the closed-AudioContext suspend/resume messages from audio teardown tests.

## Cloudflare hosting

A generated Cloudflare Pages Direct Upload package is available in `cloudflare-dist/`. One canonical `index.html` is served at `/`; `/v2-arcade.html` is rewritten to it. The 19 hub files are mirrored to `hub/*` with exact rewrites for both `/.hub/…` and `/hub/.…` paths. HTML uses `public, max-age=0, must-revalidate`; hub JS/metadata use `public, max-age=3600`; same-name HTML is never `immutable`. No restrictive CSP is applied because the app uses inline scripts, blob iframes, canvases, WebAudio, and same-origin hub pages.

Production is live at https://hydrogengames.pages.dev/ (deployment `ccb0fc84-f1f6-4c32-b3e0-f8076587adf3`). The verified preview was https://ca238975.hydrogengames.pages.dev (deployment `ca238975-679c-4c5c-a313-1aa72aef737c`). No custom domain is attached. The USB Pack corpus is mirrored to public R2 at `https://pub-05fcee88710d4af1923cf47fb87287ed.r2.dev/pack/offline/`; no credentials are stored in the repository or deploy package.
