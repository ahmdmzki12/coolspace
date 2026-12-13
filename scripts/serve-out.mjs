import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const PORT = Number(process.env.PORT || 3055);
const ROOT = path.resolve("dist");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

const COMPRESSIBLE = new Set([
  ".html",
  ".js",
  ".css",
  ".svg",
  ".xml",
  ".txt",
  ".json",
]);

function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]).replace(/\/+$/, "") || "/";
  const candidates =
    clean === "/"
      ? [path.join(ROOT, "index.html")]
      : [
          path.join(ROOT, clean),
          path.join(ROOT, `${clean}.html`),
          path.join(ROOT, clean, "index.html"),
        ];

  for (const candidate of candidates) {
    if (!candidate.startsWith(ROOT)) continue;
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

const server = http.createServer((req, res) => {
  const filePath = resolveFile(req.url || "/");
  if (!filePath) {
    const notFound = path.join(ROOT, "404.html");
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    if (fs.existsSync(notFound)) {
      fs.createReadStream(notFound).pipe(res);
    } else {
      res.end("Not Found");
    }
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const isImmutable =
    filePath.includes(`${path.sep}_astro${path.sep}`) ||
    ext === ".woff2" ||
    ext === ".webp" ||
    ext === ".svg";

  res.statusCode = 200;
  res.setHeader("Content-Type", contentType);
  res.setHeader(
    "Cache-Control",
    isImmutable ? "public, max-age=31536000, immutable" : "public, max-age=300"
  );
  res.setHeader("X-Content-Type-Options", "nosniff");

  const acceptEncoding = String(req.headers["accept-encoding"] || "");
  if (COMPRESSIBLE.has(ext) && acceptEncoding.includes("gzip")) {
    res.setHeader("Content-Encoding", "gzip");
    res.setHeader("Vary", "Accept-Encoding");
    fs.createReadStream(filePath).pipe(zlib.createGzip()).pipe(res);
  } else {
    fs.createReadStream(filePath).pipe(res);
  }
});

server.listen(PORT, () => {
  console.log(`Coolspace production static server listening at http://localhost:${PORT}`);
});
