// serve.ts — Server pengembangan sederhana: sajikan app/ di http://localhost:8080.
// Jalankan: node serve.ts
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "app");
const PORT = 8080;

const JENIS = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", "http://localhost");
    let jalur = normalize(join(ROOT, decodeURIComponent(url.pathname)));
    if (!jalur.startsWith(ROOT)) {
      res.writeHead(403);
      res.end("Dilarang");
      return;
    }
    if (url.pathname.endsWith("/")) jalur = join(jalur, "index.html");
    const isi = await readFile(jalur);
    res.writeHead(200, { "content-type": JENIS[extname(jalur)] || "application/octet-stream" });
    res.end(isi);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Tidak ditemukan");
  }
});

server.listen(PORT, () => {
  console.log(`Sehari Indonesia dalam Angka: http://localhost:${PORT}/`);
});
