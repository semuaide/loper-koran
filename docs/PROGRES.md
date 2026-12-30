# Catatan Progres

- Game: Loper Kampung: BMX Koran Pagi
- Tahap saat ini: v1 lengkap (20 level), status **siap ditinjau**. Diperbarui 30 Desember 2026.
- Persetujuan publikasi: belum ada. Repo hanya lokal, tanpa remote.

## Keputusan pemilik
1. Game pertama: Loper Kampung: BMX Koran Pagi, sesuai urutan paket.
2. Nama karakter, nama sementara, dan pembagian prototipe/v1 memakai bawaan paket.
3. Tombol TUNGGU di Pemburu Pola: abu-abu kebiruan seperti gambar terbaru (tidak dipakai di game ini).
4. Pemilik menyetujui kelanjutan ke v1 setelah melihat preview level 1–5.
5. Sampul asli diambil dari sumber sampul dari pemilik, dan dari repo GitHub `semuaide` bila buku tidak ada di sumber tersebut.

## Sudah selesai
- Fondasi: Vite + TS + Three.js, loop tetap 60 Hz, input multisentuh, mode kidal, kualitas grafis, kurangi gerakan, simpanan `semuaide_loper_koran_v1`, audio Web Audio, hadiah buku sekali per percobaan.
- Layar: menu, peta 20 rute, persiapan, HUD, jeda, hasil menang/kalah, bengkel, koleksi buku, misi harian, pengaturan, 404, pesan error WebGL.
- 20 level di `src/data/levels.json`. Level 6–20 dibuat oleh `node scripts/buat-level.mjs`. Tiap level punya tema dan mekanik sesuai KONSEP.md.
- 8 musuh: Si Belang, Becak Pak Udin, Skater Jeki, Penjual Gorengan, Ayam Kadut, Momon, Pengendara Liar, Drone Selebaran.
- Rintangan: lubang, ramp, jemuran, lumpur, genangan listrik, angkot, palang kereta, barikade. Zona: jembatan, turunan, angin, jalur bercabang.
- 4 bos: Darto, Warsi, Bimo dan Bayu, Bos Timbul (3 fase).
- 6 peningkatan dan 4 BMX kosmetik. 6 power-up otomatis. Bantuan ringan setelah kalah 2 kali.
- 12 buku dengan sampul asli dan ringkasan ±4 menit (800–1.000 kata).
- 65 tes Vitest. Ke-20 level dimainkan berurutan di browser headless 390×844 dengan sentuhan.

## Buku dan sampul
| Rute | Buku | Asal sampul |
|---|---|---|
| 2 | Wonder (pengganti Diary of a Wimpy Kid) | sumber sampul dari pemilik |
| 4 | Matilda | sumber sampul dari pemilik |
| 5 | Laskar Pelangi | `semuaide.github.io/public/covers/217.jpg` |
| 8 | The Kite Runner | sumber sampul dari pemilik |
| 10 | The Boy Who Harnessed the Wind (pengganti The Alchemist) | sumber sampul dari pemilik |
| 13 | Atomic Habits | sumber sampul dari pemilik |
| 15 | Rich Dad Poor Dad | sumber sampul dari pemilik |
| 17 | I Am Malala (pengganti The Psychology of Money) | sumber sampul dari pemilik |
| 18 | Bumi Manusia | `semuaide.github.io/public/covers/216.jpg` |
| 20 | Ready Player One (pengganti Harry Potter) | sumber sampul dari pemilik |
| kartu | Charlotte's Web | `semuaide.github.io/public/covers/39.jpg` |
| kartu | The Hunger Games (pengganti The Little Prince) | sumber sampul dari pemilik |

Penggantian dilakukan agar koleksi lebih beragam dibanding game lain di portal dan agar sampul tersedia. Semua sampul WebP tanpa metadata. Ringkasan ditulis sendiri.

## Perbaikan sebelum rilis (30 Desember 2026)
- Bug penghitung HUD: "N/M terkirim" memakai target sebagai penyebut, padahal target selalu lebih kecil dari jumlah pelanggan (misalnya 15 dari 18 di level 20), sehingga tampil "18/15". Sekarang penyebutnya jumlah pelanggan, sama dengan layar persiapan "Kirim N dari M". Selama target belum tercapai tampil "· target N", dan setelah tercapai tampil "✓". Berlaku untuk semua level, termasuk level bos.
- Logika tidak diubah: syarat menang tetap minimal target terkirim (dan bos dikalahkan), bintang tetap dihitung dari jumlah pelanggan, hadiah tetap.
- Tombol "Kembali ke Portal" ditambahkan di menu utama, menuju https://semuaide.github.io/.
- Tes baru memastikan pengiriman tidak melebihi jumlah pelanggan dan target tercapai saat menang. Total 66 tes.
- Preview: `v1-07-bos-timbul-perbaikan.png`, `v1-08-menu-kembali-portal.png`.
- Arsip sumber untuk unggah: `/workspace/semuaide-games/loper-kampung-src.zip` (dari `git archive`).

## Belum selesai
- Persetujuan pemilik atas preview v1.
- Uji di HP sungguhan dan uji main 10 menit waktu nyata.
- Push ke `semuaide/loper-koran`, integrasi portal, dan tombol Kembali ke Portal (setelah disetujui).
- `npm run check:rilis` hanya gagal karena belum ada remote Git.
- Di luar v1: pelanggan harian spesial, mode tanpa akhir, tantangan skor mingguan.

## Keputusan kecil
- Durasi rute 6–20 sekitar 85–100 detik; level bos total sekitar 2–2,7 menit.
- Lemparan melambung: tahan LEMPAR 0,4 detik. Ketukan biasa ke balkon tidak membuang koran, hanya memberi petunjuk. Di level 8 sasarannya rumah panggung di lereng.
- Lempar berantai (level 9): lemparan tepat ke balkon memantul ke balkon berikutnya di sisi yang sama.
- Angin menggeser titik bidik emas; garis bidik ikut melengkung.
- Palang kereta dilewati dengan merunduk. Jalur bercabang: kiri koin, kanan power-up.
- Kabut: lonceng menandai pelanggan hingga 60 m dan jedanya dipersingkat menjadi 1,2 detik.
- Pengejaran: tabrakan dan perlambatan mendekatkan mobil; kiriman dan Kopi Sachet menjauhkannya.
- Level 10, 15, 20: target kiriman 12/15, 13/16, 15/18. Level 16: 16 dari 19 pelanggan dan 10 dari 13 tumpukan (+10 koin per tumpukan).
- Bos baru: +20 koran saat mulai dan +10 otomatis tiap 5 detik. Darto tetap tak terbatas. Jeda antarkena dipersingkat untuk bos ber-HP besar.
- Cerobong Timbul terbuka 2 detik lalu tertutup 2 detik.
- Roda Empuk menambah laju 4% dan jendela bidik ikut melebar agar tidak merugikan.
- Ketuk LEMPAR juga mengenai monyet dan drone di depan. Lonceng mengusir ayam.
- Kartu sinopsis mendahulukan 2 buku khusus kartu. Simpanan lama dipetakan (Diary → Wonder) dan rute 6 terbuka otomatis.
- Ketuk LEMPAR hanya ke pelanggan; seret atau ketuk sisi layar bisa mengenai bukan pelanggan. Seret untuk belok di seluruh layar.
- Nama bidang simpanan mengikuti TEKNIS.md. Model 3D prosedural, bukan GLB.
- Pemeriksaan situs terlarang mengecualikan `docs/paket/ATURAN-WAJIB.md`.
- Parameter `?uji` membuka kait pengujian otomatis (`src/game/autopilot.ts`).

## Preview v1
Folder `loper-kampung-preview/`, berkas berawalan `v1-`.

## Bug yang diketahui
- Belum ada yang berat. Di layar pendek, layar hasil menang perlu digulir sedikit. Sampul Laskar Pelangi beresolusi kecil.

## Cara menjalankan
```bash
cd /workspace/semuaide-games/loper-kampung
npm install && npm run dev
```
