# Tugas Build — Sayap Nusantara (nama lama: Galaksi Tembak)

Baca [KONSEP.md](KONSEP.md) dan lihat gambar di folder ini. Tandai setiap kotak setelah benar-benar diuji.

## Langkah
- [ ] Ajukan pertanyaan desain kepada pemilik dan catat jawabannya di `docs/PROGRES.md`.
- [ ] Buat proyek Vite + TypeScript + Three.js sesuai [TEKNIS.md](../../TEKNIS.md).
- [ ] Buat prototipe lokal: **Level 1–5, termasuk bos pertama, 1 pesawat, 3 jenis musuh**.
- [ ] Kirim screenshot preview HP pertama dan perbaiki berdasarkan tanggapan pemilik.
- [ ] Lengkapi **20 level** sebagai data JSON, termasuk musuh, bos atau tantangan, dan progresi.
- [ ] Tambahkan penyimpanan `semuaide_shmup_v1`, power-up otomatis, hadiah buku, audio, dan semua layar UI.
- [ ] Jalankan daftar uji mobile dan perbaiki bug.
- [ ] Kirim screenshot preview HP final. Tunggu persetujuan jelas sebelum publikasi ke `semuaide/sayap-nusantara`.
- [ ] Setelah disetujui dan diterbitkan, siapkan integrasi portal dengan kategori **Aksi & Arkade** dan tampilkan preview portal.

## Kriteria penerimaan khusus
- [ ] Pesawat bergerak relatif terhadap geseran jari dan tetap terlihat.
- [ ] Bom menghapus peluru musuh dan jumlah bom berkurang; Bom Pembersih otomatis bekerja tanpa pop-up.
- [ ] Keempat bos dan 20 level menggunakan latar langit Nusantara, bukan luar angkasa.

## Kriteria penerimaan umum
- [ ] Minimal 20 level dapat dimainkan dari awal sampai akhir; total sesuai konsep: 20.
- [ ] Tampilan gameplay menyerupai gambar referensi dan mengikuti panduan visual.
- [ ] Seluruh teks untuk pemain berbahasa Indonesia.
- [ ] Semua karakter memiliki rambut atau aksesori; tidak ada karakter atau merek bajakan.
- [ ] Kontrol sentuh nyaman pada layar 360 × 640 dan 390 × 844.
- [ ] Power-up aktif otomatis tanpa pop-up yang menghentikan permainan.
- [ ] Hadiah buku memakai sampul asli; kalah tetap memberi 1 kartu sinopsis.
- [ ] Progres tersimpan dan hadiah tidak diberikan dua kali.
- [ ] `robots.txt` dan meta `noindex, nofollow` tersedia.
- [ ] `npm run build` dan tes berhasil tanpa error.
