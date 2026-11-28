# Sehari Indonesia dalam Angka

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/yorstann/sehari-indonesia/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/yorstann/sehari-indonesia/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Statistik nasional Indonesia dibaca lewat 24 jam: dari dini hari sampai tengah malam,
setiap bagian hari menampilkan angka-angka besar yang bersumber — PDB, ekspor-impor,
penduduk, kemiskinan, IPM — semuanya dari BPS, SUPAS 2025, dan SSGI 2024 (Kemenkes).

## Yang bisa dilakukan pengunjung

- **Geser jam** pada garis waktu 24 jam (atau klik kartu bagian hari) untuk melihat apa yang
  terjadi di dini hari, pagi, siang, sore, malam, dan tengah malam — lengkap dengan
  rata-rata per jam yang dihitung dari total tahunan dan selalu diberi label.
- **Tebak Angka** — kuis 5 soal dengan penjelasan dan sumber di setiap jawaban.
- **Pustaka** — enam bab (penduduk, ekonomi, harga & daya beli, pekerjaan & kemiskinan,
  manusia, satu dekade) dengan grafik canvas buatan tangan dan kotak "Artinya".
- **Penjelajah provinsi** — cari, urutkan, dan bandingkan 38 provinsi (angka estimasi),
  lengkap dengan detail per provinsi dan grafik 10 teratas.
- **Metode & Sumber** — dari mana tiap angka berasal, bagaimana rata-rata dihitung,
  dan cara mengutipnya.

## Menjalankan

```bash
node serve.ts
```

Lalu buka http://localhost:8080/.

## Build dossier

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
