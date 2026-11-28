# Release and verification record

## Current release

| Item | Value |
| --- | --- |
| Tag | `v2.1.0` |
| Release ID | `461636162` |
| Target commit | `ac8ea33ab6e61a9a647d282c5af259d8a3cb995e` |
| State | Published, not draft, not prerelease |
| Release page | https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/tag/v2.1.0 |
| Versioned ZIP | https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.0/v2-arcade-app.zip?v=5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d |
| Versioned checksum | https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.0/v2-arcade-app.zip.sha256?v=5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d |
| Repository README commit | `cb63ab8b3da8d0ae13ce2c3e7c028881d4a9b76d` |
| Repository release notes commit | `6732c4dee1b6229fb9e5714b2a9cb0ce778e5a73` |
| README blob SHA | `7e048c42359197a3e3f9c05d8607d62ef47819c4` |
| Release notes blob SHA | `6a86e9ee4ed4dbd954093e01536322f4b1aeb889` |

`v2.0.0` and its download were left unchanged. v2.1.0 is an additive published release, not a replacement of the earlier tag.

## Authoritative artifact identity

The final ZIP was downloaded back from GitHub and unpacked locally on 2026-11-28.

| Item | Verified value |
| --- | --- |
| ZIP bytes | `1469561` |
| ZIP SHA-256 | `5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d` |
| ZIP entries | `54` |
| Internal HTML bytes | `2020247` |
| Internal HTML SHA-256 | `094f4015527ec7b83d28fcef4c9502fe9c1c704dcd7ace747048d6af0e33b614` |
| Local generated HTML SHA-256 | same as internal HTML |

The internal release HTML matches the current generated `v2-arcade.html` exactly. The release-note line saying `2017015 bytes` is a stale documentation typo; it is not the final artifact size.

Superseded ZIP hashes, retained for traceability only:

- `108b714fe1378a24ed65676307a39e7d7febd7c9f3945b1ee534dd3bc25cbd6b`
- `2694408aea842f911b047780105a195db03404f633ed414404eb60975c311727`
- `c4b7899050229f3254b713bee076fa9bf922c9c2c417316dc84b320f1165744f`

GitHub cached an earlier upload under the same asset name. The `?v=<final SHA-256>` query suffix and the GitHub API asset endpoint both return the corrected final bytes. The internal ZIP README and release notes intentionally link to the release page rather than a direct asset name to avoid stale cached downloads.

## Build contract

Never edit `v2-arcade.html` directly. The generated file is produced from 25 ordered parts in `build/` plus the injected pack registry and network audit.

Required assembler:

```powershell
node C:/Users/Tommy/AppData/Local/Temp/opencode/assemble-v2.js
```

Assembly order:

```text
01-head.css, 02-windows.css, 03-apps.css,
04-core.js, 05-wm.js, 06-chrome.js, 07-games.js, 08-apps1.js,
09-apps2.js, 10-apps3.js, 11-engine.js, 12-games1.js, 13-games2.js,
14-games3.js, 15-games4.js, 16-games5.js, 18-extras.js, 19-features.js,
20-keys.js, 21-a11y.js, 22-a11y2.js, 23-a11y3.js, 24-notepad.js, 25-term.js,
17-init.js
```

`17-init.js` is deliberately last so initialization runs after every definition. `__PACK_REGISTRY__` and `__NET_GAMES__` in `build/07-games.js` are replaced at assembly time; the assembler throws if either placeholder remains.

`tooling/feature-suite.mjs` is the canonical acceptance suite and must remain unchanged.

## Verification results

After the v2.1.0 build edits, these suites were run against the assembled file:

| Suite | Command | Result |
| --- | --- | --- |
| Canonical V2 features | `node tooling/feature-suite.mjs` | Clean runs recorded: `420 passed, 0 failed of 420 feature checks`; final post-Cloudflare reruns: `419 passed, 1 failed of 420 feature checks` (timing-sensitive single check; see note below) |
| Online 1601–1700 | `node C:/Users/Tommy/AppData/Local/Temp/opencode/feature-suite-1601-1700.mjs` | `100 passed, 0 failed of 100 feature checks` |
| Catalog smoke | `node C:/Users/Tommy/AppData/Local/Temp/opencode/catalog-smoke.mjs` | `13 passed, 0 failed of 13 catalog checks` |
| Layout smoke | `node C:/Users/Tommy/AppData/Local/Temp/opencode/layout-smoke.mjs` | `7 passed, 0 failed of 7 layout checks` |
| Oxygen/glyph/menu smoke | `node C:/Users/Tommy/AppData/Local/Temp/opencode/oxygen-smoke.mjs` | `18 passed, 0 failed of 18 Oxygen checks` |
| Release/runtime audit | `node C:/Users/Tommy/AppData/Local/Temp/opencode/release-audit.mjs` | `9 passed, 0 failed of 9 release checks` |

The canonical suite is stable in focused runs but has a known timing flake in long unattended runs. The single failure alternates between `F0499` (Settings search focus checked after a 500 ms wait) and `F625` (sidebar fuzzy result checked after a 400 ms debounce wait). Both pass when rerun in isolation:

```text
node tooling/feature-suite.mjs --only F0499   # 1 passed, 0 failed
node tooling/feature-suite.mjs --only F625    # 1 passed, 0 failed
node tooling/feature-suite.mjs --only F624,F625 # 2 passed, 0 failed
```

The full 299-check prefix ending at `F625` also passed (`299 passed, 0 failed of 299 feature checks`). No app source was changed in response because the behavior is correct when the suite is not competing with other shell/browser load, and `tooling/feature-suite.mjs` must remain unchanged. Both clean 420/420 logs and the final 419/420 logs are retained as evidence.

The release audit confirms:

- 31 registered apps open with rendered content;
- all 15 bundled hub pages render without broken images or errors;
- catalog images are suppressed offline and kept online;
- infinite-scroll control and profile import button are live;
- dead controls are absent and replacements are present;
- no unexpected app runtime exceptions.

Tolerated console exceptions in the feature suite are limited to closed-AudioContext teardown messages:

- `InvalidStateError: Cannot suspend a closed AudioContext.`
- `InvalidStateError: Cannot resume a closed AudioContext.`

### Cloudflare package verification

The generated deploy package was validated with:

```powershell
node tooling/build-cloudflare-package.mjs
node tooling/verify-cloudflare-package.mjs
```

Result:

```text
files: 26 bytes: 2940994
routes checked: 63 relative refs checked: 20
redirects: 39 header blocks: 10
PASS: package structure, rewrites, headers, and relative references are valid locally
```

This is a local model of Cloudflare Pages rewrite/header behavior; it is not a substitute for post-deploy live checks.

Live post-deploy checks were subsequently run in a controlled Chromium session against both the preview and production hosts. The production app is at https://hydrogengames.pages.dev/ with deployment ID `5e0f55fa-0c27-43e3-9cf6-7dbffc8c8cf0`; the final preview is at https://preview.hydrogengames.pages.dev with deployment ID `4a2e5a6d-30c7-4d7c-bd40-455d511a57f7`. Root HTML served `2020247` bytes and the hub rewritten-script paths returned JavaScript with the expected cache headers. Details are in [CLOUDFLARE-DEPLOYMENT.md](./CLOUDFLARE-DEPLOYMENT.md).

## A2A validation

Three isolated chains were used on universal port `3001` and deleted after collection:

| Chain ID | Purpose | Outcome |
| --- | --- | --- |
| `chain-d5128726` | `oxygen-layout-audit` | Big Pickle A completed read-only layout audit; Big Pickle B stalled on a bash command and was canceled |
| `chain-6b2524fe` | `rpm-openrouter-free` | Four probes hit rate-limit retries up to `7/20` with 0–5 s backoff; final artifacts had no usable text |
| `chain-71dce904` | `rpm-nvidia-super-vl` | Four probes completed quickly with no observed rate-limit signal; artifacts were `OK 1`, `OK 4`, `OK 4`, `OK 4` |

Related task IDs:

- Big Pickle A layout audit: `e5f4c2c7-29c6-4ffe-be75-05dcf5fb9188`
- Big Pickle B stalled task: `211e38f4-f746-47cf-8977-bc71194ab5e3` — canceled

OpenRouter Free was left unchanged. The NVIDIA Super VL result confirms responsiveness under burst but not distinct answers, because three probes returned `OK 4`.

Saved RPM evidence:

- `C:\Users\Tommy\AppData\Local\Temp\opencode\a2a-rpm-summary.md`
- Local Obsidian section appended to `C:\CATTUH\A2A Chain - Usage Guide.md`
- Notion heading block `426995e6-173a-818b-ba19-e485a248768d` appended to page `425995e6-173a-816b-bd9a-d7451645687b`

All A2A chains were deleted after results were collected. Worker preservation requirements:

| Worker | Port |
| --- | --- |
| Big Pickle A | `3002` |
| Big Pickle B | `3003` |
| OpenRouter Free | `3006` |
| NVIDIA Super VL | `3007` |

`syncBudgetMs` is `0` and `A2A_MCP_SYNC_BUDGET_MS` is `"0"`. The NVIDIA key path is `C:\Users\Tommy\a2a-wrapper\runtime\nvidia.key`; the key itself must never be printed.

## Download and hash verification

PowerShell:

```powershell
$url = "https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.0/v2-arcade-app.zip?v=5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d"
$out = "C:\Users\Tommy\AppData\Local\Temp\opencode\v2-arcade-app-verify.zip"
Invoke-WebRequest -Uri $url -OutFile $out -UseBasicParsing
(Get-FileHash -LiteralPath $out -Algorithm SHA256).Hash.ToLowerInvariant()
```

Expected:

```text
5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d
```

Then verify the internal HTML:

```powershell
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead($out)
$entry = $zip.GetEntry("v2-arcade.html")
$stream = $entry.Open()
$memory = [System.IO.MemoryStream]::new()
$stream.CopyTo($memory)
$hash = [System.Security.Cryptography.SHA256]::Create().ComputeHash($memory.ToArray())
[System.BitConverter]::ToString($hash).Replace("-", "").ToLowerInvariant()
$zip.Dispose()
```

Expected:

```text
094f4015527ec7b83d28fcef4c9502fe9c1c704dcd7ace747048d6af0e33b614
```

## Release packaging rules

- Include the app, hub pages, manifest, home bridge page, docs, and source parts.
- Exclude the 7.8 GB `.games/` corpus.
- Publish the checksum as a separate asset.
- Use versioned download URLs when correcting an already-published asset name.
- Keep internal docs pointing to the release page to avoid GitHub asset cache traps.

## External documentation updated

- GitHub repository `README.md` and `RELEASE_NOTES.md`
- Local Obsidian guide `C:\CATTUH\A2A Chain - Usage Guide.md`
- Notion page `425995e6-173a-816b-bd9a-d7451645687b` with appended RPM section

Notion constraints respected: markdown tables are rejected, code fences must use `plain text` rather than `text`, and long content was sent as heading/paragraph blocks rather than unsupported table blocks.
