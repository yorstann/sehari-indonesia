// Sehari Indonesia dalam Angka — program penyerahan (Node 22, pustaka standar saja).
// Tugasnya: menyalin app/ dan screenshots/ dari repositori ini ke /output
// (atau ke MAKEFUN_OUTPUT_DIR di luar grader), lalu menulis dossier.json
// dengan pustaka make.fun yang sudah dibundel. Situsnya berkas statis biasa;
// tidak ada langkah build, tidak ada dependensi yang dipasang.
//
// Satu hal yang tidak boleh dilakukan: menghapus direktori output itu sendiri.
// Di dalam grader, /output adalah mount — rmSync pada direktorinya melempar
// EBUSY, Node keluar dengan kode 1, dan run_completes gagal. Karena itu
// program ini hanya membuat direktorinya dan membersihkan ISI-nya.

import {
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Batas yang dipakai pustaka dossier; dijaga tetap sama dengan aturan bounty.
const DOSSIER_OPTS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

const SHOT_EXT = /\.(png|jpe?g)$/i;

function formatUkuran(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KiB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MiB`;
}

// Siapkan direktori keluaran kosong: buat kalau belum ada, lalu buang isinya.
function siapkanKeluaran(dir) {
  mkdirSync(dir, { recursive: true });
  for (const nama of readdirSync(dir)) {
    rmSync(join(dir, nama), { recursive: true, force: true });
  }
}

function wajibAda(path, keterangan) {
  if (!existsSync(path)) throw new Error(`tidak ada ${keterangan}: ${path}`);
}

// Salin satu direktori sumber ke dalam keluaran, setelah memastikan ia ada.
function salinBerkas(nama) {
  const asal = join(root, nama);
  wajibAda(asal, `direktori ${nama}`);
  cpSync(asal, join(target, nama), { recursive: true });
}

// Gate mensyaratkan berkas biasa saja — tidak ada symlink di app/ maupun
// screenshots/. Periksa hasil salinan secara rekursif sebelum dossier ditulis.
function tanpaSymlink(dir) {
  for (const nama of readdirSync(dir)) {
    const path = join(dir, nama);
    if (lstatSync(path).isSymbolicLink()) {
      throw new Error(`symlink tidak diizinkan: ${path}`);
    }
    if (lstatSync(path).isDirectory()) tanpaSymlink(path);
  }
}

// Periksa hasil salinan sebelum dossier ditulis: index.html harus ada,
// tangkapan layar harus 3 atau 4 berkas dan masing-masing di bawah batas,
// supaya kegagalan ketahuan di sini, bukan di gate.
function periksaHasil() {
  tanpaSymlink(join(target, "app"));
  tanpaSymlink(join(target, "screenshots"));
  const isiApp = readdirSync(join(target, "app"));
  if (!isiApp.includes("index.html")) {
    throw new Error("app/index.html tidak ada di keluaran");
  }
  const tangkapan = readdirSync(join(target, "screenshots")).filter((n) =>
    SHOT_EXT.test(n),
  );
  if (tangkapan.length < 3 || tangkapan.length > 4) {
    throw new Error(
      `butuh 3 atau 4 tangkapan layar, ketemu ${tangkapan.length}`,
    );
  }
  for (const nama of tangkapan) {
    const ukuran = statSync(join(target, "screenshots", nama)).size;
    if (ukuran > DOSSIER_OPTS.screenshots.max_bytes) {
      throw new Error(
        `tangkapan layar ${nama} terlalu besar: ${formatUkuran(ukuran)}`,
      );
    }
  }
  return { berkasApp: isiApp.length, tangkapan: tangkapan.length };
}

siapkanKeluaran(target);
salinBerkas("app");
salinBerkas("screenshots");

const hasil = periksaHasil();
const dossierPath = join(target, "dossier.json");
writeFileSync(dossierPath, buildDossier(target, DOSSIER_OPTS));
const ukuranDossier = statSync(dossierPath).size;
if (ukuranDossier > 1572864) {
  throw new Error(`dossier.json terlalu besar: ${formatUkuran(ukuranDossier)}`);
}

console.log(`dossier ditulis: ${dossierPath} (${formatUkuran(ukuranDossier)})`);
console.log(`app disalin: ${hasil.berkasApp} berkas, ${hasil.tangkapan} tangkapan layar`);
