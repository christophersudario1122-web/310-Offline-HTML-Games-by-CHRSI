# File manifest and integrity snapshot

This manifest records the verified artifact identities and SHA-256 hashes for the v2.1.0 working tree and Cloudflare deploy package. Paths are relative to `D:\PROJECT DONT DELETE\V2 ARCADE` unless explicitly marked as temporary staging/evidence.

Snapshot date: 2026-11-28.

Rules:

- `v2-arcade.html` is generated; never edit it directly.
- `tooling/feature-suite.mjs` is the canonical acceptance suite; never edit it to make a test pass.
- The 7.8 GB `.games/` corpus is local-only and is excluded from release and deploy manifests.
- `FILE-MANIFEST.md` cannot contain its own hash, so it is omitted from the tables below.
- Staging files under `C:\Users\Tommy\AppData\Local\Temp\opencode\v2-release-staging\` are documentation sources only. The stale `v2-arcade.html` in that folder must never be used as a deploy source.

## Authoritative release artifacts

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| Release ZIP (`v2-arcade-app.zip`) | `1469561` | `5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d` |
| Internal `v2-arcade.html` in release ZIP | `2020247` | `094f4015527ec7b83d28fcef4c9502fe9c1c704dcd7ace747048d6af0e33b614` |
| Local generated `v2-arcade.html` | `2020247` | `094f4015527ec7b83d28fcef4c9502fe9c1c704dcd7ace747048d6af0e33b614` |
| Cloudflare `index.html` | `2020247` | `094f4015527ec7b83d28fcef4c9502fe9c1c704dcd7ace747048d6af0e33b614` |
| Release ZIP entries | `54` | n/a |

Versioned links:

```text
https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.0/v2-arcade-app.zip?v=5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d
https://github.com/christophersudario1122-web/310-Offline-HTML-Games-by-CHRSI/releases/download/v2.1.0/v2-arcade-app.zip.sha256?v=5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d
```

Superseded ZIP hashes, retained only for traceability:

```text
108b714fe1378a24ed65676307a39e7d7febd7c9f3945b1ee534dd3bc25cbd6b
2694408aea842f911b047780105a195db03404f633ed414404eb60975c311727
c4b7899050229f3254b713bee076fa9bf922c9c2c417316dc84b320f1165744f
```

## Root files

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `.manifest.json` | 825 | `a784cc9e5050c70267b8411730226d73fb22c6b646611c951c163d8afbc6a647` |
| `PRESSHERETOSTART.html` | 391 | `7036b837ef313b245bc9f1dabc40cb1be1dffd4a15b44bc877d1af69db57419b` |
| `README.md` | 12230 | `802788ea57143d2392a8e0a170e42702bcc06bf1370ea0769c75dd6c19106121` |
| `nebula-os.html` | 439063 | `156af31d5d1dbc641bf449fbec929d2e9ec317e6d7fd661c50f6bcbf997d97fa` |
| `v2-arcade.html` | 2020247 | `094f4015527ec7b83d28fcef4c9502fe9c1c704dcd7ace747048d6af0e33b614` |

## `build/`

25 ordered source parts plus the pack audit. `17-init.js` is last in assembly order even though its filename sorts earlier.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `01-head.css` | 9574 | `dfc4b475a0f4acd10b666d026e074052eeecefa66c61a61c9aecb9b2b68b584c` |
| `02-windows.css` | 9539 | `217df1731521e6e744e1376375fd82e4dda4037f0fcc66c8cf7fa74061d1473c` |
| `03-apps.css` | 100552 | `e0a7ad304097465d01884ae15cffca68d5a36b9315c0b01f482bffdda7f28102` |
| `04-core.js` | 36613 | `0694ec0b639c0bcc9124921f8f1b966e4090523b44782b07696c3c49d1882a04` |
| `05-wm.js` | 18042 | `ce7740ebcbfde07be7da27a288c16c1f8226f31b8ff7ccb7a69f01ab366b34ad` |
| `06-chrome.js` | 28513 | `6ec3768a68a839b95a1dea71ef70bb1cde077f0e18ad1ebdb1a9bdbdd1f2169a` |
| `07-games.js` | 165920 | `bfb0afdc8e48358f7a26b44d57d4a8f438e1d4851e168b0c784f7a82dff4286c` |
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
| `18-extras.js` | 661762 | `c9762aedbf569775ef43ee99e75e43bde4fa515bafdc9758855002eed05f1dd6` |
| `19-features.js` | 231477 | `397eae72544c81aae1393d8ca305d0fee46e8f301867555c1e96fc53a634d169` |
| `20-keys.js` | 66743 | `0fb6aa28b8144c0db0f2a6d5ba0603ecb684f354b2cd1657f4ccb01bb2751011` |
| `21-a11y.js` | 10567 | `2ccc28f6c78f9c74affaace0eae02398fd617dcbcc48b0686fa5bb0e13c20eb2` |
| `22-a11y2.js` | 9952 | `ad075e0aff926c5f0c94e8272006b2e940bcffec7e7b5b9bcebedb834c95fd4e` |
| `23-a11y3.js` | 5514 | `87c404e0220eedd0ec72fb294bbd931ca524b77bdd0e533ad04b8d90f81da69c` |
| `24-notepad.js` | 47082 | `571bec2b2e1b942081dfb3a9f699dec53d2604e556c3010b83e5560a45724355` |
| `25-term.js` | 18675 | `bcc57ee07f5b8cacc773e33c8ee58c1056d1431b74579e5ac4ecb399af5a3565` |
| `pack-audit.json` | 18800 | `a6eaa8e86eb60110b395132533bc2b0862cb7c401fc23c477d005dc0700b3c70` |

## `docs/`

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `CLOUDFLARE-DEPLOYMENT.md` | 15257 | `5a304a0d7f5f667d5723731f831269edbf0bfeffaa612e58341164f5a091edc5` |
| `CLOUDFLARE-MCP-DISCOVERY.md` | 4282 | `9cf09e96eb687578c5516895a359a6cf9116e9894fd3e75a5865f64839a41c3e` |
| `CONFIGURATION-REFERENCE.md` | 6727 | `65b32cb1cca47126fc778c5290bcfabdec73034071e7f0b03be70d04e03d8be6` |
| `FEATURES-2000.json` | 632421 | `3d63939080f89207c985c67629b0f515df6cc2add966beaf0f106ff1a89d02ae` |
| `FEATURES-2000.md` | 326871 | `4edc47ee650582aa83bda8c983788a2478d7915ced3ddc9e9daf4dfa8bb31a99` |
| `README.md` | 2644 | `ff6bc9d7984bb7f192a082da5e27f9ece68517a01b6e2cf4dfcfb63b622cc0ae` |
| `RELEASE-AND-VERIFICATION.md` | 10649 | `696fe624921fd551a150c449192efe9df06be4093f94803ab6975a47313705eb` |
| `TROUBLESHOOTING.md` | 7934 | `975f569ad29ecdb97082adec7f35cfee31c2fb1e334dc097838cede0f9c4b53d` |
| `V2-ARCADE-TECHNICAL-REFERENCE.md` | 11934 | `1cfc0501acec302a59e17647bdbaa1983132f85d62e9f77aca4122db10fc5012` |

## `tooling/`

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `build-cloudflare-package.mjs` | 6037 | `d04c262125d8e6c9f6b0672288fd66b90b54e4290eb58276b066f0a092706efb` |
| `dbg-f0517.mjs` | 1339 | `b032cd5fb0e70fadec5d5b57deb847634e4c9d06e9c4359e1f83d3c2457cebea` |
| `feature-suite.mjs` | 360419 | `2e323308d25073e0bc18ac73f7a1d1b2df229934ae50bf33938e2a71abb44586` |
| `verify-cloudflare-package.mjs` | 9444 | `03ca7951dbd9f49c9c17638e2e8f48430dad9d1302223067bfd98d991c1dbd05` |

## `.hub/` source files

19 files, 916,015 bytes total. The Cloudflare package mirrors these into `hub/` under sanitized names.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `.arcade-features.js` | 425318 | `c4ab792d3108b44f1a4c68ab1b4e28406d9c31475527c7e9e60cfcc25577ac10` |
| `.boot-launch.html` | 1693 | `bd525652115797983d8e267ccbbcec90c74f9de4ea4e7a699195207d20d3a53e` |
| `.boot-transition.js` | 73195 | `cde9bf7b098b60d9a5cda524b4f2444bffe9e0f08edf28188064d58994f03169` |
| `.calculator.html` | 22144 | `5e3aa6e3cd9c464a7ef854b6d9dae9867c6cf68b9d56d2e177b75b24b56bdb4c` |
| `.keybinds.html` | 39915 | `de55c06708bdc3b8469494166ce6beeba3cce32e6f07573cbc728477060d1046` |
| `.konami.html` | 26389 | `72e1e4b7be7b2429e149e213cdf7f17c28d66e5c8fadc2c4fc3bfc9f4f1eee8a` |
| `.library.html` | 87638 | `5d930676eab76ad1264f6ad6dbf0d2430a48dd656768cecfcd048c5c2b692369` |
| `.login.html` | 11426 | `66ef137c96d491e6b8be10b84f49c855389d315041ee8f2b092af3e965632550` |
| `.motion.js` | 10035 | `34cc819917f6679f07052ad4ede88ddef5bc610eb06b0306207405d29c86799b` |
| `.motion-showreel.html` | 15366 | `39122a13e8783231e8a9e976f7a8b37ce16feb8ac0b5c482153ccc69dec9eb1c` |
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

Generated by `tooling/build-cloudflare-package.mjs`. 26 files, 2,940,994 bytes total. Do not edit generated files by hand; regenerate from source.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `_headers` | 1059 | `d78a8fd1bafedf06ab22580c14578592d896e059218aef757808e25928fe69a9` |
| `_redirects` | 2019 | `ad0ee439a77e685699c7cb682e08b0d6e511a2caa14f046f81d93e5396c5d79a` |
| `deploy-info.json` | 415 | `8de471f3966632ed20705c523d22a00a60e62eb098607ad2928f90f35939f450` |
| `hub/arcade-features.js` | 425318 | `c4ab792d3108b44f1a4c68ab1b4e28406d9c31475527c7e9e60cfcc25577ac10` |
| `hub/boot-launch.html` | 1693 | `bd525652115797983d8e267ccbbcec90c74f9de4ea4e7a699195207d20d3a53e` |
| `hub/boot-transition.js` | 73195 | `cde9bf7b098b60d9a5cda524b4f2444bffe9e0f08edf28188064d58994f03169` |
| `hub/calculator.html` | 22144 | `5e3aa6e3cd9c464a7ef854b6d9dae9867c6cf68b9d56d2e177b75b24b56bdb4c` |
| `hub/keybinds.html` | 39915 | `de55c06708bdc3b8469494166ce6beeba3cce32e6f07573cbc728477060d1046` |
| `hub/konami.html` | 26389 | `72e1e4b7be7b2429e149e213cdf7f17c28d66e5c8fadc2c4fc3bfc9f4f1eee8a` |
| `hub/library.html` | 87638 | `5d930676eab76ad1264f6ad6dbf0d2430a48dd656768cecfcd048c5c2b692369` |
| `hub/login.html` | 11426 | `66ef137c96d491e6b8be10b84f49c855389d315041ee8f2b092af3e965632550` |
| `hub/motion.js` | 10035 | `34cc819917f6679f07052ad4ede88ddef5bc610eb06b0306207405d29c86799b` |
| `hub/motion-showreel.html` | 15366 | `39122a13e8783231e8a9e976f7a8b37ce16feb8ac0b5c482153ccc69dec9eb1c` |
| `hub/notes.html` | 18864 | `eadab1f581fcef188ae2af0205c264115d017d94ad0a61ae114b81e707ad3fe1` |
| `hub/secrets.html` | 15905 | `28781239e12340bfcb65d5049eef36eb621a058db8f1e6a6c0526ab6b3eb459b` |
| `hub/services-hub.html` | 36180 | `fedbe7554dd29d5deaff835ae9932291138a1420870a4efae34e85685b0f899c` |
| `hub/settings.html` | 56329 | `6b5f00c009b920af090aba0a0e1515bd38c9c6b4d8cdbec898f7f4f2fb8e5f54` |
| `hub/shared-features.js` | 7776 | `f5c7679a8626fa931d64487778bd016c0a4a55a6e36f5ee96c4ec393bd656442` |
| `hub/shortcuts.html` | 12429 | `abf32344462c86dccbb653f3dc65cd008b43b882433abe2af444bd5be2946b8d` |
| `hub/snake.html` | 12088 | `c287685e394ae35f3ba95d5eb943e10d3bf5fc65fc4ac1703ae92d424f9a2970` |
| `hub/soundboard.html` | 19895 | `b15576559bd899c75cc51a57e81bebacfa70d181f608589b6cdcbbcd1c2b14ba` |
| `hub/stats.html` | 23430 | `bf7321691b0d5d33c31998778655df2ffc1c06d78777e75707670dca486008b8` |
| `index.html` | 2020247 | `094f4015527ec7b83d28fcef4c9502fe9c1c704dcd7ace747048d6af0e33b614` |
| `manifest.json` | 825 | `a784cc9e5050c70267b8411730226d73fb22c6b646611c951c163d8afbc6a647` |
| `PRESSHERETOSTART.html` | 391 | `7036b837ef313b245bc9f1dabc40cb1be1dffd4a15b44bc877d1af69db57419b` |
| `robots.txt` | 23 | `16ceb5ee3e0dc13aa9adf31a3ebbe45a1d965b8c2b9f72eaf84e5911e140ed95` |

## Temporary staging documentation

These files live under `C:\Users\Tommy\AppData\Local\Temp\opencode\v2-release-staging\`. They are corrected documentation sources retained for traceability; they are not part of the published ZIP and are not deploy inputs.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `.manifest.json` | 825 | `a784cc9e5050c70267b8411730226d73fb22c6b646611c951c163d8afbc6a647` |
| `PRESSHERETOSTART.html` | 391 | `7036b837ef313b245bc9f1dabc40cb1be1dffd4a15b44bc877d1af69db57419b` |
| `README.md` | 2599 | `b0265458822b0de139ae0a9d2fb2638b86866572ea312b927e2f7dd118cfde08` |
| `README-v2.1.0.md` | 4713 | `63f6fbad1c8e9cb844d2d5d8dfd6feae2eb8c935049892749f5b5d33f382fe5f` |
| `README-zip-v2.1.0.md` | 2786 | `af477770dc014c7b59bfdbcb8ea8679c47eb32eb73c88baaa485e8b5304b47c5` |
| `RELEASE_NOTES.md` | 2769 | `9106335fb2f6b751240cf99153b7db74e98b5570cf5d35ba8708457d02a134b9` |
| `RELEASE_NOTES-combined.md` | 8854 | `8f7ba0e8082661e3f1e7162c4edb397fbe7f38627e7dc1543284a88a181cb5bf` |
| `RELEASE_NOTES-v2.1.0.md` | 5573 | `322d01e3ebb1c7069c23164061525f3ba77282bd10af41aa2764c6caf454502d` |
| `RELEASE_NOTES-zip.md` | 2557 | `734180803f1038d8ac6be7e50135f8292caa7d069d78f7b858e7e5d5382589fe` |
| `v2-arcade.html` | 2003469 | `230ea3e9a81f557b642fa673cd47148d8b645ddd360c19807092e46ded2a3c37` |

## Verification evidence

| Evidence | Location |
| --- | --- |
| Canonical final unattended rerun (419/420, `F0499` timing flake) | `C:\Users\Tommy\AppData\Local\Temp\opencode\canonical-final-verified.log` |
| Canonical prior unattended rerun (419/420, `F625` timing flake) | `C:\Users\Tommy\AppData\Local\Temp\opencode\canonical-final-clean.log` |
| Historical clean 420/420 canonical logs | `C:\Users\Tommy\AppData\Local\Temp\opencode\audit-canonical-final-f.log`, `C:\Users\Tommy\AppData\Local\Temp\opencode\canonical-focusfix-1.log` |
| Focused flake rechecks (`F0499`, `F625`, `F624,F625`) | `C:\Users\Tommy\AppData\Local\Temp\opencode\canonical-flake-rechecks.log` |
| Online 1601–1700 result | `C:\Users\Tommy\AppData\Local\Temp\opencode\smoke-1601-1700-after-oxygen.log` |
| Catalog smoke result | `C:\Users\Tommy\AppData\Local\Temp\opencode\catalog-after-oxygen.log` |
| Layout smoke result | `C:\Users\Tommy\AppData\Local\Temp\opencode\layout-after-oxygen.log` |
| Oxygen smoke result | `C:\Users\Tommy\AppData\Local\Temp\opencode\oxygen-after-oxygen.log` |
| Release/runtime final result | `C:\Users\Tommy\AppData\Local\Temp\opencode\release-audit-final-cloudflare-phase.log` |
| A2A layout/RPM summary | `C:\Users\Tommy\AppData\Local\Temp\opencode\a2a-rpm-summary.md` |
| Release ZIP round-trip extract | `C:\Users\Tommy\AppData\Local\Temp\opencode\cf-release-check\` |
| Cloudflare final preview verification (REA browser scenario) | `ev_0d49bbc16378cfaca7b3eefac6077321e68f7372b46af03924580825449c9d2a` |
| Cloudflare production verification (REA browser scenario) | `ev_2e6c41509fe50f72f4e65a1cfb586138984b578711890d698087bfeb30e0d90f` |
| Cloudflare production deployment ID | `5e0f55fa-0c27-43e3-9cf6-7dbffc8c8cf0` |

No Cloudflare credentials, account IDs, API tokens, or NVIDIA key values are recorded here or in any deploy file.
