import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createGzip } from "node:zlib";

const port = Number(process.env.PORT || 3000);
const root = fileURLToPath(new URL("../out", import.meta.url));
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2",
  ".json": "application/json", ".pdf": "application/pdf", ".jpg": "image/jpeg",
};

try { await stat(resolve(root, "index.html")); }
catch { console.error("Build the site with npm run build before previewing."); process.exit(1); }

createServer(async (request, response) => {
  let path;
  try { path = decodeURIComponent(new URL(request.url, "http://localhost").pathname); }
  catch { response.writeHead(400).end(); return; }
  let file = resolve(root, "." + path);
  if (file !== root && !file.startsWith(root + sep)) { response.writeHead(403).end(); return; }
  let status = 200;
  try {
    if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
    await stat(file);
  } catch {
    status = 404;
    file = resolve(root, "404.html");
  }
  const contentType = types[extname(file)] || "application/octet-stream";
  const compressible = /^(text\/|application\/(xml|json)|image\/svg)/.test(contentType);
  const gzip = compressible && /\bgzip\b/.test(request.headers["accept-encoding"] ?? "");
  response.writeHead(status, {
    "Content-Type": contentType,
    ...(compressible ? { Vary: "Accept-Encoding" } : {}),
    ...(gzip ? { "Content-Encoding": "gzip" } : {}),
  });
  if (request.method === "HEAD") response.end();
  else {
    const body = createReadStream(file).on("error", () => response.end());
    (gzip ? body.pipe(createGzip()) : body).pipe(response);
  }
}).listen(port, "127.0.0.1", () => console.log("Local: http://127.0.0.1:" + port));
