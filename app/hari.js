// hari.js — Matematika rata-rata turunan + enam bagian hari.
// Semua "per jam / per hari / per 4 jam" adalah rata-rata aritmetik dari total
// tahunan (total ÷ 8.760 jam, atau ÷ 365 hari). Bukan pengukuran langsung.
// Jumlah jiwa dibulatkan ke bawah: tidak ada "setengah orang".

import { TOTAL_TAHUNAN } from "./angka.js";

const JAM_SETAHUN = 8760;
const HARI_SETAHUN = 365;

// Pembulatan baku ke `des` angka di belakang koma.
function bulat(nilai, des) {
  const p = 10 ** des;
  return Math.round(nilai * p) / p;
}

// Format angka Indonesia: koma desimal, titik ribuan.
export function id(nilai, des = 0) {
  return nilai.toLocaleString("id-ID", {
    minimumFractionDigits: des,
    maximumFractionDigits: des,
  });
}

// ---- Rata-rata turunan (dihitung dari total tahunan) ----
export const TURUNAN = {
  pdbPerJam: bulat(TOTAL_TAHUNAN.pdbTriliunRp / JAM_SETAHUN, 2), // Rp triliun/jam
  pdbPer4Jam: bulat(TOTAL_TAHUNAN.pdbTriliunRp / (JAM_SETAHUN / 4), 2),
  pdbPer3Jam: bulat(TOTAL_TAHUNAN.pdbTriliunRp / (JAM_SETAHUN / 3), 2),
  eksporPerJam: bulat((TOTAL_TAHUNAN.eksporMiliarUsd * 1000) / JAM_SETAHUN, 1), // US$ juta/jam
  // Per 4 jam = rata-rata per jam (yang sudah dibulatkan) × 4 jam.
  eksporPer4Jam: bulat(bulat((TOTAL_TAHUNAN.eksporMiliarUsd * 1000) / JAM_SETAHUN, 1) * 4, 1),
  imporPerJam: bulat((TOTAL_TAHUNAN.imporMiliarUsd * 1000) / JAM_SETAHUN, 1),
  surplusPerJam: bulat((TOTAL_TAHUNAN.surplusMiliarUsd * 1000) / JAM_SETAHUN, 1),
  tambahPerHari: Math.floor(TOTAL_TAHUNAN.tambahJiwaPerTahun / HARI_SETAHUN),
  tambahPerJam: Math.floor(TOTAL_TAHUNAN.tambahJiwaPerTahun / JAM_SETAHUN),
  // Per 4 jam = pertambahan harian ÷ 6 (24 jam ÷ 4), dibulatkan ke bawah.
  tambahPer4Jam: Math.floor(TOTAL_TAHUNAN.tambahJiwaPerTahun / HARI_SETAHUN / 6),
  // Per 3 jam = pertambahan harian ÷ 8 (24 jam ÷ 3).
  tambahPer3Jam: Math.round(TOTAL_TAHUNAN.tambahJiwaPerTahun / HARI_SETAHUN / 8),
  garisMiskinPerHari: Math.round(TOTAL_TAHUNAN.garisMiskinRpPerBulan / 30),
  pdbKapitaPerHari: bulat(TOTAL_TAHUNAN.pdbKapitaUsd / HARI_SETAHUN, 1),
};

const RATA = "rata-rata dari total tahunan";

// ---- Enam bagian hari ----
export const BAGIAN_HARI = [
  {
    id: "dini",
    nama: "Dini hari",
    jam: "00–04",
    jamAwal: 0,
    jamAkhir: 4,
    suasana: "Negeri tidur, pelabuhan dan pabrik tetap jalan.",
    angka: [
      { nilai: `Rp${id(TURUNAN.pdbPer4Jam, 2)} triliun`, label: "PDB per 4 jam", sumber: "BPS 2024", turunan: true },
      { nilai: `US$${id(TURUNAN.eksporPer4Jam, 1)} juta`, label: "Ekspor per 4 jam", sumber: "BPS 2024", turunan: true },
      { nilai: `+${id(TURUNAN.tambahPer4Jam)} jiwa`, label: "Penduduk bertambah per 4 jam", sumber: "SUPAS 2025", turunan: true },
    ],
    terjadi: "Kapal kontainer berangkat dari Tanjung Priok, pabrik shift malam menyelesaikan batch terakhir, dan sekitar seribu bayi lahir sebelum subuh.",
  },
  {
    id: "pagi",
    nama: "Pagi",
    jam: "05–08",
    jamAwal: 5,
    jamAkhir: 8,
    suasana: "Pasar buka, anak sekolah berangkat, negeri mulai bergerak.",
    angka: [
      { nilai: `Rp${id(TURUNAN.pdbPerJam, 2)} triliun`, label: "PDB per jam", sumber: "BPS 2024", turunan: true },
      { nilai: `Rp${id(TURUNAN.garisMiskinPerHari)}`, label: "Garis kemiskinan per orang per hari", sumber: "BPS 2025", turunan: true },
      { nilai: `${id(TOTAL_TAHUNAN.pengangguranPersen, 2)}%`, label: "Pengangguran terbuka", sumber: "BPS Agu 2024", turunan: false },
    ],
    terjadi: "Pedagang pasar mulai berjualan, jutaan pekerja berangkat, dan satu dari dua puluh angkatan kerja masih mencari pekerjaan.",
  },
  {
    id: "siang",
    nama: "Siang",
    jam: "09–12",
    jamAwal: 9,
    jamAkhir: 12,
    suasana: "Pabrik dan kantor di putaran penuh.",
    angka: [
      { nilai: `Rp${id(TURUNAN.pdbPerJam, 2)} triliun`, label: "PDB per jam", sumber: "BPS 2024", turunan: true },
      { nilai: `US$${id(TURUNAN.eksporPerJam, 1)} juta`, label: "Ekspor per jam", sumber: "BPS 2024", turunan: true },
      { nilai: "19,0%", label: "Industri pengolahan dari PDB", sumber: "BPS 2024", turunan: false },
    ],
    terjadi: "Mesin industri pengolahan — penyumbang terbesar PDB — berputar penuh, dan kontainer ekspor terus dimuat di pelabuhan.",
  },
  {
    id: "sore",
    nama: "Sore",
    jam: "13–16",
    jamAwal: 13,
    jamAkhir: 16,
    suasana: "Toko ramai, jalanan padat, transaksi memuncak.",
    angka: [
      { nilai: "13,0%", label: "Perdagangan dari PDB", sumber: "BPS 2024", turunan: false },
      { nilai: `US$${id(TURUNAN.imporPerJam, 1)} juta`, label: "Impor per jam", sumber: "BPS 2024", turunan: true },
      { nilai: `US$${id(TURUNAN.pdbKapitaPerHari, 1)}`, label: "PDB per kapita per hari", sumber: "BPS 2024", turunan: true },
    ],
    terjadi: "Warung, mal, dan pasar daring mencatat transaksi terbanyak hari ini, sementara barang impor senilai puluhan juta dolar masuk setiap jam.",
  },
  {
    id: "malam",
    nama: "Malam",
    jam: "17–20",
    jamAwal: 17,
    jamAkhir: 20,
    suasana: "Lampu rumah menyala, keluarga berkumpul.",
    angka: [
      { nilai: `${id(TOTAL_TAHUNAN.pendudukJuta, 1)} juta jiwa`, label: "Penduduk Indonesia", sumber: "SUPAS 2025", turunan: false },
      { nilai: `${id(TOTAL_TAHUNAN.stuntingPersen, 1)}%`, label: "Balita mengalami stunting", sumber: "SSGI 2024", turunan: false },
      { nilai: `${id(TOTAL_TAHUNAN.ipm, 2)}`, label: "Indeks Pembangunan Manusia", sumber: "BPS 2024", turunan: false },
    ],
    terjadi: "Di 284,7 juta rumah dan kos, makan malam disajikan — dan satu dari lima balita masih tumbuh lebih pendek dari seharusnya.",
  },
  {
    id: "tengah",
    nama: "Tengah malam",
    jam: "21–23",
    jamAwal: 21,
    jamAkhir: 23,
    suasana: "Kota meredup, hari hampir berganti.",
    angka: [
      { nilai: `Rp${id(TURUNAN.pdbPer3Jam, 2)} triliun`, label: "PDB per 3 jam", sumber: "BPS 2024", turunan: true },
      { nilai: `+${id(TURUNAN.tambahPer3Jam)} jiwa`, label: "Penduduk bertambah per 3 jam", sumber: "SUPAS 2025", turunan: true },
      { nilai: `${id(TOTAL_TAHUNAN.inflasiPersen, 2)}%`, label: "Inflasi setahun", sumber: "BPS 2024", turunan: false },
    ],
    terjadi: "Sebelum hari berganti, negeri bertambah lebih dari seribu jiwa — dan harga-harga naik pelan, 1,57% sepanjang tahun.",
  },
];

// Bagian hari untuk sebuah jam (0–23).
export function bagianUntukJam(jam) {
  return BAGIAN_HARI.find((b) => jam >= b.jamAwal && jam <= b.jamAkhir) || BAGIAN_HARI[0];
}

// Render satu kartu bagian hari. `aktif` menandai kartu yang dipilih scrubber.
export function kartuBagian(bagian, aktif) {
  const el = document.createElement("article");
  el.className = "kartu-hari" + (aktif ? " aktif" : "");
  el.dataset.bagian = bagian.id;
  el.tabIndex = 0;
  el.setAttribute("role", "button");
  el.setAttribute("aria-label", `${bagian.nama}, pukul ${bagian.jam}`);
  el.innerHTML = `
    <p class="jam-kartu">${bagian.jam} WIB</p>
    <h3>${bagian.nama}</h3>
    <p class="suasana">${bagian.suasana}</p>
    <dl class="angka-kartu">
      ${bagian.angka
        .map(
          (a) => `
        <div class="angka-item">
          <dt>${a.label}${a.turunan ? ` <span class="tag-rata">${RATA}</span>` : ""}</dt>
          <dd>${a.nilai}</dd>
          <dd class="sumber-mini">${a.sumber}</dd>
        </div>`,
        )
        .join("")}
    </dl>
    <p class="terjadi"><strong>Apa yang terjadi:</strong> ${bagian.terjadi}</p>`;
  return el;
}

// Catatan kaki rumus rata-rata turunan.
export const CATATAN_RUMUS = `
  Rata-rata per jam = total tahunan ÷ 8.760 jam; rata-rata per hari = total tahunan ÷ 365 hari.
  Contoh: PDB Rp22.139 triliun ÷ 8.760 = Rp2,53 triliun/jam; ekspor US$264,7 miliar ÷ 8.760 =
  US$30,2 juta/jam; penduduk +3,0 juta jiwa/tahun ÷ 365 = 8.219 jiwa/hari.
  Garis kemiskinan per hari = Rp609.160 ÷ 30 hari = Rp20.305. PDB per kapita per hari =
  US$4.900 ÷ 365 = US$13,4. Semua rata-rata ini adalah pembagian aritmetik, bukan pengukuran langsung.
`;
