# Release and verification record

## Current release

| Item | Value |
| --- | --- |
| Tag | `v2.1.2` |
| Release ID | `462114844` |
| Target commit | `8f36e83f5979f1ee153bf1943f723e8cb9460f14` |
| State | Published, not draft, not prerelease |
| Release page | https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/tag/v2.1.2 |
| Versioned ZIP | https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.2/v2-arcade-app.zip?v=7fd8fa7473db97a333246a5e110e89252d7c281d504fa36d428f2ac47b117287 |
| Versioned checksum | https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.2/v2-arcade-app.zip.sha256?v=7fd8fa7473db97a333246a5e110e89252d7c281d504fa36d428f2ac47b117287 |
| Generated HTML bytes | `2029991` |
| Generated HTML SHA-256 | `6155ef54c5d22f9e6e0a24b9da9469f05066b3910d015a771433ed83c0985976` |

`v2.0.0`, `v2.1.0`, and `v2.1.1` and their downloads were left unchanged. v2.1.2 is an additive published release, not a replacement of an earlier tag.

## Authoritative artifact identity

| Item | Verified value |
| --- | --- |
| Local generated HTML bytes | `2029991` |
| Local generated HTML SHA-256 | `6155ef54c5d22f9e6e0a24b9da9469f05066b3910d015a771433ed83c0985976` |
| Cloudflare `index.html` SHA-256 | same as local generated HTML |
| Release ZIP bytes | `1489181` |
| Release ZIP SHA-256 | `7fd8fa7473db97a333246a5e110e89252d7c281d504fa36d428f2ac47b117287` |
| Internal HTML SHA-256 | `6155ef54c5d22f9e6e0a24b9da9469f05066b3910d015a771433ed83c0985976` |

The release ZIP excludes `.games/`; the internal generated HTML is byte-for-byte identical to the local assembled app and to the Cloudflare `index.html`.

Superseded ZIP hashes from earlier releases, retained for traceability only:

```text
108b714fe1378a24ed65676307a39e7d7febd7c9f3945b1ee534dd3bc25cbd6b
2694408aea842f911b047780105a195db03404f633ed414404eb60975c311727
c4b7899050229f3254b713bee076fa9bf922c9c2c417316dc84b320f1165744f
64dbf5d88b7a5ac84e5a37709a071a9c5b4ef27d52de4495c60b79a75ebaaec8
```

GitHub cached earlier uploads under the same asset name in the v2.1.1 cycle. This release uses versioned `?v=<final SHA-256>` links and a separate checksum asset. The internal release notes intentionally link to the release page rather than a direct asset name to avoid stale cached downloads.

## Historical v2.1.1 release

The earlier `v2.1.1` release remains published and unchanged. Its values were: HTML `2021641` bytes / SHA-256 `366cf49a84738f470a8401678c4a0fe92d1567783fa3a75fde6f2d43fccec65a`; ZIP `1471913` bytes / SHA-256 `64dbf5d88b7a5ac84e5a37709a071a9c5b4ef27d52de4495c60b79a75ebaaec8`; release ID `461809850`; target commit `708de3908450eeadc5b27df3c29c95701902c56a`; production deployment `aeef0fd9-68bf-4a07-b4d9-0c6b2c5e4580`.

- Release page: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/tag/v2.1.1
- Versioned ZIP: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.1/v2-arcade-app.zip?v=64dbf5d88b7a5ac84e5a37709a071a9c5b4ef27d52de4495c60b79a75ebaaec8
- Versioned checksum: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.1/v2-arcade-app.zip.sha256?v=64dbf5d88b7a5ac84e5a37709a071a9c5b4ef27d52de4495c60b79a75ebaaec8

## Historical v2.1.0 release

The earlier `v2.1.0` release remains published and unchanged. Its values were: HTML `2020247` bytes / SHA-256 `094f4015527ec7b83d28fcef4c9502fe9c1c704dcd7ace747048d6af0e33b614`; ZIP `1469561` bytes / SHA-256 `5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d`; release ID `461636162`; target commit `ac8ea33ab6e61a9a647d282c5af259d8a3cb995e`; production deployment `5e0f55fa-0c27-43e3-9cf6-7dbffc8c8cf0`.

- Release page: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/tag/v2.1.0
- Versioned ZIP: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.0/v2-arcade-app.zip?v=5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d
- Versioned checksum: https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.0/v2-arcade-app.zip.sha256?v=5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d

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

`tooling/feature-suite.mjs` is the canonical acceptance suite and was not changed for this release.

## Verification results

After the v2.1.2 build edits, these suites were run against the assembled file:

| Suite | Command | Result |
| --- | --- | --- |
| Canonical V2 features | `node tooling/feature-suite.mjs` | `420 passed, 0 failed of 420 feature checks` |
| Online 1601–1700 / 1701–1800 / 1801–1900 / 1901–2000 | focused online suites | `100 passed, 0 failed of 100 feature checks` for each range |
| Catalog smoke | `node C:/Users/Tommy/AppData/Local/Temp/opencode/catalog-smoke.mjs` | `13 passed, 0 failed of 13 catalog checks` |
| Layout smoke | `node C:/Users/Tommy/AppData/Local/Temp/opencode/layout-smoke.mjs` | `7 passed, 0 failed of 7 layout checks` |
| Oxygen/home-shell smoke | `node C:/Users/Tommy/AppData/Local/Temp/opencode/oxygen-smoke.mjs` | `21 passed, 0 failed of 21 Oxygen checks` |
| Target-style geometry audit | `node C:/Users/Tommy/AppData/Local/Temp/opencode/target-ui-audit.mjs` | `PASS target-style geometry` |
| Release/runtime audit | `node C:/Users/Tommy/AppData/Local/Temp/opencode/release-audit.mjs` | `9 passed, 0 failed of 9 release checks` |
| Pack-online smoke | `node C:/Users/Tommy/AppData/Local/Temp/opencode/pack-online-smoke.mjs` | `8 passed, 0 failed of 8 pack online checks` |
| Cloudflare package verify | `node tooling/verify-cloudflare-package.mjs` | `PASS` |
| Live deployment verification | `node C:/Users/Tommy/AppData/Local/Temp/opencode/live-verify-v2-1-1.mjs` | `13 passed, 0 failed of 13 live checks` on preview and production |

The only tolerated console exceptions are the closed-AudioContext teardown messages `InvalidStateError: Cannot suspend a closed AudioContext.` and `InvalidStateError: Cannot resume a closed AudioContext.`

Two timing-sensitive checks (`F0469`, `F684`) initially failed while the home shell used large filtered/blurred animations. The fix was made only in `build/03-apps.css` by switching to compositor-only transforms; no suite file was edited. Isolated and full canonical reruns then passed.

### Cloudflare package verification

The generated deploy package was validated with:

```powershell
node tooling/build-cloudflare-package.mjs
node tooling/verify-cloudflare-package.mjs
```

Result:

```text
files: 26 bytes: 2951321
routes checked: 63 relative refs checked: 20
redirects: 40 header blocks: 10
PASS: package structure, rewrites, headers, and relative references are valid locally
```

Live verification confirmed the root SHA-256 and byte count, the `/v2-arcade.html` rewrite, hub HTML/JS/manifest responses, an R2 `.htm` game, an R2 `.html` game, and a real R2 404 for a missing game. Production is at https://hydrogengames.pages.dev with deployment ID `ccb0fc84-f1f6-4c32-b3e0-f8076587adf3`; the verified preview is https://ca238975.hydrogengames.pages.dev with ID `ca238975-679c-4c5c-a313-1aa72aef737c`.

### R2 corpus verification

The public R2 mirror was previously enumerated against the upload plan:

```text
expected=14299 remote=14299 missing=0
```

The release ZIP excludes `.games/`. The public R2 origin is `https://pub-05fcee88710d4af1923cf47fb87287ed.r2.dev`; no credentials or account IDs are stored in this repository or deploy package.

## A2A validation

No A2A worker, port, or key configuration was changed for v2.1.2. The worker preservation requirements remain:

| Worker | Port |
| --- | --- |
| Big Pickle A | `3002` |
| Big Pickle B | `3003` |
| OpenRouter Free | `3006` |
| NVIDIA Super VL | `3007` |

OpenRouter Free was not replaced. The NVIDIA key path is `C:\Users\Tommy\a2a-wrapper\runtime\nvidia.key`; the key itself is never printed or stored in repository/deploy files. `syncBudgetMs` is `0` and `A2A_MCP_SYNC_BUDGET_MS` is `"0"`.

Historical v2.1.1 A2A evidence remains valid for the earlier release: chains `chain-d5128726` (layout audit), `chain-6b2524fe` (OpenRouter Free RPM), and `chain-71dce904` (NVIDIA Super VL RPM) were deleted after collection. Saved summary: `C:\Users\Tommy\AppData\Local\Temp\opencode\a2a-rpm-summary.md`.

## Download and hash verification

PowerShell:

```powershell
$url = "https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.2/v2-arcade-app.zip?v=7fd8fa7473db97a333246a5e110e89252d7c281d504fa36d428f2ac47b117287"
$out = "C:\Users\Tommy\AppData\Local\Temp\opencode\v2-arcade-app-v2.1.2-verify.zip"
Invoke-WebRequest -Uri $url -OutFile $out -UseBasicParsing
(Get-FileHash -LiteralPath $out -Algorithm SHA256).Hash.ToLowerInvariant()
```

Expected:

```text
7fd8fa7473db97a333246a5e110e89252d7c281d504fa36d428f2ac47b117287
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
6155ef54c5d22f9e6e0a24b9da9469f05066b3910d015a771433ed83c0985976
```

## Release packaging rules

- Include the app, hub pages, manifest, home bridge page, docs, and source parts.
- Exclude the ~6 GB `.games/` corpus.
- Publish the checksum as a separate asset.
- Use versioned download URLs when correcting an already-published asset name.
- Keep internal docs pointing to the release page to avoid GitHub asset cache traps.

## Evidence locations

- Canonical suite: `C:\Users\Tommy\AppData\Local\Temp\opencode\suite-target-final4.log`
- Focused isolated recheck: `C:\Users\Tommy\AppData\Local\Temp\opencode\suite-fail-isolated2.log`
- Catalog smoke: `C:\Users\Tommy\AppData\Local\Temp\opencode\catalog-target-final4.txt`
- Layout smoke: `C:\Users\Tommy\AppData\Local\Temp\opencode\layout-target-final4.txt`
- Oxygen smoke: `C:\Users\Tommy\AppData\Local\Temp\opencode\oxygen-target-final4.txt`
- Release audit: `C:\Users\Tommy\AppData\Local\Temp\opencode\release-target-final4.txt`
- Pack-online smoke: `C:\Users\Tommy\AppData\Local\Temp\opencode\pack-online-target-final4.txt`
- Cloudflare package build/verify: `C:\Users\Tommy\AppData\Local\Temp\opencode\cf-build-target-final4.txt`, `cf-verify-target-final4.txt`
- Live preview verification: `C:\Users\Tommy\AppData\Local\Temp\opencode\live-verify-preview-v2-1-2.log`
- Live production verification: `C:\Users\Tommy\AppData\Local\Temp\opencode\live-verify-production-v2-1-2.log`

No Cloudflare credentials, account IDs, API tokens, or NVIDIA key values are recorded here or in any deploy file.
