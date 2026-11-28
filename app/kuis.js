// kuis.js — "Tebak Angka": 5 soal pilihan ganda, skor /5, penjelasan per soal
// dengan sumber + tahun. Semua logika jawaban ada di sini; hook staging
// (?kuis=selesai) memanggil fungsi yang sama — tidak ada DOM palsu.

export const SOAL = [
  {
    tanya: "Berapa PDB Indonesia 2024?",
    pilihan: ["Rp18.500 triliun", "Rp22.139 triliun", "Rp25.400 triliun", "Rp19.800 triliun"],
    benar: 1,
    jelas: "PDB Indonesia 2024 tercatat Rp22.139 triliun. (BPS 2024)",
  },
  {
    tanya: "Berapa persen penduduk di bawah garis kemiskinan, Maret 2025?",
    pilihan: ["8,47%", "10,86%", "9,03%", "12,10%"],
    benar: 0,
    jelas: "Pada Maret 2025, 8,47% penduduk — 23,85 juta orang — hidup di bawah garis kemiskinan Rp609.160 per kapita per bulan. (BPS 2025)",
  },
  {
    tanya: "Provinsi dengan IPM tertinggi?",
    pilihan: ["DKI Jakarta", "DI Yogyakarta", "Bali", "Riau"],
    benar: 0,
    jelas: "DKI Jakarta mencatat IPM 83,0 — tertinggi di antara 38 provinsi. (BPS 2024, estimasi)",
  },
  {
    tanya: "Berapa nilai ekspor barang 2024?",
    pilihan: ["US$264,7 miliar", "US$233,7 miliar", "US$150,4 miliar", "US$310,2 miliar"],
    benar: 0,
    jelas: "Ekspor barang 2024 mencapai US$264,7 miliar, melawan impor US$233,7 miliar — surplus US$31,0 miliar. (BPS 2024)",
  },
  {
    tanya: "Berapa prevalensi stunting balita 2024?",
    pilihan: ["19,8%", "24,4%", "21,5%", "15,2%"],
    benar: 0,
    jelas: "Stunting balita turun ke 19,8% pada 2024 — masih 1 dari 5 balita. (SSGI 2024, Kemenkes)",
  },
];

function pesanSkor(skor) {
  if (skor <= 2) return "Masih perlu jalan-jalan ke BPS";
  if (skor <= 4) return "Hampir hafal angka Indonesia";
  return "Sempurna — kamu kenal negerimu";
}

export function renderKuis(wadah) {
  const dijawab = new Array(SOAL.length).fill(null); // indeks pilihan per soal, null = belum

  wadah.innerHTML = `
    <p class="kuis-intro">Lima soal, lima angka. Pilih satu jawaban per soal — penjelasan dan sumbernya langsung muncul.</p>
    <div id="daftar-soal"></div>
    <div id="hasil-kuis" class="hasil-kuis" hidden></div>
    <button class="tombol" id="ulangi-kuis" hidden>Ulangi kuis</button>`;

  const daftar = wadah.querySelector("#daftar-soal");
  const hasil = wadah.querySelector("#hasil-kuis");
  const tombolUlang = wadah.querySelector("#ulangi-kuis");

  function gambarSoal(i) {
    const soal = SOAL[i];
    const artikel = document.createElement("article");
    artikel.className = "soal";
    artikel.dataset.soal = String(i);
    artikel.innerHTML = `
      <h3><span class="soal-nomor">Soal ${i + 1}/5</span> ${soal.tanya}</h3>
      <div class="pilihan" role="radiogroup" aria-label="${soal.tanya}">
        ${soal.pilihan.map((p, j) => `
          <label class="pilihan-item">
            <input type="radio" name="soal-${i}" value="${j}" ${dijawab[i] === j ? "checked" : ""}>
            <span>${p}</span>
          </label>`).join("")}
      </div>
      <p class="penjelasan" hidden></p>`;
    artikel.querySelectorAll("input").forEach((input) => {
      input.addEventListener("change", () => jawab(i, Number(input.value)));
    });
    return artikel;
  }

  function gambarSemua() {
    daftar.replaceChildren(...SOAL.map((_, i) => gambarSoal(i)));
    // Kembalikan status jawaban yang sudah ada (mis. setelah reset parsial).
    SOAL.forEach((soal, i) => {
      if (dijawab[i] !== null) tampilkanPenjelasan(i);
    });
    perbaruiHasil();
  }

  function tampilkanPenjelasan(i) {
    const artikel = daftar.querySelector(`[data-soal="${i}"]`);
    if (!artikel) return;
    const soal = SOAL[i];
    const benar = dijawab[i] === soal.benar;
    artikel.querySelectorAll(".pilihan-item").forEach((label, j) => {
      label.classList.toggle("benar", j === soal.benar);
      label.classList.toggle("salah", j === dijawab[i] && j !== soal.benar);
      label.querySelector("input").disabled = true;
    });
    const penjelas = artikel.querySelector(".penjelasan");
    penjelas.hidden = false;
    penjelas.textContent = (benar ? "Benar. " : "Belum tepat. ") + soal.jelas;
    penjelas.classList.toggle("penjelasan-benar", benar);
  }

  function jawab(i, pilihan) {
    if (dijawab[i] !== null) return;
    dijawab[i] = pilihan;
    tampilkanPenjelasan(i);
    perbaruiHasil();
  }

  function perbaruiHasil() {
    const terjawab = dijawab.filter((d) => d !== null).length;
    if (terjawab < SOAL.length) {
      hasil.hidden = true;
      tombolUlang.hidden = true;
      return;
    }
    const skor = dijawab.filter((d, i) => d === SOAL[i].benar).length;
    hasil.hidden = false;
    tombolUlang.hidden = false;
    hasil.innerHTML = `<p class="skor-besar">${skor}/5</p><p class="skor-pesan">${pesanSkor(skor)}</p>`;
  }

  tombolUlang.addEventListener("click", () => {
    dijawab.fill(null);
    gambarSemua();
  });

  gambarSemua();

  // API untuk staging hook: menjawab lewat logika yang sama seperti klik.
  return {
    jawab,
    skor: () => dijawab.filter((d, i) => d === SOAL[i].benar).length,
    terjawab: () => dijawab.filter((d) => d !== null).length,
  };
}
