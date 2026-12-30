# Aturan Wajib

Aturan ini berasal dari pemilik proyek. Berlaku untuk **semua game** dalam paket. Aturan di sini mengalahkan dokumen konsep lama jika ada pertentangan. Tulis semua komunikasi dengan pemilik dalam **bahasa Indonesia**.

## 1. Privasi pencarian
- Setiap repo dan setiap website wajib memiliki `robots.txt`:
  ```text
  User-agent: *
  Disallow: /
  ```
- Setiap halaman HTML wajib memiliki:
  ```html
  <meta name="robots" content="noindex, nofollow">
  ```
- Berlaku juga untuk halaman 404, halaman privasi, dan halaman tambahan lainnya.

## 2. Tempat publikasi
- Publikasikan **hanya** di akun GitHub **`semuaide`** (https://semuaide.github.io/).
- **JANGAN PERNAH** memublikasikan game ini di akun **`halkenbox`**. Pemilik berkata: "Jangan publish di github pages halken."
- Periksa alamat remote Git dan akun yang sedang masuk sebelum membuat repo atau melakukan push.
- Repo `semuaide/konsep-game` bersifat privat dan tidak dipublikasikan. Jangan aktifkan GitHub Pages untuk repo konsep tersebut.

## 3. Sumber yang dilarang
- Situs perpustakaan tertentu yang dilarang: **f15library.com**. Jangan pernah menyebut atau menautkan situs itu di mana pun, termasuk pada game, kode, komentar, README, metadata, dan portal.

## 4. Pertanyaan desain dan persetujuan
- **Sebelum membangun website atau game baru, ajukan pertanyaan desain kepada pemilik** dan tunggu jawabannya. Gabungkan pertanyaan menjadi satu daftar singkat.
- Jika pemilik sudah menjawab dalam pesan yang menyerahkan paket ini, gunakan jawaban tersebut dan jangan mengulang pertanyaan yang sama.
- Tunjukkan **screenshot preview HP** kepada pemilik dan **tunggu persetujuan yang jelas** sebelum memublikasikan apa pun. Persetujuan untuk satu versi tidak berlaku untuk versi berikutnya.
- Commit lokal diperbolehkan. Push, membuat repo, dan mengaktifkan GitHub Pages hanya dilakukan setelah pemilik menyetujui.

## 5. Bahasa dan orisinalitas
- Seluruh teks antarmuka, dialog, tutorial, papan, dan pesan kesalahan menggunakan **bahasa Indonesia**. Judul asli buku dan nama penulis boleh tetap. Nama variabel kode boleh bahasa Inggris.
- Karakter dan nama game harus **orisinal**. Jangan memakai karakter, logo, atau merek yang dilindungi hak cipta. Game lawas hanya menjadi inspirasi genre dan mekanik. Judul buku hadiah tetap memakai sampul aslinya.
- Jika muncul judul novel berbahasa Mandarin, sertakan terjemahan bahasa Indonesianya.
- Tulis angka sesuai format Indonesia, misalnya 2.450 dan 3,2.

## 6. Permainan
- Mobile-first, **layar penuh**, dengan kontrol sentuh yang mendukung banyak jari.
- Setiap game memiliki **minimal 20 level** yang benar-benar dapat dimainkan sebelum rilis penuh.
- **Power-up dan peningkatan kemampuan aktif secara otomatis**, tanpa pop-up yang menghentikan permainan. Cukup tampilkan ikon kecil, suara, atau efek singkat.
- Buat game yang menyenangkan. Sesuaikan bantuan dengan kemampuan pemain: jika pemain kalah berulang kali, berikan bantuan ringan; jika pemain sangat mahir, biarkan tantangan tetap ada.
- Periksa bug dan poles permainan. Perbaiki bug terberat lebih dahulu.

## 7. Hadiah buku
- Gunakan **hanya buku populer, terkenal, dan best-seller**.
- Tampilkan **sampul asli** buku agar pemain tahu buku yang didapat. Jangan membuat sampul tiruan buatan AI sebagai hadiah akhir.
- **Jika pemain kalah, pemain tetap mendapat 1 kartu sinopsis buku** sebelum bermain lagi. Kartu itu harus bisa dibaca sebelum mengulang permainan.
- Sertakan sinopsis bahasa Indonesia. Pemilik ingin pemain dapat membaca ringkasan seluruh buku dalam waktu sekitar **4 menit**; sediakan ringkasan seperti itu pada kartu buku lengkap.
- Variasikan pilihan buku agar tidak selalu mengulang kumpulan buku yang sama dengan game yang sudah ada. Periksa katalog portal sebelum menentukan daftar akhir.
- Jangan gunakan **Mindset**, **Essentialism**, **Principles**, dan **Start with Why**.
- Hadiah buku ditampilkan setelah permainan berakhir atau sebagai pemberitahuan kecil, tanpa menghentikan permainan.
- Daftar buku ada di [BUKU-HADIAH.md](BUKU-HADIAH.md).

## 8. Integrasi portal
- Setelah game selesai dan disetujui, tambahkan game ke portal **`semuaide/semuaide.github.io`**.
- Merek portal: **Semuaide GitHub**. Lencana hero: **ARKADE 3D GAMES**.
- Pertahankan hero hitam dan tampilan portal yang ada. Bagian kuning kedua menampilkan **KAZE: Pedang Angin**. Jangan mengubah desain portal saat menambahkan game.
- Perbarui jumlah game dan rak buku di portal.
- Jangan mengembalikan game yang telah dihapus pemilik: Ksatria Bara 3D, Rumah Wayang, Kapal Selam Nadir, dan Sinyal 77.7 FM.
- Rincian teknis ada di [TEKNIS.md](TEKNIS.md).

## 9. Etika game trading
- Pemburu Pola adalah simulasi edukasi. **Tidak ada uang asli**, pembelian, taruhan, atau undian berbayar.
- **Tidak ada tautan ke broker atau bursa kripto.** Semua aset dan harga fiktif.
- Tampilkan disclaimer **"Simulasi, bukan saran investasi"**.

## 10. Karakter dan aturan khusus lain
- Beri setiap karakter manusia rambut dan/atau aksesori. Jangan membuat karakter botak. Pakaian harus rapi dan cocok dengan tokohnya.
- Jika kelak menambahkan makhluk bergaya **ELEMORA**: makhluk berbentuk bola bulat, tanpa tangan dan kaki, dengan properti besar yang khas.
- Jika kelak membuat fitur pemilihan hero bergaya **BOMBGO**: pemain memilih hero sebelum setiap permainan.
- Jangan membuat game Snake atau game yang dianggap pemilik membosankan seperti salinan Pac-Man, Breakout, dan Frogger.
- Konsep **Kopi Tycoon** tidak termasuk dalam 13 gambar ini. Menurut rencana sebelumnya, Kopi Tycoon dibangun setelah kuota reset pada Kamis, 31 Desember 2026 pukul 20.30 WIB. Konfirmasikan kepada pemilik urutan antara Kopi Tycoon dan game dalam paket ini.

## 11. Pembersihan sebelum rilis
Periksa seluruh hasil build:
1. `robots.txt` ada dan isinya benar.
2. Setiap file HTML memiliki meta noindex, nofollow.
3. Tidak ada sebutan situs yang dilarang pada bagian 3.
4. Tujuan publikasi adalah `semuaide`.
5. Pemilik sudah melihat preview HP dan menyetujui publikasi secara jelas.
