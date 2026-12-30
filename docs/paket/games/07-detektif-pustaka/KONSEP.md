# Detektif Pustaka

**Status:** konsep, belum ada kode game. **Jumlah level:** 21. **Kunci simpanan:** `semuaide_detective_v1`. **Usulan repo:** `semuaide/detektif-pustaka`.

## Identitas dan urutan prioritas
Baca juga [aturan wajib](../../ATURAN-WAJIB.md), [panduan visual](../../PANDUAN-VISUAL.md), [panduan teknis](../../TEKNIS.md), dan [tugas build](TUGAS-BUILD.md).

Bagian A dan B di bawah **mengalahkan** dokumen konsep asli pada bagian C jika berbeda. Hal yang disebut "usulan" adalah tambahan untuk melengkapi paket dan dapat diubah oleh pemilik.

![Detektif Pustaka — gambar.jpg](gambar.jpg)

## A. Deskripsi gambar referensi
- Ruang perpustakaan tua pada **malam hari**, diterangi lampu meja yang hangat. Di jendela terlihat bulan sabit. Rak buku penuh, potret, papan gabus dengan benang merah, dan catatan kuning **SIAPA PELAKU?**
- Detektif berbadan kotak mengenakan **topi deerstalker cokelat**, mantel cokelat, rompi gelap, dasi, dan memegang kaca pembesar. Wajah sederhana dengan dua mata hitam.
- Di meja depan ada kertas tua berisi tiga petunjuk bercahaya: **JEJAK KAKI** (emas), **POTONGAN KERTAS** (biru), dan **BULU PENA** (ungu), serta buku dan botol tinta.
- HUD atas: **Kasus 3: Buku yang Hilang** dan **Petunjuk 4/7**. Bawah: tombol bulat kaca pembesar, tombol tengah merah gelap bertepi emas **Tuduh**, dan tombol bulat daftar.
- Panel gelap dengan garis tepi emas; ruangannya redup tetapi petunjuk tetap jelas.

## B. Penyesuaian mengikuti gambar
- Raka mengikuti gambar: topi deerstalker cokelat, mantel cokelat, rompi, dan dasi. Berikan sedikit rambut di bawah topi bila terlihat.
- **Kasus 3 menjadi "Buku yang Hilang"** sesuai gambar. Kasus lama 3, **"Jam Berhenti, Menara Jam"**, dipindahkan menjadi **kasus 21** sebagai kasus bonus. Kasus 4–20 tetap pada nomornya. Total **21 kasus**. Mekanik menyusun kronologi diperkenalkan pada kasus 3 baru secara sederhana.
- Tombol kiri bawah (kaca pembesar) menyorot benda yang dapat diperiksa sebagai bantuan; gunakan aturan bantuan sorotan dalam dokumen. Tombol tengah membuka layar **Tuduh**. Tombol kanan membuka daftar petunjuk dan papan deduksi.
- Cahaya petunjuk adalah penanda di dalam dunia game, bukan pop-up.

### Skenario kasus 3 baru: Buku yang Hilang
Lokasi: ruang baca perpustakaan lama, malam hari. **Buku Kisah Bulan Perak**, koleksi langka perpustakaan, hilang dari lemari kaca antara pukul 21.00 dan 22.00.

Tersangka: **Laras** (penulis tamu), **Joko** (tukang kebun), **Nisa** (pemugar buku).
Pelaku: **Laras**. Motif: ia ingin menyalin puisi lama di dalam buku untuk acara pembacaan puisi tanpa meminta izin. Buku disembunyikan di dalam bangku panjang dekat jendela.

| # | Petunjuk | Tempat dan cara menemukan | Arti |
|---|---|---|---|
| 1 | Jejak Kaki | Lantai dekat lemari kaca | Jejak sepatu kecil berujung lancip menuju meja tulis |
| 2 | Potongan Kertas | Kolong meja tulis | Sobekan biru berisi bait puisi dari buku yang hilang |
| 3 | Bulu Pena | Meja tulis | Bulu pena ungu milik Laras |
| 4 | Lemari Buku Kosong | Lemari kaca | Tidak ada kerusakan; lemari dibuka dengan kunci |
| 5 | Keterangan Pak Darma | Wawancara Pak Darma | Laras meminjam kunci lemari pukul 21.10 dan mengaku akan membaca di tempat |
| 6 | Keterangan Nisa | Wawancara Nisa | Hanya Laras yang memakai pena bulu ungu; Joko semalaman di taman |
| 7 | Coretan di Bangku | Bangku dekat jendela | Noda tinta ungu di dekat bangku; buku ditemukan setelah membuka bangku |

- Petunjuk pengecoh: serpihan tanah di dekat pintu, yang ternyata berasal dari sepatu Joko saat membersihkan keset sore tadi.
- Deduksi 1: **Jejak Kaki + Bulu Pena** → pemilik jejak adalah Laras, yang duduk di meja tulis.
- Deduksi 2: **Potongan Kertas + Keterangan Pak Darma** → Laras membuka buku dan merobek satu halaman.
- Deduksi 3: **Keterangan Nisa + Coretan di Bangku** → Laras menyembunyikan buku di bangku.
- Untuk menuduh, pemain harus mengumpulkan petunjuk wajib 1–5 dan menyelesaikan dua deduksi pertama. HUD menampilkan hitungan dari 7.
- Dialog awal Bu Sinta: "Buku Kisah Bulan Perak hilang. Tolong temukan sebelum perpustakaan dibuka besok."
- Dialog Raka saat tuduhan benar: "Jejak ini menuju meja tulis Laras, dan bulu pena ungunya ada di sana."
- Laras mengaku dan mengembalikan buku; ia berjanji memperbaiki halaman yang robek bersama Nisa.
- Tuduhan salah mengurangi 1 tanda keyakinan sesuai aturan dokumen.

### Audio
Musik misteri lembut dengan piano, klarinet, dan gesekan rendah. Efek: kertas dibalik, pintu lemari berderit, kaca pembesar, benang papan deduksi, dan jangkrik malam.

## C. Dokumen konsep lengkap
Status: konsep, belum dibangun. Gaya visual **3D low-poly**, semua teks antarmuka berbahasa Indonesia. Angka di bawah adalah nilai awal untuk pengujian.

Pemain menjadi detektif muda yang memecahkan misteri di perpustakaan tua Nusantara. Setiap level adalah satu kasus selesai yang tetap terhubung dengan cerita utama tentang arsip rahasia. Tampilan potret; satu kasus berlangsung 5–10 menit.

**Bahasa:** seluruh teks dalam game wajib berbahasa Indonesia, termasuk menu, dialog, catatan, nama ruangan, petunjuk, prasasti, papan informasi, tutorial, dan pesan kesalahan. Judul asli buku hadiah boleh tetap, tetapi sinopsis dan tombolnya berbahasa Indonesia. Contoh dialog: "Jejak kaki bercahaya... Ada yang baru saja lewat sini." Gambar konsep terbaru sudah memakai teks bahasa Indonesia; gambar lama berbahasa Belanda tidak digunakan.

### 1. Core loop

1. Terima laporan kasus di kantor detektif.
2. Periksa ruangan dan kumpulkan petunjuk.
3. Wawancarai saksi dan curigai keterangan yang bertentangan.
4. Gabungkan petunjuk di papan deduksi.
5. Tuduh pelaku dengan bukti, lalu terima hadiah dan buka kasus berikutnya.

### 2. Kontrol sentuh di HP

- Ketuk benda untuk memeriksanya. Tekan lama untuk memperbesar benda kecil.
- Usap ke kiri atau kanan untuk berpindah sudut ruangan; ketuk peta untuk berpindah ruangan.
- Ketuk karakter untuk membuka dialog dan pilih pertanyaan.
- Seret dua kartu petunjuk satu sama lain di papan deduksi, atau ketuk keduanya secara bergantian.
- Seret bukti ke pernyataan saksi untuk menunjukkan kontradiksi.
- Semua interaksi dapat dilakukan dengan satu jari. Tidak ada batas waktu nyata.

Tombol penting berukuran minimal 48 × 48 piksel CSS dan mendukung banyak jari. Game otomatis dijeda saat aplikasi atau tab berpindah ke latar belakang.

### 3. Level (21 level)

| Level | Nama / tema | Kesulitan | Tujuan | Mekanik baru |
|---|---|---|---|---|
| 1 | Jejak Bercahaya, Ruang Baca | Sangat mudah | Temukan pengambil buku tamu | Memeriksa benda dan mengumpulkan petunjuk |
| 2 | Kunci yang Hilang, Lorong Arsip | Mudah | Temukan kunci ruang arsip | Menggabungkan dua petunjuk |
| 3 | Buku yang Hilang, Ruang Baca Malam | Mudah | Temukan buku langka yang hilang dan tentukan pengambilnya | Menyusun kronologi dari jejak dan keterangan |
| 4 | Catatan Bertinta, Ruang Kerja | Mudah | Temukan pemalsu catatan peminjaman | Wawancara saksi |
| 5 | Peta Tersembunyi, Galeri | Sedang | Temukan peta yang hilang dan tentukan penyembunyinya | Kunci angka berbasis petunjuk |
| 6 | Sepatu Berlumpur, Taman Dalam | Sedang | Tentukan siapa yang merusak tanaman langka | Mencocokkan jejak |
| 7 | Halaman Robek, Ruang Naskah | Sedang | Temukan pencuri halaman naskah | Menyusun potongan dokumen |
| 8 | Lilin Padam, Ruang Bawah Tanah | Sedang | Ungkap pelaku pemadaman listrik | Pemeriksaan dengan senter |
| 9 | Surat Tanpa Nama, Ruang Pos | Sedang | Tentukan pengirim surat ancaman | Membandingkan tulisan tangan |
| 10 | Patung Berpindah, Aula Utama | Sedang | Temukan orang yang memindahkan patung | Pernyataan bertentangan |
| 11 | Misteri Lemari Kaca, Museum Kecil | Sulit | Temukan pencuri cincin koleksi | Beberapa ruangan dengan akses terkunci |
| 12 | Suara di Loteng, Loteng | Sulit | Ungkap sumber suara malam | Petunjuk suara dengan transkrip tertulis |
| 13 | Buku Kembar, Gudang Buku | Sulit | Bedakan buku asli dan tiruan | Pemeriksaan tiga lapisan dengan kaca pembesar |
| 14 | Pesta Penyair, Ruang Pertemuan | Sulit | Temukan pencuri puisi | Alibi dari banyak saksi |
| 15 | Arsip Terbakar, Ruang Arsip Lama | Sulit | Tentukan penyebab kebakaran kecil | Rekonstruksi urutan kejadian |
| 16 | Malam Festival, Halaman Perpustakaan | Sulit | Temukan pencuri kotak dana | Saksi yang keliru melihat |
| 17 | Lorong di Balik Rak, Lorong Rahasia | Sangat sulit | Temukan pengguna lorong rahasia | Peta ruangan bertingkat |
| 18 | Salinan Terlarang, Ruang Percetakan | Sangat sulit | Ungkap pembuat salinan ilegal | Dua pelaku dengan peran berbeda |
| 19 | Saksi Terakhir, Kantor Kepala Perpustakaan | Sangat sulit | Buktikan kebohongan kepala penjaga | Pemilihan bukti untuk setiap pernyataan |
| 20 | Rahasia Perpustakaan, Arsip Utama | Sangat sulit | Ungkap dalang seluruh kasus dan pulihkan arsip | Deduksi akhir yang menggabungkan bukti cerita utama |
| 21 | Jam Berhenti, Menara Jam (bonus) | Mudah | Ungkap penyebab jam berhenti | Kronologi tambahan |

Setiap kasus memiliki 3 tanda keyakinan. Tuduhan salah mengurangi 1 tanda dan menampilkan penjelasan singkat tanpa langsung membuka jawaban. Kalah jika tanda habis. Bintang: 3 jika tidak salah menuduh dan memakai paling banyak 1 petunjuk bantuan, 2 jika salah 1 kali atau memakai 2 petunjuk bantuan, selain itu 1. Semua petunjuk wajib harus dapat ditemukan sebelum menuduh. Kasus tidak menampilkan kekerasan grafis.

Menyelesaikan satu level dengan minimal 1 bintang membuka level berikutnya. Semua level bisa dimainkan ulang.

### 4. Progres dan ekonomi

Mata uang: koin dan permata.
- Menang pertama kasus n: 100 + 10 × n koin. Kemenangan ulang: 30 koin, maksimal sekali berhadiah per kasus per hari. Kalah: 15 koin.
- Petunjuk sampingan: 10 koin per petunjuk, maksimal 3 per kasus, hanya saat pertama ditemukan.
- Pemain mulai dengan 100 koin dan 2 tanda bantuan.
- Bantuan sorotan: 60 koin; bantuan penghubung deduksi: 100 koin.
- Upgrade Lup, 3 tingkat: biaya 200, 400, dan 600 koin. Tiap tingkat mempercepat bantuan otomatis Lup Berkedip sebesar 10 detik.
- Kosmetik topi dan mantel detektif: 250–700 koin.
- Setiap 5 kasus yang selesai memberi 3 permata.

Bintang terbaik saja yang disimpan. Setiap kenaikan bintang pertama kali memberi tambahan 25 koin. Permata hanya diperoleh dari bermain, tanpa pembelian uang sungguhan.

### 5. Tokoh dan jenis petunjuk

| Tokoh | Peran |
|---|---|
| Raka | Detektif pemain, mengenakan topi kotak-kotak dan mantel cokelat |
| Bu Sinta | Pustakawan yang memberikan kasus |
| Pak Darma | Penjaga malam yang mencatat keluar-masuk pengunjung |
| Nisa | Pemugar buku yang mengetahui bahan dan tinta |
| Joko | Tukang kebun yang sering melihat halaman belakang |
| Laras | Penulis tamu yang menyimpan surat-surat lama |
| Bimo | Penjual buku bekas yang mengunjungi perpustakaan |
| Nyonya Wulan | Kepala perpustakaan yang menyimpan kunci arsip utama |

| Jenis petunjuk | Contoh | Penggunaan |
|---|---|---|
| Jejak | Jejak kaki bercahaya | Menentukan jalur pelaku |
| Benda | Kunci kuningan bernomor 7 | Membuka ruangan atau mencocokkan kepemilikan |
| Dokumen | Catatan jam berhenti pukul 21.15 | Menyusun kronologi |
| Kesaksian | "Saya mendengar bel sebelum lampu padam." | Dicocokkan dengan bukti |
| Kode | Urutan empat simbol bunga | Membuka kotak atau pintu |

Setiap kasus menyimpan solusi tetap yang dirancang penulis: pelaku, motif, kesempatan, dan minimal 3 bukti utama. Petunjuk pengecoh maksimal 2 per kasus pada level awal dan 4 pada level akhir.

### 6. Power-up otomatis

| Power-up | Pemicu dan efek |
|---|---|
| Lup Berkedip | Setelah 60 detik tanpa petunjuk baru, satu benda penting berkedip selama 3 detik |
| Ingatan Detektif | Saat dua petunjuk yang cocok baru saja ditemukan, muncul garis tipis di ikon papan deduksi |
| Catatan Rapi | Jika pemain mengumpulkan seluruh petunjuk wajib, tombol papan deduksi menyala lembut |
| Wawasan Kedua | Setelah kalah 2 kali pada kasus yang sama, percobaan berikutnya dimulai dengan 1 tanda keyakinan tambahan, maksimal 4 |

Semua power-up aktif sendiri saat syaratnya terpenuhi. Tidak ada pop-up dan permainan tidak berhenti; penandanya hanya ikon kecil dan kilau kecil di layar permainan.

### 7. Misi harian

Tiga misi di bawah berganti setiap pukul 00.00 WIB. Hadiah diambil dari layar misi setelah bermain.

| Misi | Hadiah |
|---|---|
| Selesaikan 1 kasus | 100 koin |
| Temukan 12 petunjuk | 80 koin |
| Wawancarai 3 tokoh | 60 koin |

Menyelesaikan ketiga misi memberi tambahan 2 permata. Login 3 hari berturut-turut memberi 1 kartu sinopsis; hari ke-7 memberi 1 kartu buku lengkap.

### 8. Hadiah buku

Kasus yang terpecahkan untuk pertama kali pada level kelipatan 3 memberi 1 kartu buku lengkap. Kasus 5, 10, 15, dan 20 juga memberi 1 kartu buku lengkap. Kasus lain memberi peluang standar. Hadiah tidak digandakan jika satu kasus memenuhi dua syarat; satu kasus memberi maksimal 1 kartu buku lengkap pada penyelesaian pertama.

| # | Buku best-seller | Penulis |
|---|---|---|
| 1 | The Da Vinci Code | Dan Brown |
| 2 | And Then There Were None | Agatha Christie |
| 3 | Gone Girl | Gillian Flynn |
| 4 | The Girl on the Train | Paula Hawkins |
| 5 | Murder on the Orient Express | Agatha Christie |
| 6 | Sherlock Holmes: A Study in Scarlet | Arthur Conan Doyle |

- Nanti kartu memakai **sampul asli** buku. Judul asli dan nama penulis tetap seperti terbitannya; sinopsis ditulis ulang dalam bahasa Indonesia.
- Menang biasa: peluang 15% mendapat 1 kartu buku lengkap; jika tidak, 1 kartu sinopsis.
- **Kalah tetap memberi 1 kartu sinopsis**, termasuk menyerah setelah permainan dimulai. Meninggalkan tutorial sebelum memulai tidak dihitung.
- 3 kartu sinopsis buku yang sama menjadi 1 kartu buku lengkap, lalu masuk rak portal Semuaide.
- Kartu mengutamakan buku yang belum dimiliki. Buku lengkap ganda diganti 2 permata; kartu sinopsis untuk buku yang sudah dimiliki diganti 20 koin.
- Mindset, Essentialism, Principles, dan Start with Why tidak dipakai.

### 9. Layar UI

Layar khusus: kantor detektif, daftar kasus, adegan pemeriksaan, dialog saksi, papan deduksi, kronologi, dan layar tuduhan. Semua layar menggunakan bahasa Indonesia.

Layar bersama: menu utama, peta level, hasil menang atau kalah (bintang, koin, hadiah buku), toko, misi harian, rak buku, serta pengaturan suara, getaran, dan kontrol kidal.

### 10. Penyimpanan

- Kunci localStorage: `semuaide_detective_v1`.
- Isi JSON: versi data, level terbuka, bintang terbaik, koin, permata, upgrade, koleksi buku, kartu sinopsis, misi harian beserta tanggalnya, dan pengaturan.
- Tambahan khusus: petunjuk yang ditemukan, dialog yang sudah dibaca, deduksi terbuka, tanda keyakinan, dan ruangan terakhir.
- Simpan otomatis setelah setiap level selesai, pembelian, dan perubahan pengaturan. Game tetap bisa dimainkan jika penyimpanan gagal, dengan peringatan kecil di layar pengaturan.

### 11. MVP dan pengembangan lanjutan

**MVP**
- 20 kasus singkat dengan solusi lengkap.
- 8 tokoh, pemeriksaan ruangan, wawancara, papan deduksi, dan seluruh teks bahasa Indonesia.

MVP tetap memiliki minimal **20 level**, semua power-up otomatis, hadiah buku termasuk hadiah saat kalah, serta robots.txt (`User-agent: *` / `Disallow: /`) dan meta `noindex, nofollow` di setiap halaman.

**Pengembangan lanjutan**
- 10 kasus tambahan di kota dan museum.
- Kasus harian dan pengisi suara bahasa Indonesia.

Peluncuran hanya di akun semuaide setelah pemilik meninjau preview HP dan menyetujui publikasi.
