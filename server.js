// Local dev server: serves /public and runs the /api handlers the same way Vercel does.
// Usage: npm start  (reads .env if present)
import http from "node:http";
import fs from "node:fs/promises";
import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
// Re-read .env before each API call so keys added while running take effect
const loadEnv = () => {
  try { Object.assign(process.env, parseEnv(readFileSync(path.join(here, ".env"), "utf8"))); } catch {}
};
loadEnv();

const { default: github } = await import("./api/github.js");
const { default: ask } = await import("./api/ask.js");
const routes = { "/api/github": github, "/api/ask": ask };

const PUBLIC = path.join(here, "public");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".pdf": "application/pdf", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".ico": "image/x-icon" };
const PORT = Number(process.env.PORT) || 3000;

// Minimal Vercel-style helpers on the Node response
function wrap(res) {
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (obj) => { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(obj)); return res; };
  return res;
}

async function readBody(req) {
  let raw = "";
  for await (const chunk of req) { raw += chunk; if (raw.length > 64_000) break; }
  try { return raw ? JSON.parse(raw) : {}; } catch { return {}; }
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const handler = routes[url.pathname];
  if (handler) {
    loadEnv();
    req.body = req.method === "POST" ? await readBody(req) : undefined;
    return handler(req, wrap(res));
  }

  const file = path.join(PUBLIC, decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname));
  if (!file.startsWith(PUBLIC)) { res.statusCode = 403; return res.end(); }
  try {
    const data = await fs.readFile(file);
    res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
    res.end(data);
  } catch {
    res.statusCode = 404;
    res.end("Not found");
  }
}).listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`));
