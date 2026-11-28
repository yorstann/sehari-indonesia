// grafik.js — Pembantu grafik canvas buatan tangan (tanpa pustaka grafik).
// Garis dan batang digambar langsung dengan Canvas 2D. Titik estimasi digambar
// berongga (hollow) agar pembaca tahu itu perkiraan, bukan angka final.

const WARNA = {
  garis: "#F5B544",
  garis2: "#7C6FF0",
  batang: "#7C6FF0",
  batang2: "#F5B544",
  grid: "rgba(237, 239, 247, 0.12)",
  teks: "#9AA3C7",
  teksTerang: "#EDEFF7",
};

function siapkanCanvas(canvas, tinggiCss) {
  const dpr = window.devicePixelRatio || 1;
  const lebar = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(lebar * dpr);
  canvas.height = Math.round(tinggiCss * dpr);
  canvas.style.height = `${tinggiCss}px`;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  return { ctx, lebar, tinggi: tinggiCss };
}

function sumbuY(ctx, area, min, maks, satuan) {
  ctx.strokeStyle = WARNA.grid;
  ctx.fillStyle = WARNA.teks;
  ctx.font = "11px system-ui, sans-serif";
  ctx.textAlign = "right";
  for (let i = 0; i <= 4; i++) {
    const nilai = min + ((maks - min) * i) / 4;
    const y = area.bawah - ((area.bawah - area.atas) * i) / 4;
    ctx.beginPath();
    ctx.moveTo(area.kiri, y);
    ctx.lineTo(area.kanan, y);
    ctx.stroke();
    ctx.fillText(nilai.toLocaleString("id-ID", { maximumFractionDigits: 2 }) + satuan, area.kiri - 6, y + 4);
  }
}

function labelX(ctx, area, label, i, jumlah) {
  ctx.fillStyle = WARNA.teks;
  ctx.font = "11px system-ui, sans-serif";
  ctx.textAlign = "center";
  const x = area.kiri + ((area.kanan - area.kiri) * i) / Math.max(jumlah - 1, 1);
  ctx.fillText(String(label), x, area.bawah + 16);
}

// Grafik garis satu seri. `seri`: [{label, nilai, estimasi?}]
export function gambarGaris(canvas, seri, { satuan = "", tinggi = 220, warna = WARNA.garis } = {}) {
  const { ctx, lebar, tinggi: t } = siapkanCanvas(canvas, tinggi);
  const area = { kiri: 52, kanan: lebar - 14, atas: 14, bawah: t - 30 };
  const nilai = seri.map((s) => s.nilai);
  let min = Math.min(...nilai);
  let maks = Math.max(...nilai);
  if (min === maks) { min -= 1; maks += 1; }
  const pad = (maks - min) * 0.15;
  min -= pad;
  maks += pad;
  sumbuY(ctx, area, min, maks, satuan);
  const titik = seri.map((s, i) => ({
    x: area.kiri + ((area.kanan - area.kiri) * i) / Math.max(seri.length - 1, 1),
    y: area.bawah - ((s.nilai - min) / (maks - min)) * (area.bawah - area.atas),
    s,
  }));
  ctx.strokeStyle = warna;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  titik.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();
  titik.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
    if (p.s.estimasi) {
      ctx.fillStyle = "#0B1026";
      ctx.fill();
      ctx.strokeStyle = warna;
      ctx.lineWidth = 2;
      ctx.stroke();
    } else {
      ctx.fillStyle = warna;
      ctx.fill();
    }
    labelX(ctx, area, p.s.label, titik.indexOf(p), seri.length);
  });
  // Nilai terakhir ditulis di ujung garis.
  const akhir = titik[titik.length - 1];
  ctx.fillStyle = WARNA.teksTerang;
  ctx.font = "bold 12px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(akhir.s.nilai.toLocaleString("id-ID", { maximumFractionDigits: 2 }) + satuan, akhir.x - 8, akhir.y - 10);
}

// Grafik garis dua seri (mis. kemiskinan vs pengangguran).
export function gambarGarisGanda(canvas, seriA, seriB, { satuan = "", tinggi = 220 } = {}) {
  const { ctx, lebar, tinggi: t } = siapkanCanvas(canvas, tinggi);
  const area = { kiri: 52, kanan: lebar - 14, atas: 14, bawah: t - 30 };
  const semua = [...seriA.map((s) => s.nilai), ...seriB.map((s) => s.nilai)];
  let min = Math.min(...semua);
  let maks = Math.max(...semua);
  const pad = (maks - min) * 0.15;
  min -= pad;
  maks += pad;
  sumbuY(ctx, area, min, maks, satuan);
  for (const [seri, warna] of [[seriA, WARNA.garis], [seriB, WARNA.garis2]]) {
    const titik = seri.map((s, i) => ({
      x: area.kiri + ((area.kanan - area.kiri) * i) / Math.max(seri.length - 1, 1),
      y: area.bawah - ((s.nilai - min) / (maks - min)) * (area.bawah - area.atas),
    }));
    ctx.strokeStyle = warna;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    titik.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.stroke();
    titik.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = warna;
      ctx.fill();
    });
  }
  seriA.forEach((s, i) => labelX(ctx, area, s.label, i, seriA.length));
}

// Grafik batang. `data`: [{label, nilai, warna?}]; label panjang dipotong.
export function gambarBatang(canvas, data, { satuan = "", tinggi = 260, potongLabel = 14 } = {}) {
  const { ctx, lebar, tinggi: t } = siapkanCanvas(canvas, tinggi);
  const area = { kiri: 52, kanan: lebar - 14, atas: 14, bawah: t - 30 };
  const maks = Math.max(...data.map((d) => d.nilai)) * 1.1;
  sumbuY(ctx, area, 0, maks, satuan);
  const slot = (area.kanan - area.kiri) / data.length;
  const lebarBatang = Math.min(slot * 0.62, 46);
  data.forEach((d, i) => {
    const h = ((d.nilai / maks) * (area.bawah - area.atas));
    const x = area.kiri + slot * i + (slot - lebarBatang) / 2;
    const y = area.bawah - h;
    ctx.fillStyle = d.warna || (i % 2 === 0 ? WARNA.batang : WARNA.batang2);
    ctx.beginPath();
    ctx.roundRect(x, y, lebarBatang, h, [4, 4, 0, 0]);
    ctx.fill();
    ctx.fillStyle = WARNA.teksTerang;
    ctx.font = "bold 11px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(d.nilai.toLocaleString("id-ID", { maximumFractionDigits: 1 }) + satuan, x + lebarBatang / 2, y - 6);
    ctx.fillStyle = WARNA.teks;
    ctx.font = "11px system-ui, sans-serif";
    const label = d.label.length > potongLabel ? d.label.slice(0, potongLabel - 1) + "…" : d.label;
    ctx.fillText(label, x + lebarBatang / 2, area.bawah + 16);
  });
}
