# Troubleshooting

Symptom-first fixes for building, verifying, releasing, and hosting V2 ARCADE.

## Build and source

### My edits disappeared from `v2-arcade.html`

`v2-arcade.html` is generated. Edit the relevant file under `build/`, then reassemble with the only supported assembler:

```powershell
node C:/Users/Tommy/AppData/Local/Temp/opencode/assemble-v2.js
```

Do not edit the generated HTML directly. The assembler order is fixed and `17-init.js` must remain last.

### The assembler says a placeholder was left unreplaced

`__PACK_REGISTRY__` and `__NET_GAMES__` in `build/07-games.js` must remain intact. The assembler recovers the registry and network audit from the current HTML/build files and substitutes them. If the placeholders are missing, restore them from a known-good `build/07-games.js` rather than hardcoding the generated data.

### The canonical suite fails after an edit

Rerun the fixed suite:

```powershell
node tooling/feature-suite.mjs
```

`tooling/feature-suite.mjs` must never be modified to make a failure pass. Fix the app source in `build/` instead.

Historical failures already fixed:

- `F0466`: wallpaper pause/resume status was wrong when animation frames were throttled. Fixed with a 60 ms `__wallTick` heartbeat.
- `F0511` / `F675`: transient scaled window-enter animation broke resize/titlebar measurements. Fixed with opacity-only `@keyframes v2WinIn`.

### Tolerated console exceptions

These are expected during audio teardown tests and do not indicate a product failure:

- `InvalidStateError: Cannot suspend a closed AudioContext.`
- `InvalidStateError: Cannot resume a closed AudioContext.`

Any other runtime exception should be investigated.

## Cloudflare package

### `verify-cloudflare-package.mjs` says the package is stale

The source hash changed. Either reassemble from a known-good `build/` or intentionally update `EXPECTED_HTML_SHA256` in both Cloudflare tooling scripts and rerun all verification suites. Do not use `--allow-unverified` for production.

### A hub page returns 404 on Cloudflare

Check these in order:

1. Run `node tooling/verify-cloudflare-package.mjs` locally.
2. Confirm `/.hub/.library.html` is present in `cloudflare-dist/_redirects`.
3. Confirm `/hub/library.html` exists in the package.
4. Confirm you deployed the `cloudflare-dist` folder, not the release ZIP or the project root.
5. Confirm `_redirects` was not edited manually after generation.

The app still requests dot-prefixed `.hub` paths. Cloudflare serves them through exact 200 rewrites to sanitized files in `hub/`.

### `/v2-arcade.html` returns 404

The package intentionally ships only `index.html`. `/v2-arcade.html` must be rewritten to `/index.html` by `_redirects`. Root `/` is served automatically from `index.html`.

### The deployed HTML shows an old version

Check the `Cache-Control` response header on `/`, `/index.html`, and `/v2-arcade.html`. It must be:

```text
public, max-age=0, must-revalidate
```

Never use `immutable` for same-name HTML. If an immutable rule exists in the Cloudflare dashboard or another header rule, remove it and purge cache for those paths.

### Hub JavaScript loads but a page looks broken

Confirm the exact rewrites for:

- `/.hub/.shared-features.js` → `/hub/shared-features.js`
- `/.hub/.arcade-features.js` → `/hub/arcade-features.js`
- `/.hub/.boot-transition.js` → `/hub/boot-transition.js`
- `/.hub/.motion.js` → `/hub/motion.js`

All relative references in the hub HTML were walked by the local verifier; a live failure usually means `_redirects` was omitted from the deployment.

### Automated requests to `pages.dev` return HTTP 1010

Cloudflare's Browser Integrity Check cannot be disabled on `pages.dev`. Use a descriptive User-Agent:

```powershell
Invoke-WebRequest -Uri "https://<PROJECT_NAME>.pages.dev/" -Headers @{ "User-Agent" = "V2-ARCADE-Deploy-Check/1.0" }
```

A normal browser should not see the 1010 page. Use a custom domain if library defaults are unavoidable.

### USB Pack games do not load online

The 7.8 GB `.games/` corpus is intentionally excluded from Pages and the release ZIP. Built-in games and the web catalog still work. To serve pack games online, mirror `.games/pack/offline/` to R2, attach a public domain, and add the documented `/.games/pack/offline/*` rewrite to the generated `_redirects`.

## Runtime and browser

### Imported HTML games fail to run

Imported games use blob iframe windows with `allow-same-origin` so canvas games work. Trust only files you control. Also check localStorage quota: imports are capped at 4 MB each and the browser’s total quota is roughly 5 MB. The app warns when storage is full.

### Online Mantle services do not work offline

Basalt, Slate, Vent, and Magma require network by nature. Only Mineral’s local offline builds work without a connection.

### Window drag or titlebar targets behave oddly during open

Check that the window-enter animation is still opacity-only. Reintroducing `transform: scale(...)` in that animation can break measurement-sensitive checks such as `F0511` and `F675`.

### The sidebar appears on the Oxygen home shell

The sidebar is hidden visually with opacity/transform/pointer-events, not `display:none`, to preserve DOM width behavior for canonical checks. Do not switch it to `display:none`.

## Release and GitHub

### A direct GitHub download contains older bytes

GitHub cached an earlier upload under the same asset name. Use the versioned URL with `?v=<final SHA-256>` or the GitHub API asset endpoint. Verify the ZIP hash:

```powershell
(Get-FileHash -LiteralPath <ZIP> -Algorithm SHA256).Hash.ToLowerInvariant()
```

Expected final hash:

```text
5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d
```

### Release notes say the HTML is `2017015 bytes`

That line is stale. The verified final HTML is `2020247` bytes with SHA-256 `094f4015527ec7b83d28fcef4c9502fe9c1c704dcd7ace747048d6af0e33b614`.

### Need to roll back a Cloudflare deployment

Use Cloudflare dashboard → Workers & Pages → project → Deployments → three-dot menu → **Rollback to this deployment**. Only successful production deployments are valid targets; preview deployments and deleted deployments are not.

## Notion and documentation

### Notion rejects a markdown table

Convert tables to bullets. The page API in this workflow does not accept markdown tables.

### Notion rejects a code fence language

Use `plain text` fences, not `text`.

### Long Notion content is truncated

Send content as separate heading and paragraph blocks rather than one large paragraph. The RPM section was appended as heading block `426995e6-173a-818b-ba19-e485a248768d`.

## A2A workers

### An A2A task stalls

Cancel the stalled task and preserve the configured workers. Big Pickle B stalled during the layout audit and was canceled; Big Pickle A completed the same audit. Do not replace OpenRouter Free.

Expected ports:

| Worker | Port |
| --- | --- |
| Big Pickle A | `3002` |
| Big Pickle B | `3003` |
| OpenRouter Free | `3006` |
| NVIDIA Super VL | `3007` |

`syncBudgetMs` must be `0` and `A2A_MCP_SYNC_BUDGET_MS` must be `"0"`.

### Rate-limit signals

OpenRouter Free showed retries up to `7/20` with 0–5 s backoff and returned no usable final text under burst. NVIDIA Super VL showed no observed rate-limit signal. These are observations, not permanent provider guarantees.

### Credentials

The NVIDIA key lives at `C:\Users\Tommy\a2a-wrapper\runtime\nvidia.key`. Never print, echo, or copy its value into docs, notes, or deploy files. Cloudflare tokens and account IDs follow the same rule.

## MCP

### No Cloudflare tools are available

No Cloudflare MCP is present in the current tool catalog. Use Wrangler Direct Upload as documented in [CLOUDFLARE-DEPLOYMENT.md](./CLOUDFLARE-DEPLOYMENT.md). Official URLs and connection guidance are in [CLOUDFLARE-MCP-DISCOVERY.md](./CLOUDFLARE-MCP-DISCOVERY.md).
