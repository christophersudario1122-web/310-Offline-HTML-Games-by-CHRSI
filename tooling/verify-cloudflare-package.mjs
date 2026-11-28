#!/usr/bin/env node
/* Validate the generated Cloudflare package locally, including _redirects behavior.
   Usage:
     node tooling/verify-cloudflare-package.mjs
     node tooling/verify-cloudflare-package.mjs C:\path\to\out
*/
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2).filter(a => !a.startsWith("--"));
const OUT = args.length ? path.resolve(args[0]) : path.join(ROOT, "cloudflare-dist");
const EXPECTED_HTML_SHA256 = "094f4015527ec7b83d28fcef4c9502fe9c1c704dcd7ace747048d6af0e33b614";

const failures = [];
const notes = [];
const ok = (cond, msg) => { if (!cond) failures.push(msg); return !!cond; };

const sha256 = p => crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");
const allFiles = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? allFiles(p) : [p];
});

if (!fs.existsSync(OUT)) throw new Error("package not found: " + OUT + " (run build-cloudflare-package.mjs first)");

const required = [
  "index.html", "PRESSHERETOSTART.html", "manifest.json", "robots.txt",
  "_headers", "_redirects", "deploy-info.json"
];
for (const rel of required) ok(fs.existsSync(path.join(OUT, rel)), "missing required file: " + rel);

const pkgFiles = allFiles(OUT);
const pkgBytes = pkgFiles.reduce((n, p) => n + fs.statSync(p).size, 0);
ok(!pkgFiles.some(p => p.includes(path.sep + ".games" + path.sep)), ".games corpus must not be in the deploy package");
ok(pkgBytes < 10 * 1024 * 1024, "deploy package should stay well under 10 MiB (got " + pkgBytes + ")");
ok(sha256(path.join(OUT, "index.html")) === EXPECTED_HTML_SHA256, "index.html must match the verified v2-arcade.html hash");

// Parse redirects.
const redirects = [];
for (const raw of fs.readFileSync(path.join(OUT, "_redirects"), "utf8").split(/\r?\n/)) {
  const line = raw.trim();
  if (!line || line.startsWith("#")) continue;
  const parts = line.split(/\s+/);
  if (parts.length < 3) { failures.push("malformed _redirects line: " + line); continue; }
  redirects.push({ from: parts[0], to: parts[1], status: Number(parts[2]) || 200 });
}
const rewrite = pathname => {
  for (const r of redirects) {
    if (r.status !== 200) continue;
    if (r.from.includes("*")) {
      const i = r.from.indexOf("*");
      const pre = r.from.slice(0, i), post = r.from.slice(i + 1);
      if (pathname.startsWith(pre) && pathname.endsWith(post)) {
        const splat = pathname.slice(pre.length, pathname.length - post.length || undefined);
        return r.to.replace(/:splat/g, splat);
      }
    } else if (r.from === pathname) return r.to;
  }
  return pathname;
};

// Parse headers into blocks with simple Cloudflare-style path matching.
const headerBlocks = [];
let currentBlock = null;
for (const raw of fs.readFileSync(path.join(OUT, "_headers"), "utf8").split(/\r?\n/)) {
  if (!raw.trim() || raw.trim().startsWith("#")) { if (currentBlock) headerBlocks.push(currentBlock), currentBlock = null; continue; }
  if (/^\//.test(raw.trim())) { if (currentBlock) headerBlocks.push(currentBlock); currentBlock = { pattern: raw.trim(), headers: {} }; continue; }
  const m = raw.match(/^\s+([A-Za-z0-9-]+):\s*(.+)$/);
  if (m && currentBlock) currentBlock.headers[m[1].toLowerCase()] = m[2].trim();
}
if (currentBlock) headerBlocks.push(currentBlock);

const globToRegExp = pattern => {
  const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
  return new RegExp("^" + escaped + "$");
};
const headersFor = pathname => {
  const out = {};
  for (const block of headerBlocks) {
    if (globToRegExp(block.pattern).test(pathname)) Object.assign(out, block.headers);
  }
  return out;
};

const MIME = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml"
};

const requests = [];
const server = http.createServer((req, res) => {
  const originalPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  const normalizedOriginal = originalPath === "/" ? "/index.html" : originalPath;
  const target = rewrite(normalizedOriginal);
  const rel = target.replace(/^\/+/, "") || "index.html";
  const file = path.resolve(OUT, rel);
  const inside = file.startsWith(path.resolve(OUT) + path.sep) || file === path.resolve(OUT);

  requests.push({ originalPath, target, file: inside && fs.existsSync(file) ? file : null });
  const headers = headersFor(normalizedOriginal);
  for (const [k, v] of Object.entries(headers)) res.setHeader(k, v);
  res.setHeader("Content-Type", MIME[path.extname(file)] || "application/octet-stream");

  if (!inside || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.statusCode = 404;
    res.end("not found: " + target);
    return;
  }
  res.statusCode = 200;
  fs.createReadStream(file).pipe(res);
});

await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;
const base = "http://127.0.0.1:" + port;
const get = async p => { const r = await fetch(base + p); return { status: r.status, headers: r.headers, text: await r.text() }; };

const hubFiles = fs.readdirSync(path.join(ROOT, ".hub"), { withFileTypes: true })
  .filter(e => e.isFile()).map(e => e.name).sort();
const hubTargets = hubFiles.map(n => n.startsWith(".") ? n.slice(1) : n);

const checkPaths = ["/", "/index.html", "/v2-arcade.html", "/PRESSHERETOSTART.html", "/manifest.json", "/robots.txt", "/deploy-info.json"];
for (const name of hubFiles) checkPaths.push("/.hub/" + name);
for (const name of hubTargets) checkPaths.push("/hub/" + name);
// Rewritten hub pages live at /hub/<safe-name>, so their dot-prefixed relative
// scripts resolve at /hub/.<name> and need their own exact rewrite.
for (const name of hubFiles) if (name.startsWith(".")) checkPaths.push("/hub/" + name);

const results = [];
for (const p of checkPaths) {
  const r = await get(p);
  results.push({ path: p, status: r.status });
  ok(r.status === 200, "expected 200 for " + p + " but got " + r.status);
}

// Header checks.
const rootRes = await get("/");
ok(/max-age=0/.test(rootRes.headers.get("cache-control") || ""), "root HTML must use max-age=0");
ok(rootRes.headers.get("x-content-type-options") === "nosniff", "global nosniff header missing");
const hubHtml = await get("/.hub/.library.html");
ok(/max-age=0/.test(hubHtml.headers.get("cache-control") || ""), "hub HTML must use max-age=0");
const hubJs = await get("/.hub/.shared-features.js");
ok(/max-age=3600/.test(hubJs.headers.get("cache-control") || ""), "hub JS should use a short max-age=3600");
ok(!/immutable/.test(rootRes.headers.get("cache-control") || ""), "same-name HTML must not be immutable");

// Walk relative references from the app and hub pages through the rewrite layer.
const referencePatterns = [
  /(?:src|href)\s*=\s*["']([^"']+)["']/gi,
  /(?:location\.href|window\.location)\s*=\s*["']([^"']+)["']/gi,
  /window\.location\.href\s*=\s*["']([^"']+)["']/gi
];
const skipExternal = ref => /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|blob:|data:)/i.test(ref);
// These are not host assets: .sw.js registration is intentionally optional, and
// style.css/script.js are the Code app's starter virtual files. "$2" is a regex
// replacement token from Notepad's markdown link converter.
const ignoredMissing = p => ["/.sw.js", "/sw.js", "/style.css", "/script.js", "/$2"].includes(p) || p.includes("$");
const seenRefs = new Set();

const sources = [
  { file: path.join(ROOT, "v2-arcade.html"), url: "/v2-arcade.html" },
  { file: path.join(ROOT, "PRESSHERETOSTART.html"), url: "/PRESSHERETOSTART.html" },
  ...hubFiles.map(n => ({ file: path.join(ROOT, ".hub", n), url: "/.hub/" + n }))
];
for (const s of sources) {
  if (!fs.existsSync(s.file)) continue;
  const text = fs.readFileSync(s.file, "utf8");
  for (const re of referencePatterns) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(text))) {
      const ref = m[1].trim();
      if (!ref || skipExternal(ref)) continue;
      if (ref.includes("${") || ref.includes("' +")) continue;
      let pathname;
      try { pathname = new URL(ref, base + s.url).pathname; } catch { continue; }
      if (pathname.startsWith("/.games/") || ignoredMissing(pathname)) continue;
      const key = pathname;
      if (seenRefs.has(key)) continue;
      seenRefs.add(key);
      const r = await get(pathname);
      ok(r.status === 200, "relative reference " + pathname + " from " + s.url + " returned " + r.status);
    }
  }
}

server.close();

console.log("Cloudflare package verification");
console.log("output:", OUT);
console.log("files:", pkgFiles.length, "bytes:", pkgBytes);
console.log("routes checked:", results.length, "relative refs checked:", seenRefs.size);
console.log("redirects:", redirects.length, "header blocks:", headerBlocks.length);
if (notes.length) for (const n of notes) console.log("note:", n);
if (failures.length) {
  console.error("FAILED " + failures.length + " check(s):");
  for (const f of failures) console.error(" - " + f);
  process.exit(1);
}
console.log("PASS: package structure, rewrites, headers, and relative references are valid locally");
