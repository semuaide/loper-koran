# Mulai di Sini — Paket Game Semuaide

Paket ini berisi **13 gambar konsep favorit pemilik**, yang mewakili **12 game browser 3D**. Dua gambar Pemburu Pola (Pelabuhan Kripto dan bos akhir) digabung menjadi satu game.

Paket ini ditujukan untuk **agent AI pemrograman** yang belum mengetahui percakapan sebelumnya. Semua informasi yang diperlukan ada di dalam paket ini; agent tidak perlu mengakses repo konsep. **Belum ada kode game.** Isi paket adalah desain, gambar referensi, aturan, dan instruksi pembangunan.

Pemilik adalah pengguna berbahasa Indonesia. Berkomunikasilah dalam bahasa Indonesia.

## Prompt siap tempel
Salin teks berikut dan ganti bagian dalam kurung siku:

> Kamu adalah developer game yang melanjutkan proyek game browser 3D **Semuaide GitHub**. Ekstrak paket ini dan baca **00-MULAI-DI-SINI.md**, lalu baca semua dokumen sesuai urutan yang tertulis di sana, termasuk **ATURAN-WAJIB.md**, **PANDUAN-VISUAL.md**, **TEKNIS.md**, **URUTAN-PENGERJAAN.md**, serta **KONSEP.md**, gambar, dan **TUGAS-BUILD.md** untuk game **[nama game]**. Ajukan pertanyaan desain yang diperlukan sebelum mulai, lalu bangun game tersebut sebagai game mobile layar penuh berbahasa Indonesia dengan mengikuti gambar referensi. Jangan publikasikan apa pun sebelum aku melihat screenshot preview HP dan menyetujuinya secara jelas.

Jika ingin agent memilih sendiri, tulis **[nama game]** sebagai "game pertama sesuai URUTAN-PENGERJAAN.md".

## Urutan membaca
1. **00-MULAI-DI-SINI.md** — file ini.
2. **[ATURAN-WAJIB.md](ATURAN-WAJIB.md)** — aturan pemilik yang tidak boleh dilanggar.
3. **[PANDUAN-VISUAL.md](PANDUAN-VISUAL.md)** — gaya visual yang disetujui dan yang ditolak.
4. **[TEKNIS.md](TEKNIS.md)** — stack, struktur proyek, penyimpanan, data level, dan pengujian.
5. **[URUTAN-PENGERJAAN.md](URUTAN-PENGERJAAN.md)** — urutan dan lingkup versi.
6. **games/NN-.../KONSEP.md** — baca seluruhnya dan **buka semua gambar** di folder game tersebut.
7. **games/NN-.../TUGAS-BUILD.md** — daftar pekerjaan dan kriteria penerimaan.
8. **[BUKU-HADIAH.md](BUKU-HADIAH.md)** — daftar buku hadiah.
9. **templates/** — contoh robots.txt, bagian head HTML, dan data level.

## Daftar game
| No. | Game | Level | Gambar | Tugas |
|---|---|---|---|---|
| 01 | [Kancil Cilik dan Candi Rimba](games/01-kancil-rimba/KONSEP.md) | 20 | [gambar.jpg](games/01-kancil-rimba/gambar.jpg) | [Tugas](games/01-kancil-rimba/TUGAS-BUILD.md) |
| 02 | [Benteng Mainan: Tank Kecil](games/02-benteng-mainan/KONSEP.md) | 20 | [gambar.jpg](games/02-benteng-mainan/gambar.jpg) | [Tugas](games/02-benteng-mainan/TUGAS-BUILD.md) |
| 03 | [Gas Puncak: Rival Lereng Nusantara](games/03-gas-puncak/KONSEP.md) | 20 | [gambar.jpg](games/03-gas-puncak/gambar.jpg) | [Tugas](games/03-gas-puncak/TUGAS-BUILD.md) |
| 04 | [Jagoan Malam Jakarta](games/04-jagoan-malam-jakarta/KONSEP.md) | 20 | [gambar.jpg](games/04-jagoan-malam-jakarta/gambar.jpg) | [Tugas](games/04-jagoan-malam-jakarta/TUGAS-BUILD.md) |
| 05 | [Pasukan Rimba: Tirta dan Arka](games/05-pasukan-rimba/KONSEP.md) | 20 | [gambar.jpg](games/05-pasukan-rimba/gambar.jpg) | [Tugas](games/05-pasukan-rimba/TUGAS-BUILD.md) |
| 06 | [Loper Kampung: BMX Koran Pagi](games/06-loper-koran/KONSEP.md) | 20 | [gambar.jpg](games/06-loper-koran/gambar.jpg) | [Tugas](games/06-loper-koran/TUGAS-BUILD.md) |
| 07 | [Detektif Pustaka](games/07-detektif-pustaka/KONSEP.md) | 21 | [gambar.jpg](games/07-detektif-pustaka/gambar.jpg) | [Tugas](games/07-detektif-pustaka/TUGAS-BUILD.md) |
| 08 | [Tower Defense Hutan](games/08-tower-defense-hutan/KONSEP.md) | 40 | [gambar.jpg](games/08-tower-defense-hutan/gambar.jpg) | [Tugas](games/08-tower-defense-hutan/TUGAS-BUILD.md) |
| 09 | [Pemburu Pola](games/09-pemburu-pola/KONSEP.md) | 65 | [gambar.jpg](games/09-pemburu-pola/gambar.jpg), [gambar-bos.jpg](games/09-pemburu-pola/gambar-bos.jpg) | [Tugas](games/09-pemburu-pola/TUGAS-BUILD.md) |
| 10 | [Mancing Nusantara](games/10-mancing-nusantara/KONSEP.md) | 27 | [gambar.jpg](games/10-mancing-nusantara/gambar.jpg) | [Tugas](games/10-mancing-nusantara/TUGAS-BUILD.md) |
| 11 | [Candi Hilang](games/11-candi-hilang/KONSEP.md) | 32 | [gambar.jpg](games/11-candi-hilang/gambar.jpg) | [Tugas](games/11-candi-hilang/TUGAS-BUILD.md) |
| 12 | [Sayap Nusantara (nama lama: Galaksi Tembak)](games/12-sayap-nusantara/KONSEP.md) | 20 | [gambar.jpg](games/12-sayap-nusantara/gambar.jpg) | [Tugas](games/12-sayap-nusantara/TUGAS-BUILD.md) |

## Jika ada pertentangan
1. Ikuti keputusan terbaru pemilik secara langsung.
2. Kemudian **ATURAN-WAJIB.md**.
3. Untuk tampilan, ikuti **gambar dalam paket** dan **PANDUAN-VISUAL.md**.
4. Untuk perbedaan antara gambar dan isi game, ikuti **bagian B (Penyesuaian mengikuti gambar)** pada KONSEP.md.
5. Untuk lingkup rilis, ikuti **URUTAN-PENGERJAAN.md**.
6. Terakhir, ikuti **bagian C (Dokumen konsep lengkap)**. Bagian ini disalin dari dokumen sebelumnya dan masih memuat beberapa keterangan lama.

Gambar dan catatan tambahan tidak membutuhkan akses ke repo di **LINK.txt**.

## Pertanyaan awal untuk pemilik
Ajukan dalam satu pesan sebelum membangun:
1. Game mana yang dibangun lebih dahulu? Apakah Kopi Tycoon tetap menjadi yang pertama?
2. Apakah nama dan tampilan karakter yang diusulkan pada game tersebut sudah sesuai?
3. Apakah prototipe awal dan pembagian versi sudah sesuai?
4. Khusus **Pemburu Pola**: apakah tombol **TUNGGU** berwarna abu-abu kebiruan seperti gambar terbaru atau ungu seperti rancangan sebelumnya?
5. Apakah ada daftar sampul buku yang ingin digunakan pemilik?

Jangan menanyakan ulang hal yang sudah dijawab. Jika pemilik berkata "gunakan bawaan", lanjutkan dengan usulan dalam paket. Keputusan kecil yang tidak tercantum dapat diambil sendiri selama sesuai aturan; catat keputusannya di `docs/PROGRES.md`.

## Cara bekerja dan menyerahkan kembali
- Salin seluruh paket ini ke `docs/paket/` pada repo game agar semua tautan antardokumen tetap berfungsi.
- Kerjakan di repo terpisah untuk setiap game. Salin KONSEP.md dan gambar ke folder `docs/` repo tersebut.
- Perbarui `docs/PROGRES.md` setiap selesai satu tahap: apa yang selesai, apa yang belum, keputusan pemilik, dan cara menjalankan proyek.
- Lakukan commit lokal secara berkala.
- Jika pekerjaan terhenti, agent berikutnya harus dapat melanjutkan dengan membaca `docs/PROGRES.md` dan paket ini.

## Definisi selesai
Sebuah game dianggap selesai jika:
- Game dapat dijalankan dari instruksi README dengan instalasi dan build yang berhasil.
- Minimal **20 level** dapat dimainkan, sesuai jumlah pada KONSEP.md, dengan kondisi menang, kalah, dan progres yang tersimpan.
- Tampilan sesuai gambar referensi dan panduan visual.
- Kontrol sentuh nyaman di HP potret dan seluruh teks berbahasa Indonesia.
- Power-up otomatis dan hadiah buku, termasuk kartu sinopsis saat kalah, berfungsi.
- Semua kotak pada **TUGAS-BUILD.md** dan daftar uji pada **TEKNIS.md** telah diperiksa.
- `robots.txt` dan meta noindex, nofollow terpasang.
- Pemilik telah melihat screenshot preview HP.

Sebelum persetujuan pemilik, sebut statusnya **"siap ditinjau"**, bukan "sudah rilis". Setelah pemilik menyetujui secara jelas, publikasikan hanya di **semuaide** dan tambahkan ke portal.
