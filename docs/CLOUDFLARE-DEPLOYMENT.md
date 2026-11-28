# Cloudflare live deployment runbook

## Status

A Cloudflare-ready static package has been built and locally validated at:

`D:\PROJECT DONT DELETE\V2 ARCADE\cloudflare-dist`

Live production deployment is complete and verified.

| Item | Value |
| --- | --- |
| Cloudflare project | `hydrogengames` |
| Production URL | https://hydrogengames.pages.dev/ |
| Production deployment ID | `5e0f55fa-0c27-43e3-9cf6-7dbffc8c8cf0` |
| Production deployment URL | https://5e0f55fa.hydrogengames.pages.dev |
| Preview URL | https://preview.hydrogengames.pages.dev |
| Final preview deployment ID | `4a2e5a6d-30c7-4d7c-bd40-455d511a57f7` |
| Custom domain | none attached; the free `pages.dev` URL is active |

The project was created with Cloudflare Pages Direct Upload (`--force`) because Wrangler's Pages-to-Workers delegation could not create it. `HydrogenGames` was rejected because Cloudflare project names must be lowercase; the created name is `hydrogengames`. The preview deployment was verified first, then the same `cloudflare-dist/` bytes were promoted to production. No Cloudflare credentials, account IDs, or tokens are recorded here.

## What is being hosted

| Item | Value |
| --- | --- |
| Application | V2 ARCADE v2.1.0 |
| Generated source | `../v2-arcade.html` |
| Source bytes | `2020247` |
| Source SHA-256 | `094f4015527ec7b83d28fcef4c9502fe9c1c704dcd7ace747048d6af0e33b614` |
| Release ZIP SHA-256 | `5b054b5b00d6f3deb032407b7926a4e89bc2a05d56549b18b0f749d4c7e84f6d` |
| Deploy package | `../cloudflare-dist/` |
| Deploy package files | `26` |
| Deploy package bytes | `2940994` |
| Hub files mirrored | `19` |
| Active rewrites | `39` |

The release ZIP was downloaded back from GitHub and its internal `v2-arcade.html` matched the current generated file byte-for-byte. The Cloudflare package is built from that same generated file, not from the stale release-staging copy.

## Why this package is small

The local `.games/` corpus is about 7.8 GB with 14,316 files. Cloudflare Pages Direct Upload allows 20,000 files and 25 MiB per file through Wrangler, but uploading an 7.8 GB corpus is wasteful and slow, and the release ZIP intentionally excludes it. The deploy package therefore contains only:

- one canonical ~2 MB HTML asset at `index.html`;
- 19 bundled hub pages/helpers under `hub/`;
- `PRESSHERETOSTART.html`, `manifest.json`, `robots.txt`;
- `_headers`, `_redirects`, and `deploy-info.json`.

`index.html` is served at `/`. The app's literal `./v2-arcade.html` path is preserved with a rewrite to `/index.html`, so there is no duplicated 2 MB HTML file in the upload.

## Build the package

From `D:\PROJECT DONT DELETE\V2 ARCADE`:

```powershell
node tooling/build-cloudflare-package.mjs
node tooling/verify-cloudflare-package.mjs
```

The build script refuses to run if `v2-arcade.html` no longer matches the verified SHA-256. If a future build intentionally changes the app:

1. Reassemble with the fixed assembler:
   ```powershell
   node C:/Users/Tommy/AppData/Local/Temp/opencode/assemble-v2.js
   ```
2. Rerun the canonical and focused suites described in [RELEASE-AND-VERIFICATION.md](./RELEASE-AND-VERIFICATION.md).
3. Update `EXPECTED_HTML_SHA256` in `tooling/build-cloudflare-package.mjs` and `tooling/verify-cloudflare-package.mjs`.
4. Rebuild and reverify the package.

An emergency bypass exists (`--allow-unverified`) but should only be used for local experimentation, never for production.

## Local verification

`verify-cloudflare-package.mjs` starts a temporary local HTTP server that applies the generated `_redirects` rules and `_headers` blocks, then checks:

- required files exist;
- no `.games/` files leaked into the package;
- package size stays under 10 MiB;
- `index.html` hash matches the verified app;
- every route in the rewrite table returns `200`;
- every relative `href`/`src`/`location.href` reference found in the app and hub pages resolves through the rewrite layer;
- HTML uses `max-age=0`, hub JS uses short `max-age=3600`, and no HTML response is marked `immutable`;
- the global `nosniff` header is present.

Known non-host references are intentionally ignored: `/style.css` and `/script.js` are virtual files in the Code app starter template, `/$2` is a Notepad regex replacement token, and `/.sw.js` is an optional service worker registration that fails silently by design.

Expected local result:

```text
PASS: package structure, rewrites, headers, and relative references are valid locally
```

## Route and rewrite design

The app contains literal paths that must keep working on a static host:

| Browser path | Served file | Reason |
| --- | --- | --- |
| `/` | `index.html` | Cloudflare Pages apex behavior |
| `/index.html` | `index.html` | Direct HTML access |
| `/v2-arcade.html` | `index.html` | Manifest `start_url` and internal links |
| `/.hub/<name>` | `/hub/<sanitized-name>` | App opens `.hub` pages directly |
| `/hub/.<name>` | `/hub/<sanitized-name>` | Rewritten hub pages use dot-prefixed relative scripts |
| `/.manifest.json` | `/manifest.json` | Hub pages link to the manifest |
| `/PRESSHERETOSTART.html` | `PRESSHERETOSTART.html` | Legacy hub “return home” target |
| `/.games/...` | not deployed | Corpus excluded; optional R2 rewrite below |

Dot-prefixed hub files are mirrored to ordinary names such as `hub/library.html` and `hub/shared-features.js`. This avoids relying on hidden-file upload behavior. Exact rewrites cover both the original `/.hub/.<name>` paths and the `/hub/.<name>` paths that relative scripts resolve to after a hub page is rewritten to `/hub/<sanitized-name>`. Without the second set, Cloudflare serves the SPA `index.html` for those script requests. Rewrites are exact and ordered; the generated `_redirects` should not be edited by hand.

Example generated rules:

```text
/v2-arcade.html           /index.html               200
/.hub/.library.html       /hub/library.html         200
/hub/.shared-features.js  /hub/shared-features.js   200
/.hub/.shared-features.js /hub/shared-features.js   200
/.manifest.json           /manifest.json            200
```

Cloudflare applies redirects before headers. The generated `_headers` includes both original and mirrored path patterns so HTML remains `max-age=0` regardless of which path matched.

## Cache policy

| Path class | Browser cache | Rationale |
| --- | --- | --- |
| `/`, `/index.html`, `/v2-arcade.html`, hub HTML, `PRESSHERETOSTART.html` | `public, max-age=0, must-revalidate` | Same URLs change on each release; no stale immutable HTML |
| Hub JS helpers | `public, max-age=3600` | Non-fingerprinted but large; short TTL balances speed and freshness |
| `manifest.json`, `robots.txt` | `public, max-age=3600` | Small, infrequently changing metadata |
| Fingerprinted assets | not currently used | If introduced, use `max-age=31556952, immutable` only for hash-named files |

Do **not** apply `immutable` to `index.html` or `v2-arcade.html`. Those names are stable across versions, so immutable caching can pin visitors to an old app after a rollback or release.

## Security headers

Generated global headers:

```text
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: SAMEORIGIN
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
```

A restrictive `Content-Security-Policy` is deliberately not applied. The app uses inline scripts, generated blob-iframe games, canvases, WebAudio, and same-origin hub pages; a generic CSP would likely break gameplay or the bridge pages. If a CSP is required, introduce it incrementally with report-only mode and validate all 31 apps plus 15 hub pages first.

## Deploy with Wrangler Direct Upload

Prerequisites:

- Node.js 24.18.1 is installed locally; Wrangler requires at least Node 16.17.
- You can log in interactively, or provide `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` as environment variables. A Pages token needs `Account` → `Cloudflare Pages` → `Edit`.
- Never commit, print, or paste tokens into documentation or the deploy directory.

One-time project creation:

```powershell
npx wrangler login
npx wrangler pages project create <PROJECT_NAME> --production-branch main
```

Deploy production:

```powershell
node tooling/build-cloudflare-package.mjs
node tooling/verify-cloudflare-package.mjs
npx wrangler pages deploy "D:\PROJECT DONT DELETE\V2 ARCADE\cloudflare-dist" --project-name <PROJECT_NAME>
```

Deploy a preview instead:

```powershell
npx wrangler pages deploy "D:\PROJECT DONT DELETE\V2 ARCADE\cloudflare-dist" --project-name <PROJECT_NAME> --branch preview
```

Important constraints:

- Wrangler Direct Upload accepts a **folder**, not a ZIP file.
- A project created with Direct Upload cannot later be switched to Git integration; create a new project if that is needed.
- A Git-integrated project cannot be switched to Direct Upload either.
- If `<PROJECT_NAME>` is taken, Cloudflare appends characters to the `pages.dev` name.
- Custom domains are attached in the Cloudflare dashboard under the Pages project → Custom domains.

## Post-deploy verification

Set the live host, for example `$host = "v2-arcade.pages.dev"`. Use a descriptive User-Agent; Cloudflare's Browser Integrity Check on `pages.dev` can return HTTP 1010 to default library user agents.

PowerShell checks:

```powershell
$host = "<PROJECT_NAME>.pages.dev"
$ua = @{ "User-Agent" = "V2-ARCADE-Deploy-Check/1.0" }

$root = Invoke-WebRequest -Uri "https://$host/" -Headers $ua
$root.StatusCode
$root.Headers["Cache-Control"]
[bool]($root.Content -match "__v2OxygenShell")

$legacy = Invoke-WebRequest -Uri "https://$host/v2-arcade.html" -Headers $ua
$legacy.StatusCode
$legacy.Headers["Cache-Control"]
($legacy.Content.Length -eq $root.Content.Length)

$hub = Invoke-WebRequest -Uri "https://$host/.hub/.library.html" -Headers $ua
$hub.StatusCode
$hub.Headers["Cache-Control"]
[bool]($hub.Content -match "RETURN_HUB|Library")

$manifest = Invoke-WebRequest -Uri "https://$host/.manifest.json" -Headers $ua
$manifest.StatusCode
[bool]($manifest.Content -match "V2 ARCADE")
```

Expected:

- all five requests return `200`;
- HTML responses have `max-age=0` and no `immutable`;
- root and `/v2-arcade.html` content lengths match;
- `.hub/.library.html` serves the mirrored library page through the rewrite;
- `.manifest.json` serves the PWA manifest through the rewrite.

Actual live verification succeeded on both `preview.hydrogengames.pages.dev` and `hydrogengames.pages.dev` using a controlled Chromium session:

```text
GET /                        200  text/html   2020247 bytes  max-age=0, must-revalidate
GET /v2-arcade.html          308  -> /
GET /.hub/.library.html      308  -> /hub/library
GET /hub/library             200  text/html     87635 bytes  max-age=0, must-revalidate
GET /hub/.shared-features.js 200  javascript    max-age=3600
GET /hub/.arcade-features.js 200  javascript   425318 bytes  max-age=3600
GET /hub/.boot-transition.js 200  javascript    73195 bytes  max-age=3600
GET /hub/.motion.js          200  javascript    max-age=3600
GET /.manifest.json          200  json                        max-age=0, must-revalidate
```

The root HTML response was exactly `2020247` bytes, matching the verified `v2-arcade.html` SHA-256. Hub scripts now return JavaScript rather than the SPA fallback; this was fixed before production promotion by adding the `/hub/.<name>` rewrites. Evidence was retained as REA `capture_browser_scenario` records `ev_2e6c41509fe50f72f4e65a1cfb586138984b578711890d698087bfeb30e0d90f` (production) and `ev_0d49bbc16378cfaca7b3eefac6077321e68f7372b46af03924580825449c9d2a` (final preview).

For a browser-level check, open the live URL and run in DevTools:

```js
({ shell: typeof window.__v2OxygenShell, apps: Object.keys(APPS || {}).length })
```

Expected: `shell === "function"` and `apps === 31`.

## Optional online game corpus with R2

The 7.8 GB corpus should not be uploaded to Pages. If online pack games are required:

1. Create an R2 bucket and upload `.games/pack/offline/` to it, preserving relative paths.
2. Enable a public bucket or attach a custom domain such as `games.example.com`.
3. Configure CORS only if the app fetches assets cross-origin; static HTML navigation generally does not need it.
4. Enable R2 custom-domain cache rules for long-lived game assets, but avoid caching mutable HTML without revalidation.
5. Add this active rewrite to `cloudflare-dist/_redirects` and rebuild/redeploy:

```text
/.games/pack/offline/*  https://games.example.com/pack/offline/:splat  200
```

Because `_redirects` is generated, put the rule in `tooling/build-cloudflare-package.mjs` rather than editing the generated file. Until this is configured, USB Pack games are expected to be unavailable online; built-in games and the web catalog still work.

## Rollback

Production rollbacks are performed in the Cloudflare dashboard:

1. Open Workers & Pages → the project → **Deployments**.
2. Find a successful production deployment in **All deployments**.
3. Use the three-dot menu → **Rollback to this deployment**.
4. Confirm, then rerun the post-deploy verification above.

Useful CLI evidence:

```powershell
npx wrangler pages deployment list --project-name <PROJECT_NAME> --json
```

Limitations:

- Preview deployments are not valid rollback targets.
- Deployments older than 30 days may be deleted unless they are among the 100 most recent or are the current production deployment.
- A deleted deployment cannot be restored.
- Keep the known-good deployment ID and the source hash in your release notes.

A full redeploy of the verified package is also effectively a rollback if the previous deployment used different bytes, but dashboard rollback is faster and does not require local credentials.

## Known issues

- `*.pages.dev` Browser Integrity Check cannot be disabled. HTTP 1010 with default library User-Agent is a bot-check response, not an app failure; use a descriptive UA.
- `_headers` and `_redirects` are parsed by Pages and are not served as normal assets.
- Duplicate headers from multiple matching rules can be joined; avoid conflicting `Cache-Control` values.
- The app stores all user state in `localStorage`. Cloudflare does not sync state between browsers or devices.
- Online Mantle services and catalog games need their own network access; offline guarantees apply only to local/built-in content.

## Cloudflare MCP availability

No Cloudflare MCP server is exposed in the current tool catalog. Official remote servers are documented in [CLOUDFLARE-MCP-DISCOVERY.md](./CLOUDFLARE-MCP-DISCOVERY.md). Adding one could enable future deployed-state inspection, but it is not required to build, verify, or deploy this static package with Wrangler.

## References

- Direct Upload: https://developers.cloudflare.com/pages/get-started/direct-upload/
- Wrangler Pages commands: https://developers.cloudflare.com/workers/wrangler/commands/pages/
- Headers: https://developers.cloudflare.com/pages/configuration/headers/
- Redirects: https://developers.cloudflare.com/pages/configuration/redirects/
- Rollbacks: https://developers.cloudflare.com/pages/configuration/rollbacks/
- Public R2 buckets: https://developers.cloudflare.com/r2/buckets/public-buckets/
