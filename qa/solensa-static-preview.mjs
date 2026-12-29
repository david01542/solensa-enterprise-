import http from "node:http";
import path from "node:path";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../out");
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? "/", "http://localhost");
    const decoded = decodeURIComponent(url.pathname);
    const relative = path.normalize(decoded.replace(/^[/\\]+/, ""));
    const target = path.resolve(root, relative);
    if (target !== root && !target.startsWith(`${root}${path.sep}`)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    const candidates = [
      target,
      path.join(target, "index.html"),
      `${target}.html`,
    ];
    if (path.basename(target).startsWith("__next.") && path.basename(target).endsWith(".__PAGE__.txt")) {
      const pageRouteParts = path.basename(target).slice(0, -".__PAGE__.txt".length).split(".");
      if (pageRouteParts.length >= 2) {
        const payloadFolder = [pageRouteParts.slice(0, 2).join("."), ...pageRouteParts.slice(2)];
        candidates.unshift(path.join(path.dirname(target), ...payloadFolder, "__PAGE__.txt"));
      }
    }
    let body;
    let selected;
    for (const candidate of candidates) {
      try {
        body = await fs.readFile(candidate);
        selected = candidate;
        break;
      } catch {}
    }
    if (!body) {
      response.writeHead(404).end("Not found");
      return;
    }
    response.writeHead(200, { "content-type": mime[path.extname(selected)] ?? "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(400).end("Bad request");
  }
});

server.listen(4178, "127.0.0.1");
process.on("SIGTERM", () => server.close(() => process.exit(0)));
process.on("SIGINT", () => server.close(() => process.exit(0)));
