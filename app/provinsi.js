// provinsi.js — Penjelajah 38 provinsi: cari, urutkan, detail, bandingkan.
// SEMUA angka provinsi adalah ESTIMASI (dibulatkan) — label itu tampil di
// mana-mana angka provinsi muncul.

import { PROVINSI, TOTAL_TAHUNAN } from "./angka.js";
import { gambarBatang } from "./grafik.js";
import { id } from "./hari.js";

const KOLOM = [
  { kunci: "nama", label: "Provinsi" },
  { kunci: "jiwa", label: "Penduduk (juta, estimasi)" },
  { kunci: "pdrbKapita", label: "PDRB per kapita (Rp juta, estimasi)" },
  { kunci: "ipm", label: "IPM (estimasi)" },
  { kunci: "miskin", label: "Kemiskinan % (estimasi)" },
];

const LABEL_METRIK = {
  jiwa: "Penduduk (juta jiwa)",
  pdrbKapita: "PDRB per kapita (Rp juta)",
  ipm: "IPM",
  miskin: "Kemiskinan (%)",
};

let urutKunci = "jiwa";
let urutNaik = false;
let cari = "";
let dipilih = new Set(); // nama provinsi yang dicentang untuk dibandingkan (maks 2)
let detailNama = null;

function banding(a, b, kunci) {
  if (kunci === "nama") return a.nama.localeCompare(b.nama, "id");
  return a[kunci] - b[kunci];
}

function daftarTersaring() {
  const q = cari.trim().toLowerCase();
  const hasil = PROVINSI.filter((p) => !q || p.nama.toLowerCase().includes(q));
  hasil.sort((a, b) => (urutNaik ? 1 : -1) * banding(a, b, urutKunci));
  return hasil;
}

function selisihIpm(ipm) {
  const d = ipm - TOTAL_TAHUNAN.ipm;
  return `${d >= 0 ? "+" : ""}${id(d, 1)} dari IPM nasional ${id(TOTAL_TAHUNAN.ipm, 2)}`;
}

function selisihMiskin(miskin) {
  const d = miskin - TOTAL_TAHUNAN.miskinPersen;
  return `${d >= 0 ? "+" : ""}${id(d, 2)} poin dari kemiskinan nasional ${id(TOTAL_TAHUNAN.miskinPersen, 2)}%`;
}

export function renderProvinsi(wadah) {
  wadah.innerHTML = `
    <p class="catatan-estimasi">Semua angka provinsi di bawah ini adalah <strong>estimasi</strong> (dibulatkan) — bukan angka resmi BPS per provinsi.</p>
    <div class="provinsi-kontrol">
      <label class="cari-label">Cari provinsi
        <input type="search" id="cari-provinsi" placeholder="Contoh: Jawa, Papua, Bali…" autocomplete="off">
      </label>
      <p class="petunjuk">Klik judul kolom untuk mengurutkan. Klik baris untuk detail. Centang dua provinsi untuk membandingkan.</p>
    </div>
    <div class="provinsi-tabel-bungkus">
      <table class="tabel-provinsi">
        <thead><tr>
          <th class="kolom-centang" aria-label="Pilih untuk dibandingkan"></th>
          ${KOLOM.map((k) => `<th><button class="tombol-urut" data-kolom="${k.kunci}">${k.label}<span class="panah" data-panah="${k.kunci}"></span></button></th>`).join("")}
        </tr></thead>
        <tbody id="badan-provinsi"></tbody>
      </table>
    </div>
    <p id="hitung-provinsi" class="hitung" aria-live="polite"></p>
    <section id="panel-banding" class="panel-banding" hidden></section>
    <section id="panel-detail" class="panel-detail" hidden></section>
    <h4 id="judul-mini">10 teratas menurut metrik terpilih</h4>
    <canvas id="grafik-mini" role="img" aria-label="Grafik batang 10 provinsi teratas"></canvas>`;

  const badan = wadah.querySelector("#badan-provinsi");
  const hitung = wadah.querySelector("#hitung-provinsi");
  const panelBanding = wadah.querySelector("#panel-banding");
  const panelDetail = wadah.querySelector("#panel-detail");
  const grafikMini = wadah.querySelector("#grafik-mini");
  const judulMini = wadah.querySelector("#judul-mini");

  wadah.querySelector("#cari-provinsi").addEventListener("input", (e) => {
    cari = e.target.value;
    gambar();
  });

  wadah.querySelectorAll(".tombol-urut").forEach((btn) => {
    btn.addEventListener("click", () => {
      const kunci = btn.dataset.kolom;
      if (urutKunci === kunci) {
        urutNaik = !urutNaik;
      } else {
        urutKunci = kunci;
        urutNaik = kunci === "nama";
      }
      gambar();
    });
  });

  function gambar() {
    const daftar = daftarTersaring();
    wadah.querySelectorAll("[data-panah]").forEach((el) => {
      el.textContent = el.dataset.panah === urutKunci ? (urutNaik ? " ▲" : " ▼") : "";
    });
    badan.replaceChildren(...daftar.map((p) => {
      const tr = document.createElement("tr");
      tr.dataset.nama = p.nama;
      if (detailNama === p.nama) tr.classList.add("baris-aktif");
      tr.innerHTML = `
        <td class="kolom-centang"><input type="checkbox" data-banding="${p.nama}" ${dipilih.has(p.nama) ? "checked" : ""} aria-label="Bandingkan ${p.nama}"></td>
        <td><strong>${p.nama}</strong></td>
        <td>${id(p.jiwa, 1)}</td>
        <td>${id(p.pdrbKapita)}</td>
        <td>${id(p.ipm, 1)}</td>
        <td>${id(p.miskin, 1)}%</td>`;
      tr.querySelector("[data-banding]").addEventListener("click", (e) => e.stopPropagation());
      tr.querySelector("[data-banding]").addEventListener("change", (e) => {
        if (e.target.checked) {
          if (dipilih.size >= 2) {
            e.target.checked = false;
            panelBanding.hidden = false;
            panelBanding.innerHTML = `<p class="peringatan">Maksimal dua provinsi untuk dibandingkan. Hapus centang satu provinsi dulu.</p>`;
            return;
          }
          dipilih.add(p.nama);
        } else {
          dipilih.delete(p.nama);
        }
        gambarBanding();
      });
      tr.addEventListener("click", () => {
        detailNama = detailNama === p.nama ? null : p.nama;
        gambarDetail();
        gambar();
      });
      return tr;
    }));
    hitung.textContent = `Menampilkan ${daftar.length} dari 38 provinsi.`;
    gambarBanding();
    gambarDetail();
    gambarMini(daftar);
  }

  function gambarBanding() {
    if (dipilih.size < 2) {
      if (dipilih.size === 0) panelBanding.hidden = true;
      else {
        panelBanding.hidden = false;
        panelBanding.innerHTML = `<p>Provinsi dipilih: <strong>${[...dipilih].join(", ")}</strong> — centang satu provinsi lagi untuk membandingkan.</p>`;
      }
      return;
    }
    const [a, b] = [...dipilih].map((nama) => PROVINSI.find((p) => p.nama === nama));
    panelBanding.hidden = false;
    const baris = (label, kunci, format, lebihBaikRendah = false) => {
      const va = a[kunci];
      const vb = b[kunci];
      const menangA = lebihBaikRendah ? va < vb : va > vb;
      return `<tr><td>${label}</td>
        <td class="${menangA ? "menang" : ""}">${format(va)}</td>
        <td class="${!menangA && va !== vb ? "menang" : ""}">${format(vb)}</td></tr>`;
    };
    panelBanding.innerHTML = `
      <h4>Perbandingan provinsi (estimasi)</h4>
      <table class="tabel-banding">
        <thead><tr><th>Ukuran</th><th>${a.nama}</th><th>${b.nama}</th></tr></thead>
        <tbody>
          ${baris("Penduduk (juta jiwa)", "jiwa", (v) => id(v, 1))}
          ${baris("PDRB per kapita (Rp juta)", "pdrbKapita", (v) => `Rp${id(v)} jt`)}
          ${baris("IPM", "ipm", (v) => id(v, 1))}
          ${baris("Kemiskinan (%)", "miskin", (v) => `${id(v, 1)}%`, true)}
        </tbody>
      </table>
      <p class="sumber-mini">Sel yang ditandai adalah yang lebih tinggi (atau lebih rendah untuk kemiskinan). Semua angka estimasi.</p>`;
  }

  function gambarDetail() {
    if (!detailNama) {
      panelDetail.hidden = true;
      return;
    }
    const p = PROVINSI.find((x) => x.nama === detailNama);
    const pangsa = (p.jiwa / TOTAL_TAHUNAN.pendudukJuta) * 100;
    panelDetail.hidden = false;
    panelDetail.innerHTML = `
      <h4>${p.nama} <span class="tag-estimasi">estimasi</span></h4>
      <div class="detail-grid">
        <div><p class="detail-nilai">${id(p.jiwa, 1)} juta jiwa</p><p>Penduduk (estimasi 2025) — ${id(pangsa, 1)}% dari total ${id(TOTAL_TAHUNAN.pendudukJuta, 1)} juta jiwa Indonesia.</p></div>
        <div><p class="detail-nilai">Rp${id(p.pdrbKapita)} juta</p><p>PDRB per kapita (estimasi 2024).</p></div>
        <div><p class="detail-nilai">${id(p.ipm, 1)}</p><p>IPM (estimasi 2024) — ${selisihIpm(p.ipm)}.</p></div>
        <div><p class="detail-nilai">${id(p.miskin, 1)}%</p><p>Kemiskinan (estimasi Mar 2025) — ${selisihMiskin(p.miskin)}.</p></div>
      </div>
      <button class="tombol" id="tutup-detail">Tutup detail</button>`;
    panelDetail.querySelector("#tutup-detail").addEventListener("click", () => {
      detailNama = null;
      gambarDetail();
      gambar();
    });
  }

  function gambarMini(daftar) {
    const kunci = urutKunci === "nama" ? "jiwa" : urutKunci;
    judulMini.textContent = `10 teratas: ${LABEL_METRIK[kunci]} (estimasi)`;
    const atas = [...daftar].sort((a, b) => b[kunci] - a[kunci]).slice(0, 10);
    gambarBatang(grafikMini, atas.map((p) => ({ label: p.nama, nilai: p[kunci] })), {
      satuan: kunci === "miskin" || kunci === "ipm" ? "" : "",
      tinggi: 240,
      potongLabel: 12,
    });
  }

  gambar();
  return () => gambar();
}
