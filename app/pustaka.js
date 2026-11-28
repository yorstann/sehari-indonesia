// pustaka.js — Enam bab Pustaka: tiap bab punya grafik canvas, angka kunci,
// dan kotak "Artinya". Grafik digambar ulang saat jendela diubah ukurannya.

import {
  PULAU, UMUR, LANSIA_60PLUS_PERSEN, PDB_TUMBUH, SEKTOR, INFLASI,
  KEMISKINAN, PENGANGGURAN, IPM_SERIES, STUNTING_SERIES, DEKADE, TOTAL_TAHUNAN,
} from "./angka.js";
import { gambarGaris, gambarGarisGanda, gambarBatang } from "./grafik.js";
import { id } from "./hari.js";

function angkaKunci(angka) {
  return `<div class="angka-kunci">${angka
    .map((a) => `<div class="kunci"><p class="kunci-nilai">${a.nilai}</p><p class="kunci-label">${a.label}</p><p class="sumber-mini">${a.sumber}</p></div>`)
    .join("")}</div>`;
}

function bab(judul, nomor, isiHtml, artinya, sumber) {
  const el = document.createElement("article");
  el.className = "bab";
  el.innerHTML = `
    <header class="bab-kepala"><span class="bab-nomor">Bab ${nomor}</span><h3>${judul}</h3></header>
    ${isiHtml}
    <aside class="artinya"><strong>Artinya:</strong> ${artinya}</aside>
    <p class="sumber-bab">Sumber: ${sumber}</p>`;
  return el;
}

function seriDari(deret) {
  return deret.map((d) => ({ label: d.tahun, nilai: d.nilai, estimasi: !!d.estimasi }));
}

export function renderPustaka(wadah) {
  const daftar = [];

  // Bab 1 — Penduduk
  daftar.push(bab(
    "Penduduk",
    1,
    `${angkaKunci([
      { nilai: `${id(TOTAL_TAHUNAN.pendudukJuta, 1)} juta`, label: "Penduduk Indonesia", sumber: "SUPAS 2025" },
      { nilai: `${id(TOTAL_TAHUNAN.tumbuhPersenPerTahun, 2)}%/thn`, label: "Laju tumbuh penduduk", sumber: "SUPAS 2025" },
      { nilai: `${id(LANSIA_60PLUS_PERSEN, 2)}%`, label: "Penduduk berusia 60+", sumber: "SUPAS 2025" },
    ])}
    <p class="bab-teks">Lebih dari separuh penduduk tinggal di Jawa. Usia produktif (15–64 tahun) mencapai 68,9% — bonus demografi yang masih berjalan.</p>
    <h4>Penduduk per pulau (juta jiwa)</h4>
    <canvas data-grafik="pulau" role="img" aria-label="Grafik batang penduduk per pulau"></canvas>
    <h4>Struktur umur (%)</h4>
    <canvas data-grafik="umur" role="img" aria-label="Grafik batang struktur umur penduduk"></canvas>`,
    "Indonesia masih muda dan masih bertambah — setiap tahun lahir lebih banyak bayi daripada yang meninggal, sekitar 3 juta jiwa. Bonus demografi hanya berguna kalau usia produktif punya pekerjaan.",
    "SUPAS 2025 (BPS)",
  ));

  // Bab 2 — Ekonomi
  daftar.push(bab(
    "Ekonomi",
    2,
    `${angkaKunci([
      { nilai: "Rp22.139 triliun", label: "PDB 2024", sumber: "BPS 2024" },
      { nilai: "5,03%", label: "Pertumbuhan ekonomi 2024", sumber: "BPS 2024" },
      { nilai: "19,0%", label: "Industri pengolahan dari PDB", sumber: "BPS 2024" },
    ])}
    <p class="bab-teks">Ekonomi tumbuh sekitar 5% hampir setiap tahun, kecuali 2020 saat pandemi. Industri pengolahan tetap menjadi mesin terbesar.</p>
    <h4>Pertumbuhan PDB 2016–2025 (%)</h4>
    <canvas data-grafik="pdb" role="img" aria-label="Grafik garis pertumbuhan PDB"></canvas>
    <p class="catatan-grafik">Titik berongga = estimasi 2025.</p>
    <h4>Pangsa sektor terhadap PDB 2024 (%)</h4>
    <canvas data-grafik="sektor" role="img" aria-label="Grafik batang pangsa sektor PDB"></canvas>`,
    "Pertumbuhan 5% yang stabil berarti ekonomi berlipat ganda kira-kira tiap 14 tahun — tapi porsinya masih didominasi industri dan perdagangan, bukan jasa bernilai tambah tinggi.",
    "BPS 2024; 2025 estimasi",
  ));

  // Bab 3 — Harga & daya beli
  daftar.push(bab(
    "Harga & daya beli",
    3,
    `${angkaKunci([
      { nilai: "1,57%", label: "Inflasi 2024", sumber: "BPS 2024" },
      { nilai: "Rp609.160", label: "Garis kemiskinan per kapita/bulan", sumber: "BPS Mar 2025" },
      { nilai: "5,51%", label: "Inflasi 2022 — tertinggi satu dekade", sumber: "BPS 2022" },
    ])}
    <p class="bab-teks">Inflasi 2024 termasuk rendah. Garis kemiskinan Rp609.160 per bulan berarti sekitar Rp20.305 per hari untuk makan, tempat tinggal, dan kebutuhan dasar lainnya.</p>
    <h4>Inflasi 2016–2025 (%)</h4>
    <canvas data-grafik="inflasi" role="img" aria-label="Grafik garis inflasi"></canvas>
    <p class="catatan-grafik">Titik berongga = estimasi 2025.</p>`,
    "Harga naik paling cepat pada 2022 saat harga energi dunia melonjak. Sejak itu inflasi kembali jinak — daya beli yang pulih terasa langsung di pasar.",
    "BPS 2016–2025; 2025 estimasi",
  ));

  // Bab 4 — Pekerjaan & kemiskinan
  daftar.push(bab(
    "Pekerjaan & kemiskinan",
    4,
    `${angkaKunci([
      { nilai: "8,47%", label: "Penduduk miskin, Mar 2025", sumber: "BPS 2025" },
      { nilai: "23,85 juta", label: "Orang di bawah garis kemiskinan", sumber: "BPS Mar 2025" },
      { nilai: "4,91%", label: "Pengangguran terbuka, Agu 2024", sumber: "BPS 2024" },
    ])}
    <p class="bab-teks">Kemiskinan turun dari 10,86% (2016) menjadi 8,47% (2025), sempat naik saat pandemi. Pengangguran juga membaik ke 4,74% pada 2025.</p>
    <h4>Kemiskinan vs pengangguran 2016–2025 (%)</h4>
    <canvas data-grafik="kerja" role="img" aria-label="Grafik garis kemiskinan dan pengangguran"></canvas>
    <p class="catatan-grafik"><span class="legenda legenda-amber"></span> Kemiskinan &nbsp; <span class="legenda legenda-ungu"></span> Pengangguran</p>`,
    "Dua garis ini bergerak seiring: saat lapangan kerja menyempit pada 2020, kemiskinan ikut naik. Turunnya keduanya bersama-sama adalah tanda pemulihan yang merata.",
    "BPS 2016–2025",
  ));

  // Bab 5 — Manusia
  daftar.push(bab(
    "Manusia",
    5,
    `${angkaKunci([
      { nilai: "75,02", label: "IPM 2024", sumber: "BPS 2024" },
      { nilai: "74,15 tahun", label: "Umur harapan hidup", sumber: "BPS 2024" },
      { nilai: "8,85 tahun", label: "Rata-rata lama sekolah", sumber: "BPS 2024" },
    ])}
    <p class="bab-teks">IPM naik setiap tahun dari 72,81 (2020) ke 75,02 (2024). Stunting balita turun dari 24,4% (2021) ke 19,8% (2024) — tapi itu masih berarti 1 dari 5 balita.</p>
    <h4>IPM 2020–2024</h4>
    <canvas data-grafik="ipm" role="img" aria-label="Grafik garis IPM"></canvas>
    <h4>Stunting balita (%)</h4>
    <canvas data-grafik="stunting" role="img" aria-label="Grafik batang stunting balita"></canvas>`,
    "Manusia Indonesia hidup lebih lama dan bersekolah lebih lama dari satu dekade lalu. Pekerjaan rumah terbesar ada di seribu hari pertama kehidupan anak.",
    "BPS 2024; SSGI 2024 (Kemenkes)",
  ));

  // Bab 6 — Satu dekade
  daftar.push(bab(
    "Satu dekade: 2015 vs 2025",
    6,
    `<p class="bab-teks">Sepuluh tahun dalam satu tabel: penduduk bertambah setara satu negara Malaysia, kemiskinan turun, dan ekspor hampir berlipat ganda.</p>
    <table class="tabel-dekade">
      <thead><tr><th>Indikator</th><th>2015</th><th>2025</th><th>Perubahan</th><th>Sumber</th></tr></thead>
      <tbody>
        ${DEKADE.map((d) => `<tr><td>${d.indikator}</td><td>${d.dulu}</td><td>${d.kini}</td><td><strong>${d.perubahan}</strong>${d.catatan ? ` <span class="sumber-mini">${d.catatan}</span>` : ""}</td><td class="sumber-mini">${d.sumber}</td></tr>`).join("")}
      </tbody>
    </table>`,
    "Satu dekade mengubah skala Indonesia: lebih banyak orang, lebih sejahtera, dan lebih terhubung ke pasar dunia — dengan pekerjaan rumah yang sama: meratakan hasil pembangunan ke timur.",
    "BPS; SUPAS 2025 untuk penduduk",
  ));

  wadah.replaceChildren(...daftar);
  gambarSemua(wadah);
  return () => gambarSemua(wadah);
}

function gambarSemua(wadah) {
  const cari = (nama) => wadah.querySelector(`canvas[data-grafik="${nama}"]`);
  const c = (nama) => { const el = cari(nama); return el; };
  if (c("pulau")) gambarBatang(c("pulau"), PULAU.map((p) => ({ label: p.nama, nilai: p.jiwa })), { satuan: " jt", tinggi: 240 });
  if (c("umur")) gambarBatang(c("umur"), UMUR.map((u) => ({ label: u.kelompok, nilai: u.persen })), { satuan: "%", tinggi: 220 });
  if (c("pdb")) gambarGaris(c("pdb"), seriDari(PDB_TUMBUH), { satuan: "%", tinggi: 220 });
  if (c("sektor")) gambarBatang(c("sektor"), SEKTOR.map((s) => ({ label: s.nama, nilai: s.persen })), { satuan: "%", tinggi: 300, potongLabel: 12 });
  if (c("inflasi")) gambarGaris(c("inflasi"), seriDari(INFLASI), { satuan: "%", tinggi: 220 });
  if (c("kerja")) gambarGarisGanda(c("kerja"), seriDari(KEMISKINAN), seriDari(PENGANGGURAN), { satuan: "%", tinggi: 240 });
  if (c("ipm")) gambarGaris(c("ipm"), seriDari(IPM_SERIES), { satuan: "", tinggi: 200 });
  if (c("stunting")) gambarBatang(c("stunting"), STUNTING_SERIES.map((s) => ({ label: String(s.tahun), nilai: s.nilai })), { satuan: "%", tinggi: 220 });
}
