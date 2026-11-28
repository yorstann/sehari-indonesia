// angka.js — Semua angka situs ini, dalam bentuk yang direstrukturisasi sendiri.
// Setiap angka adalah fakta dengan sumber + tahun. Tidak ada angka karangan.
// Nilai turunan (per jam / per hari) dihitung di hari.js dari total tahunan di sini.

export const SUMBER = {
  bps: "BPS",
  bps2024: "BPS 2024",
  bps2025: "BPS 2025",
  supas2025: "SUPAS 2025",
  ssgi2024: "SSGI 2024, Kemenkes",
  bi: "Bank Indonesia",
  kemenkes: "Kemenkes",
};

// Total tahunan (angka dasar). Satuan dicatat di tiap entri.
export const TOTAL_TAHUNAN = {
  pdbTriliunRp: 22139, // Rp triliun, 2024, BPS
  eksporMiliarUsd: 264.7, // US$ miliar, 2024, BPS
  imporMiliarUsd: 233.7, // US$ miliar, 2024, BPS
  surplusMiliarUsd: 31.0, // US$ miliar, 2024, BPS
  pendudukJuta: 284.7, // juta jiwa, SUPAS 2025
  tumbuhPersenPerTahun: 1.08, // %/tahun
  tambahJiwaPerTahun: 3000000, // jiwa/tahun (sekitar)
  garisMiskinRpPerBulan: 609160, // Rp/kapita/bulan, Mar 2025, BPS
  pdbKapitaUsd: 4900, // US$, 2024, BPS
  miskinPersen: 8.47, // %, Mar 2025, BPS
  miskinJutaJiwa: 23.85, // juta orang, Mar 2025, BPS
  pengangguranPersen: 4.91, // %, Agu 2024, BPS
  ipm: 75.02, // 2024, BPS
  umurHarapanHidup: 74.15, // tahun
  lamaSekolah: 8.85, // tahun
  inflasiPersen: 1.57, // %, 2024, BPS
  stuntingPersen: 19.8, // %, SSGI 2024
};

// Sebaran penduduk per pulau (SUPAS 2025, juta jiwa + persen).
export const PULAU = [
  { nama: "Jawa", jiwa: 158.4, persen: 55.65 },
  { nama: "Sumatera", jiwa: 61.4, persen: 21.6 },
  { nama: "Sulawesi", jiwa: 20.4, persen: 7.2 },
  { nama: "Kalimantan", jiwa: 17.5, persen: 6.1 },
  { nama: "Bali & Nusa Tenggara", jiwa: 15.2, persen: 5.3 },
  { nama: "Maluku & Papua", jiwa: 11.8, persen: 4.1 },
];

// Struktur umur (SUPAS 2025, %).
export const UMUR = [
  { kelompok: "0–14 tahun", persen: 23.4 },
  { kelompok: "15–64 tahun", persen: 68.9 },
  { kelompok: "65+ tahun", persen: 7.7 },
];
export const LANSIA_60PLUS_PERSEN = 11.97; // penduduk 60+ mencapai 11,97% (SUPAS 2025)

// Pertumbuhan PDB 2016–2025 (%, BPS; 2025 estimasi).
export const PDB_TUMBUH = [
  { tahun: 2016, nilai: 5.03 },
  { tahun: 2017, nilai: 5.07 },
  { tahun: 2018, nilai: 5.17 },
  { tahun: 2019, nilai: 5.02 },
  { tahun: 2020, nilai: -2.07 },
  { tahun: 2021, nilai: 3.7 },
  { tahun: 2022, nilai: 5.31 },
  { tahun: 2023, nilai: 5.05 },
  { tahun: 2024, nilai: 5.03 },
  { tahun: 2025, nilai: 5.1, estimasi: true },
];

// Pangsa sektor terhadap PDB 2024 (%, BPS).
export const SEKTOR = [
  { nama: "Industri pengolahan", persen: 19.0 },
  { nama: "Perdagangan", persen: 13.0 },
  { nama: "Pertanian, kehutanan, perikanan", persen: 12.5 },
  { nama: "Konstruksi", persen: 9.9 },
  { nama: "Pertambangan", persen: 8.7 },
  { nama: "Administrasi & pertahanan", persen: 7.6 },
  { nama: "Transportasi & pergudangan", persen: 6.0 },
  { nama: "Informasi & komunikasi", persen: 4.4 },
  { nama: "Jasa keuangan", persen: 4.3 },
  { nama: "Pendidikan", persen: 3.3 },
  { nama: "Real estat", persen: 2.8 },
  { nama: "Akomodasi & makan minum", persen: 2.6 },
  { nama: "Jasa perusahaan", persen: 1.9 },
  { nama: "Kesehatan", persen: 1.3 },
  { nama: "Listrik & gas", persen: 1.1 },
  { nama: "Lainnya", persen: 1.6 },
];

// Inflasi 2016–2025 (%, BPS; 2025 estimasi).
export const INFLASI = [
  { tahun: 2016, nilai: 3.02 },
  { tahun: 2017, nilai: 3.61 },
  { tahun: 2018, nilai: 3.13 },
  { tahun: 2019, nilai: 2.72 },
  { tahun: 2020, nilai: 1.68 },
  { tahun: 2021, nilai: 1.87 },
  { tahun: 2022, nilai: 5.51 },
  { tahun: 2023, nilai: 2.61 },
  { tahun: 2024, nilai: 1.57 },
  { tahun: 2025, nilai: 1.9, estimasi: true },
];

// Kemiskinan 2016–2025 (%, BPS) dan pengangguran terbuka (%, BPS).
export const KEMISKINAN = [
  { tahun: 2016, nilai: 10.86 },
  { tahun: 2017, nilai: 10.64 },
  { tahun: 2018, nilai: 9.82 },
  { tahun: 2019, nilai: 9.41 },
  { tahun: 2020, nilai: 9.78 },
  { tahun: 2021, nilai: 10.14 },
  { tahun: 2022, nilai: 9.54 },
  { tahun: 2023, nilai: 9.36 },
  { tahun: 2024, nilai: 9.03 },
  { tahun: 2025, nilai: 8.47 },
];
export const PENGANGGURAN = [
  { tahun: 2016, nilai: 5.61 },
  { tahun: 2017, nilai: 5.5 },
  { tahun: 2018, nilai: 5.34 },
  { tahun: 2019, nilai: 5.23 },
  { tahun: 2020, nilai: 7.07 },
  { tahun: 2021, nilai: 6.49 },
  { tahun: 2022, nilai: 5.86 },
  { tahun: 2023, nilai: 5.32 },
  { tahun: 2024, nilai: 4.91 },
  { tahun: 2025, nilai: 4.74 },
];

// IPM 2020–2024 (BPS) dan stunting balita (SSGI, Kemenkes).
export const IPM_SERIES = [
  { tahun: 2020, nilai: 72.81 },
  { tahun: 2021, nilai: 73.16 },
  { tahun: 2022, nilai: 73.77 },
  { tahun: 2023, nilai: 74.39 },
  { tahun: 2024, nilai: 75.02 },
];
export const STUNTING_SERIES = [
  { tahun: 2021, nilai: 24.4 },
  { tahun: 2022, nilai: 21.6 },
  { tahun: 2023, nilai: 21.5 },
  { tahun: 2024, nilai: 19.8 },
];

// Satu dekade: 2015 vs 2025 (sumber per baris).
export const DEKADE = [
  { indikator: "Penduduk", dulu: "255,6 jt", kini: "284,7 jt", perubahan: "+29,1 jt", catatan: "setara penduduk Malaysia", sumber: "BPS, SUPAS 2025" },
  { indikator: "Kemiskinan", dulu: "11,13%", kini: "8,47%", perubahan: "−2,66 poin", catatan: "", sumber: "BPS" },
  { indikator: "IPM", dulu: "69,55", kini: "75,02", perubahan: "+5,47", catatan: "", sumber: "BPS" },
  { indikator: "PDB per kapita", dulu: "US$3.368", kini: "US$4.900", perubahan: "+45%", catatan: "", sumber: "BPS" },
  { indikator: "Pengangguran", dulu: "6,18%", kini: "4,74%", perubahan: "−1,44 poin", catatan: "", sumber: "BPS" },
  { indikator: "Ekspor", dulu: "US$150,4 M", kini: "US$264,7 M", perubahan: "+76%", catatan: "", sumber: "BPS" },
];

// 38 provinsi. SEMUA angka adalah ESTIMASI (dibulatkan).
// jiwa: juta jiwa 2025; pdrbKapita: Rp juta 2024; ipm: 2024; miskin: % Mar 2025.
export const PROVINSI = [
  { nama: "Aceh", jiwa: 5.6, pdrbKapita: 55, ipm: 75.2, miskin: 14.0 },
  { nama: "Sumatera Utara", jiwa: 16.0, pdrbKapita: 75, ipm: 75.5, miskin: 8.0 },
  { nama: "Sumatera Barat", jiwa: 6.0, pdrbKapita: 80, ipm: 76.4, miskin: 5.5 },
  { nama: "Riau", jiwa: 6.9, pdrbKapita: 150, ipm: 80.2, miskin: 6.5 },
  { nama: "Jambi", jiwa: 3.7, pdrbKapita: 95, ipm: 74.3, miskin: 7.0 },
  { nama: "Sumatera Selatan", jiwa: 9.0, pdrbKapita: 85, ipm: 74.0, miskin: 11.0 },
  { nama: "Bengkulu", jiwa: 2.1, pdrbKapita: 65, ipm: 74.0, miskin: 13.5 },
  { nama: "Lampung", jiwa: 9.4, pdrbKapita: 60, ipm: 73.9, miskin: 11.0 },
  { nama: "Kep. Bangka Belitung", jiwa: 1.6, pdrbKapita: 100, ipm: 74.8, miskin: 4.5 },
  { nama: "Kepulauan Riau", jiwa: 2.3, pdrbKapita: 170, ipm: 79.1, miskin: 5.5 },
  { nama: "DKI Jakarta", jiwa: 10.7, pdrbKapita: 340, ipm: 83.0, miskin: 4.5 },
  { nama: "Jawa Barat", jiwa: 49.9, pdrbKapita: 55, ipm: 76.0, miskin: 7.5 },
  { nama: "Jawa Tengah", jiwa: 38.4, pdrbKapita: 50, ipm: 75.9, miskin: 10.5 },
  { nama: "DI Yogyakarta", jiwa: 3.9, pdrbKapita: 55, ipm: 81.6, miskin: 10.5 },
  { nama: "Jawa Timur", jiwa: 41.8, pdrbKapita: 70, ipm: 76.1, miskin: 10.0 },
  { nama: "Banten", jiwa: 12.8, pdrbKapita: 75, ipm: 76.0, miskin: 6.5 },
  { nama: "Bali", jiwa: 4.5, pdrbKapita: 65, ipm: 79.4, miskin: 4.0 },
  { nama: "Nusa Tenggara Barat", jiwa: 5.6, pdrbKapita: 45, ipm: 73.0, miskin: 12.5 },
  { nama: "Nusa Tenggara Timur", jiwa: 5.7, pdrbKapita: 35, ipm: 71.3, miskin: 19.0 },
  { nama: "Kalimantan Barat", jiwa: 5.9, pdrbKapita: 60, ipm: 72.9, miskin: 6.5 },
  { nama: "Kalimantan Tengah", jiwa: 2.8, pdrbKapita: 85, ipm: 74.6, miskin: 5.0 },
  { nama: "Kalimantan Selatan", jiwa: 4.3, pdrbKapita: 70, ipm: 74.5, miskin: 4.5 },
  { nama: "Kalimantan Timur", jiwa: 4.0, pdrbKapita: 280, ipm: 79.9, miskin: 6.0 },
  { nama: "Kalimantan Utara", jiwa: 0.7, pdrbKapita: 190, ipm: 76.5, miskin: 6.5 },
  { nama: "Sulawesi Utara", jiwa: 2.8, pdrbKapita: 75, ipm: 75.3, miskin: 7.0 },
  { nama: "Sulawesi Tengah", jiwa: 3.2, pdrbKapita: 90, ipm: 73.8, miskin: 12.0 },
  { nama: "Sulawesi Selatan", jiwa: 9.4, pdrbKapita: 75, ipm: 75.8, miskin: 8.5 },
  { nama: "Sulawesi Tenggara", jiwa: 2.9, pdrbKapita: 85, ipm: 75.0, miskin: 11.0 },
  { nama: "Gorontalo", jiwa: 1.2, pdrbKapita: 50, ipm: 73.6, miskin: 14.5 },
  { nama: "Sulawesi Barat", jiwa: 1.6, pdrbKapita: 55, ipm: 72.6, miskin: 11.5 },
  { nama: "Maluku", jiwa: 2.0, pdrbKapita: 45, ipm: 73.8, miskin: 16.0 },
  { nama: "Maluku Utara", jiwa: 1.5, pdrbKapita: 55, ipm: 73.2, miskin: 6.0 },
  { nama: "Papua Barat", jiwa: 0.6, pdrbKapita: 120, ipm: 71.0, miskin: 20.0 },
  { nama: "Papua Barat Daya", jiwa: 0.7, pdrbKapita: 110, ipm: 70.5, miskin: 18.0 },
  { nama: "Papua", jiwa: 1.2, pdrbKapita: 75, ipm: 68.5, miskin: 22.0 },
  { nama: "Papua Tengah", jiwa: 1.4, pdrbKapita: 60, ipm: 66.5, miskin: 28.0 },
  { nama: "Papua Pegunungan", jiwa: 1.5, pdrbKapita: 40, ipm: 63.5, miskin: 33.0 },
  { nama: "Papua Selatan", jiwa: 0.6, pdrbKapita: 55, ipm: 67.5, miskin: 21.0 },
];
