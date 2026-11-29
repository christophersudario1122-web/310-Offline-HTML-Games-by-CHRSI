# File manifest and integrity snapshot

This manifest records the verified artifact identities and SHA-256 hashes for the v2.1.2 working tree and Cloudflare deploy package. Paths are relative to `D:\PROJECT DONT DELETE\V2 ARCADE` unless explicitly marked as temporary staging/evidence.

Snapshot date: 2026-11-29.

Rules:

- `v2-arcade.html` is generated; never edit it directly.
- `tooling/feature-suite.mjs` is the canonical acceptance suite; never edit it to make a test pass.
- The ~6 GB `.games/` corpus is local-only and is excluded from release and deploy manifests.
- `FILE-MANIFEST.md` cannot contain its own hash, so it is omitted from the tables below.
- Staging files under `C:\Users\Tommy\AppData\Local\Temp\opencode\v2.1.2-staging\` are documentation/release sources only. The staging `v2-arcade.html` must never be used as a deploy source; build from the generated root file.

## Authoritative release artifacts

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| Release ZIP (`v2-arcade-app.zip`) | `1489181` | `67eeee164e2566a83efa19c2869ee2e33b44594d7d426fff337f26385d64fd93` |
| Internal `v2-arcade.html` in release ZIP | `2029991` | `6155ef54c5d22f9e6e0a24b9da9469f05066b3910d015a771433ed83c0985976` |
| Local generated `v2-arcade.html` | `2029991` | `6155ef54c5d22f9e6e0a24b9da9469f05066b3910d015a771433ed83c0985976` |
| Cloudflare `index.html` | `2029991` | `6155ef54c5d22f9e6e0a24b9da9469f05066b3910d015a771433ed83c0985976` |
| Release ZIP entries | 59 | n/a |

Versioned links:

```text
https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.2/v2-arcade-app.zip?v=67eeee164e2566a83efa19c2869ee2e33b44594d7d426fff337f26385d64fd93
https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.2/v2-arcade-app.zip.sha256?v=67eeee164e2566a83efa19c2869ee2e33b44594d7d426fff337f26385d64fd93
```

Superseded release ZIP hashes, retained only for traceability:

```text
64dbf5d88b7a5ac84e5a37709a071a9c5b4ef27d52de4495c60b79a75ebaaec8
```

## Root files

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `.manifest.json` | 825 | `a784cc9e5050c70267b8411730226d73fb22c6b646611c951c163d8afbc6a647` |
| `PRESSHERETOSTART.html` | 391 | `7036b837ef313b245bc9f1dabc40cb1be1dffd4a15b44bc877d1af69db57419b` |
| `README.md` | 13031 | `2c442863b3b2f99e9c8068ab07b5297ea1fd6acac0514bd1d9476c65026d06dd` |
| `nebula-os.html` | 439063 | `156af31d5d1dbc641bf449fbec929d2e9ec317e6d7fd661c50f6bcbf997d97fa` |
| `v2-arcade.html` | 2029991 | `6155ef54c5d22f9e6e0a24b9da9469f05066b3910d015a771433ed83c0985976` |

## `docs/`

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `CLOUDFLARE-DEPLOYMENT.md` | 15945 | `30a5a8ff113f56d8fd8c3a5581dcc8d4bbd6de6613af07129d7d8646eef81396` |
| `CLOUDFLARE-MCP-DISCOVERY.md` | 4282 | `9cf09e96eb687578c5516895a359a6cf9116e9894fd3e75a5865f64839a41c3e` |
| `CONFIGURATION-REFERENCE.md` | 6727 | `7b44c9d5d6ae346b9b4a435e60ce35d630d566a46641424db1a000fa6bc2c619` |
| `FEATURES-2000.json` | 632421 | `3d63939080f89207c985c67629b0f515df6cc2add966beaf0f106ff1a89d02ae` |
| `FEATURES-2000.md` | 326871 | `4edc47ee650582aa83bda8c983788a2478d7915ced3ddc9e9daf4dfa8bb31a99` |
| `FILE-MANIFEST.md` | 14426 | `7698f450c5aa1d61989b97d2574f7c652b93b5f00556dec3b6f3d5a79505a6cd` |
| `README.md` | 2644 | `ca5b876168ba1a30f16dc20b63d29311cf32cce42c755881ad558aa75ec14be7` |
| `RELEASE-AND-VERIFICATION.md` | 11903 | `b2c008d5a37d46f59dcfd8ad3b6ccbe38831f7989ec5674382e1dd3c40d0b373` |
| `TROUBLESHOOTING.md` | 7896 | `a452ce8ec0bb17c53df10b2edf8ba3f3462060900b0d972f241eaa84479ec367` |
| `V2-ARCADE-TECHNICAL-REFERENCE.md` | 11992 | `ad3c8433a1dca170a94fb8020761a3ab3d8f10e3638fc6a4e615fc181321b778` |

## `build/`

25 ordered source parts plus the pack audit. `17-init.js` is last in assembly order even though its filename sorts earlier.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `01-head.css` | 9574 | `dfc4b475a0f4acd10b666d026e074052eeecefa66c61a61c9aecb9b2b68b584c` |
| `02-windows.css` | 9539 | `217df1731521e6e744e1376375fd82e4dda4037f0fcc66c8cf7fa74061d1473c` |
| `03-apps.css` | 106383 | `4ea6c18df6c5355ff2f4639ce01ac40aaca3d1dca97a0983ed64807fc9035d3b` |
| `04-core.js` | 36613 | `0694ec0b639c0bcc9124921f8f1b966e4090523b44782b07696c3c49d1882a04` |
| `05-wm.js` | 18042 | `ce7740ebcbfde07be7da27a288c16c1f8226f31b8ff7ccb7a69f01ab366b34ad` |
| `06-chrome.js` | 28513 | `6ec3768a68a839b95a1dea71ef70bb1cde077f0e18ad1ebdb1a9bdbdd1f2169a` |
| `07-games.js` | 165113 | `7ca858a8e266be5386e02547ea4d7afd685ae815d53dbfd0b6608e0322851bd7` |
| `08-apps1.js` | 111812 | `395c7278c2c27ed2fbaec7e573d95c8d48c59b06cf3b5bc98bc219d41df5118c` |
| `09-apps2.js` | 156640 | `f95c7c5f7fa67f05a9f89d5437353f95d91845d76e05db6cd95c9390ea26313b` |
| `10-apps3.js` | 153772 | `e3b2abc9b3c7b3cca27ff1d7ec040edd2789aad3f6ea03b8b41e4a805570d20a` |
| `11-engine.js` | 64559 | `b7018104613028157a33c79fa4b6eeb9700fa91d989aae0d5f4bf66ca6a0e732` |
| `12-games1.js` | 16243 | `cbe7aafcdc4e939eeacaf1a9cf26f241971d33a97efee05286d6d67fb5d326a8` |
| `13-games2.js` | 20423 | `813d526dd966fc337967cc19b657809f51873e3a7b25b4beea9f7b72cb4e3126` |
| `14-games3.js` | 24511 | `ee1fc42273b03d5a28fda1b9c77a4d5a69cf83ff1adfd18fc5d10cf655d6ffee` |
| `15-games4.js` | 19911 | `31e182a793da6727a30ee7d22f34beffba61bd2227a2d85ccd905f0307c07f5a` |
| `16-games5.js` | 11092 | `ec48e57bab505dea3da6fcbf2b5f16b116c31c9cb00110baad118afbaf6c70cf` |
| `17-init.js` | 20707 | `0f8509eb7627d05d4dc057d668eb40170584e2793c843fa0c46bbff287358ac5` |
| `18-extras.js` | 666516 | `de977dfe3623d82fd2fce32cba7707288580ed5503235fbc34e5994f35e3ecdd` |
| `19-features.js` | 231477 | `397eae72544c81aae1393d8ca305d0fee46e8f301867555c1e96fc53a634d169` |
| `20-keys.js` | 66709 | `2b843e426172af042ad72c9724686b16ae3e1fc136a31a5d177b45bd99a47fe2` |
| `21-a11y.js` | 10567 | `2ccc28f6c78f9c74affaace0eae02398fd617dcbcc48b0686fa5bb0e13c20eb2` |
| `22-a11y2.js` | 9952 | `ad075e0aff926c5f0c94e8272006b2e940bcffec7e7b5b9bcebedb834c95fd4e` |
| `23-a11y3.js` | 5514 | `87c404e0220eedd0ec72fb294bbd931ca524b77bdd0e533ad04b8d90f81da69c` |
| `24-notepad.js` | 47082 | `571bec2b2e1b942081dfb3a9f699dec53d2604e556c3010b83e5560a45724355` |
| `25-term.js` | 18675 | `bcc57ee07f5b8cacc773e33c8ee58c1056d1431b74579e5ac4ecb399af5a3565` |
| `pack-audit.json` | 18800 | `a6eaa8e86eb60110b395132533bc2b0862cb7c401fc23c477d005dc0700b3c70` |

## `tooling/`

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `build-cloudflare-package.mjs` | 6485 | `cc0fe6a7528ed754bdc75903512f451cc172ccde5daafa8f42a000f4f31126dc` |
| `dbg-f0517.mjs` | 1339 | `b032cd5fb0e70fadec5d5b57deb847634e4c9d06e9c4359e1f83d3c2457cebea` |
| `feature-suite.mjs` | 360419 | `2e323308d25073e0bc18ac73f7a1d1b2df229934ae50bf33938e2a71abb44586` |
| `verify-cloudflare-package.mjs` | 9444 | `1e62b36add49900455bb6c51062bb1c191eba7a46df4335f5900551a3ca42dec` |

## `.hub/` source files

19 files. The Cloudflare package mirrors these into `hub/` under sanitized names.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `.arcade-features.js` | 425318 | `c4ab792d3108b44f1a4c68ab1b4e28406d9c31475527c7e9e60cfcc25577ac10` |
| `.boot-launch.html` | 2120 | `19a2f394f07607981a28d070002e1ab4964e620007ba96d8815b104ac178cada` |
| `.boot-transition.js` | 73195 | `cde9bf7b098b60d9a5cda524b4f2444bffe9e0f08edf28188064d58994f03169` |
| `.calculator.html` | 22144 | `5e3aa6e3cd9c464a7ef854b6d9dae9867c6cf68b9d56d2e177b75b24b56bdb4c` |
| `.keybinds.html` | 39915 | `de55c06708bdc3b8469494166ce6beeba3cce32e6f07573cbc728477060d1046` |
| `.konami.html` | 26389 | `72e1e4b7be7b2429e149e213cdf7f17c28d66e5c8fadc2c4fc3bfc9f4f1eee8a` |
| `.library.html` | 87638 | `5d930676eab76ad1264f6ad6dbf0d2430a48dd656768cecfcd048c5c2b692369` |
| `.login.html` | 11426 | `66ef137c96d491e6b8be10b84f49c855389d315041ee8f2b092af3e965632550` |
| `.motion-showreel.html` | 15366 | `39122a13e8783231e8a9e976f7a8b37ce16feb8ac0b5c482153ccc69dec9eb1c` |
| `.motion.js` | 10035 | `34cc819917f6679f07052ad4ede88ddef5bc610eb06b0306207405d29c86799b` |
| `.notes.html` | 18864 | `eadab1f581fcef188ae2af0205c264115d017d94ad0a61ae114b81e707ad3fe1` |
| `.secrets.html` | 15905 | `28781239e12340bfcb65d5049eef36eb621a058db8f1e6a6c0526ab6b3eb459b` |
| `.settings.html` | 56329 | `6b5f00c009b920af090aba0a0e1515bd38c9c6b4d8cdbec898f7f4f2fb8e5f54` |
| `.shared-features.js` | 7776 | `f5c7679a8626fa931d64487778bd016c0a4a55a6e36f5ee96c4ec393bd656442` |
| `.shortcuts.html` | 12429 | `abf32344462c86dccbb653f3dc65cd008b43b882433abe2af444bd5be2946b8d` |
| `.snake.html` | 12088 | `c287685e394ae35f3ba95d5eb943e10d3bf5fc65fc4ac1703ae92d424f9a2970` |
| `.soundboard.html` | 19895 | `b15576559bd899c75cc51a57e81bebacfa70d181f608589b6cdcbbcd1c2b14ba` |
| `.stats.html` | 23430 | `bf7321691b0d5d33c31998778655df2ffc1c06d78777e75707670dca486008b8` |
| `services-hub.html` | 36180 | `fedbe7554dd29d5deaff835ae9932291138a1420870a4efae34e85685b0f899c` |

## `cloudflare-dist/`

Generated by `tooling/build-cloudflare-package.mjs`. 26 files, 2,951,321 bytes total. Do not edit generated files by hand; regenerate from source.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `PRESSHERETOSTART.html` | 391 | `7036b837ef313b245bc9f1dabc40cb1be1dffd4a15b44bc877d1af69db57419b` |
| `_headers` | 1059 | `d78a8fd1bafedf06ab22580c14578592d896e059218aef757808e25928fe69a9` |
| `_redirects` | 2064 | `f825d8e9b9b2333d6f5e670df7a607e654cc1d2a92aa277a3f34d1a09614893b` |
| `deploy-info.json` | 526 | `4f4a87195e9222a380a317cf439e39ddefef7724bf78933140a9812af197e332` |
| `hub/arcade-features.js` | 425318 | `c4ab792d3108b44f1a4c68ab1b4e28406d9c31475527c7e9e60cfcc25577ac10` |
| `hub/boot-launch.html` | 2120 | `19a2f394f07607981a28d070002e1ab4964e620007ba96d8815b104ac178cada` |
| `hub/boot-transition.js` | 73195 | `cde9bf7b098b60d9a5cda524b4f2444bffe9e0f08edf28188064d58994f03169` |
| `hub/calculator.html` | 22144 | `5e3aa6e3cd9c464a7ef854b6d9dae9867c6cf68b9d56d2e177b75b24b56bdb4c` |
| `hub/keybinds.html` | 39915 | `de55c06708bdc3b8469494166ce6beeba3cce32e6f07573cbc728477060d1046` |
| `hub/konami.html` | 26389 | `72e1e4b7be7b2429e149e213cdf7f17c28d66e5c8fadc2c4fc3bfc9f4f1eee8a` |
| `hub/library.html` | 87638 | `5d930676eab76ad1264f6ad6dbf0d2430a48dd656768cecfcd048c5c2b692369` |
| `hub/login.html` | 11426 | `66ef137c96d491e6b8be10b84f49c855389d315041ee8f2b092af3e965632550` |
| `hub/motion-showreel.html` | 15366 | `39122a13e8783231e8a9e976f7a8b37ce16feb8ac0b5c482153ccc69dec9eb1c` |
| `hub/motion.js` | 10035 | `34cc819917f6679f07052ad4ede88ddef5bc610eb06b0306207405d29c86799b` |
| `hub/notes.html` | 18864 | `eadab1f581fcef188ae2af0205c264115d017d94ad0a61ae114b81e707ad3fe1` |
| `hub/secrets.html` | 15905 | `28781239e12340bfcb65d5049eef36eb621a058db8f1e6a6c0526ab6b3eb459b` |
| `hub/services-hub.html` | 36180 | `fedbe7554dd29d5deaff835ae9932291138a1420870a4efae34e85685b0f899c` |
| `hub/settings.html` | 56329 | `6b5f00c009b920af090aba0a0e1515bd38c9c6b4d8cdbec898f7f4f2fb8e5f54` |
| `hub/shared-features.js` | 7776 | `f5c7679a8626fa931d64487778bd016c0a4a55a6e36f5ee96c4ec393bd656442` |
| `hub/shortcuts.html` | 12429 | `abf32344462c86dccbb653f3dc65cd008b43b882433abe2af444bd5be2946b8d` |
| `hub/snake.html` | 12088 | `c287685e394ae35f3ba95d5eb943e10d3bf5fc65fc4ac1703ae92d424f9a2970` |
| `hub/soundboard.html` | 19895 | `b15576559bd899c75cc51a57e81bebacfa70d181f608589b6cdcbbcd1c2b14ba` |
| `hub/stats.html` | 23430 | `bf7321691b0d5d33c31998778655df2ffc1c06d78777e75707670dca486008b8` |
| `index.html` | 2029991 | `6155ef54c5d22f9e6e0a24b9da9469f05066b3910d015a771433ed83c0985976` |
| `manifest.json` | 825 | `a784cc9e5050c70267b8411730226d73fb22c6b646611c951c163d8afbc6a647` |
| `robots.txt` | 23 | `16ceb5ee3e0dc13aa9adf31a3ebbe45a1d965b8c2b9f72eaf84e5911e140ed95` |

## Temporary staging documentation

These files live under `C:\Users\Tommy\AppData\Local\Temp\opencode\v2.1.2-staging\`. They are release/documentation sources retained for traceability; they are not deploy inputs.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `.manifest.json` | 825 | `a784cc9e5050c70267b8411730226d73fb22c6b646611c951c163d8afbc6a647` |
| `PRESSHERETOSTART.html` | 391 | `7036b837ef313b245bc9f1dabc40cb1be1dffd4a15b44bc877d1af69db57419b` |
| `README-v2.1.2.md` | 3691 | `1856999c3b4078d409088971a790a8ac11eca365a48d5348b89f2ca50720ce16` |
| `README.md` | 3691 | `1856999c3b4078d409088971a790a8ac11eca365a48d5348b89f2ca50720ce16` |
| `RELEASE_NOTES-v2.1.2-github.md` | 3513 | `ed3cb5c904dd46ca8398eb78d6b594b5ebac4bd4d7696156c1628871ad627648` |
| `RELEASE_NOTES-v2.1.2.md` | 3513 | `ed3cb5c904dd46ca8398eb78d6b594b5ebac4bd4d7696156c1628871ad627648` |
| `RELEASE_NOTES.md` | 3513 | `ed3cb5c904dd46ca8398eb78d6b594b5ebac4bd4d7696156c1628871ad627648` |
| `v2-arcade.html` | 2029991 | `6155ef54c5d22f9e6e0a24b9da9469f05066b3910d015a771433ed83c0985976` |

## Verification evidence

| Evidence | Location |
| --- | --- |
| Final canonical suite (v2.1.2, 420/420) | `C:\Users\Tommy\AppData\Local\Temp\opencode\suite-target-final4.log` |
| Focused isolated recheck | `C:\Users\Tommy\AppData\Local\Temp\opencode\suite-fail-isolated2.log` |
| Online 1601–1700 / 1701–1800 / 1801–1900 / 1901–2000 | `C:\Users\Tommy\AppData\Local\Temp\opencode\feature-suite-*-2000.mjs` focused runs |
| Catalog smoke | `C:\Users\Tommy\AppData\Local\Temp\opencode\catalog-target-final4.txt` |
| Layout smoke | `C:\Users\Tommy\AppData\Local\Temp\opencode\layout-target-final4.txt` |
| Oxygen smoke | `C:\Users\Tommy\AppData\Local\Temp\opencode\oxygen-target-final4.txt` |
| Target geometry audit | `C:\Users\Tommy\AppData\Local\Temp\opencode\target-ui-audit.mjs` |
| Release audit | `C:\Users\Tommy\AppData\Local\Temp\opencode\release-target-final4.txt` |
| Pack-online smoke | `C:\Users\Tommy\AppData\Local\Temp\opencode\pack-online-target-final4.txt` |
| Cloudflare package build/verify | `C:\Users\Tommy\AppData\Local\Temp\opencode\cf-build-target-final4.txt`, `cf-verify-target-final4.txt` |
| Live preview verification (13/13) | `C:\Users\Tommy\AppData\Local\Temp\opencode\live-verify-preview-v2-1-2.log` |
| Live production verification (13/13) | `C:\Users\Tommy\AppData\Local\Temp\opencode\live-verify-production-v2-1-2.log` |
| Cloudflare preview deployment ID | `ca238975-679c-4c5c-a313-1aa72aef737c` |
| Cloudflare production deployment ID | `ccb0fc84-f1f6-4c32-b3e0-f8076587adf3` |

No Cloudflare credentials, account IDs, API tokens, or NVIDIA key values are recorded here or in any deploy file.
