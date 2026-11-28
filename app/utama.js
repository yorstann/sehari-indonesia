// utama.js — Boot aplikasi: scrubber jam, kartu bagian hari, routing hash,
// hook staging (?jam=H dan ?kuis=selesai), dan gambar ulang grafik saat resize.

import { BAGIAN_HARI, bagianUntukJam, kartuBagian, CATATAN_RUMUS, id } from "./hari.js";
import { TOTAL_TAHUNAN } from "./angka.js";
import { renderPustaka } from "./pustaka.js";
import { renderProvinsi } from "./provinsi.js";
import { renderKuis } from "./kuis.js";

const params = new URLSearchParams(window.location.search);
let jam = 9; // jam awal: pagi, saat negeri mulai bergerak
const jamDariUrl = Number(params.get("jam"));
if (Number.isInteger(jamDariUrl) && jamDariUrl >= 0 && jamDariUrl <= 23) jam = jamDariUrl;

const garisJam = document.querySelector("#garis-jam");
const scrubber = document.querySelector("#scrubber-jam");
const labelJam = document.querySelector("#label-jam");
const wadahKartu = document.querySelector("#kartu-hari");
const pustakaWadah = document.querySelector("#daftar-bab");
const provinsiWadah = document.querySelector("#penjelajah-provinsi");
const kuisWadah = document.querySelector("#wadah-kuis");

function jamTeks(h) {
  return `${String(h).padStart(2, "0")}.00`;
}

// Garis waktu 24 jam: 24 centang + penanda posisi jam aktif.
function bangunGarisWaktu() {
  garisJam.innerHTML = "";
  for (let h = 0; h < 24; h++) {
    const centang = document.createElement("button");
    centang.className = "centang-jam";
    centang.type = "button";
    centang.dataset.jam = String(h);
    centang.setAttribute("aria-label", `Pukul ${jamTeks(h)}`);
    centang.textContent = h % 3 === 0 ? String(h).padStart(2, "0") : "";
    centang.addEventListener("click", () => aturJam(h));
    garisJam.appendChild(centang);
  }
}

function aturJam(h) {
  jam = h;
  scrubber.value = String(h);
  const bagian = bagianUntukJam(h);
  labelJam.textContent = `Jam ${jamTeks(h)} — ${bagian.nama} (${bagian.jam} WIB): ${bagian.suasana}`;
  garisJam.querySelectorAll(".centang-jam").forEach((el) => {
    el.classList.toggle("aktif", Number(el.dataset.jam) === h);
    el.classList.toggle("dalam-bagian", Number(el.dataset.jam) >= bagian.jamAwal && Number(el.dataset.jam) <= bagian.jamAkhir);
  });
  wadahKartu.querySelectorAll(".kartu-hari").forEach((el) => {
    el.classList.toggle("aktif", el.dataset.bagian === bagian.id);
  });
}

function bangunKartu() {
  wadahKartu.innerHTML = "";
  BAGIAN_HARI.forEach((bagian) => {
    const kartu = kartuBagian(bagian, bagian.id === bagianUntukJam(jam).id);
    const pilih = () => aturJam(bagian.jamAwal);
    kartu.addEventListener("click", pilih);
    kartu.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pilih(); }
    });
    wadahKartu.appendChild(kartu);
  });
}

// Angka hero dihitung dari total tahunan (bukan angka mati).
function isiHero() {
  document.querySelector("#hero-pdb").textContent = `Rp${id(TOTAL_TAHUNAN.pdbTriliunRp)} triliun`;
  document.querySelector("#hero-penduduk").textContent = `${id(TOTAL_TAHUNAN.pendudukJuta, 1)} juta jiwa`;
  document.querySelector("#hero-miskin").textContent = `${id(TOTAL_TAHUNAN.miskinPersen, 2)}%`;
  document.querySelector("#hero-ipm").textContent = id(TOTAL_TAHUNAN.ipm, 2);
  document.querySelector("#catatan-rumus").textContent = CATATAN_RUMUS.trim();
}

// Routing hash: gulir ke bagian yang dituju, saat muat dan saat hash berubah.
function keHash() {
  const target = document.querySelector(window.location.hash || "#hari");
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
}
window.addEventListener("hashchange", keHash);

bangunGarisWaktu();
bangunKartu();
isiHero();
scrubber.addEventListener("input", (e) => aturJam(Number(e.target.value)));
aturJam(jam);

const gambarUlangPustaka = renderPustaka(pustakaWadah);
const gambarUlangProvinsi = renderProvinsi(provinsiWadah);
const kuis = renderKuis(kuisWadah);

// Hook staging: ?kuis=selesai — jawab 4 dari 5 soal dengan benar lewat logika
// kuis yang sebenarnya (soal 2 dijawab salah), lalu tampilkan skor.
if (params.get("kuis") === "selesai") {
  kuis.jawab(0, 1); // benar
  kuis.jawab(1, 1); // salah (jawaban benar: 0)
  kuis.jawab(2, 0); // benar
  kuis.jawab(3, 0); // benar
  kuis.jawab(4, 0); // benar
}

let timerResize = null;
window.addEventListener("resize", () => {
  clearTimeout(timerResize);
  timerResize = setTimeout(() => {
    gambarUlangPustaka();
    gambarUlangProvinsi();
  }, 200);
});

// Hash dari URL saat muat (setelah render, supaya target sudah ada).
if (window.location.hash) keHash();
