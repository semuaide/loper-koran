# Mancing Nusantara

**Status:** konsep, belum ada kode game. **Jumlah level:** 27. **Kunci simpanan:** `semuaide_mancing_nusantara_v1`. **Usulan repo:** `semuaide/mancing-nusantara`.

## Identitas dan urutan prioritas
Baca juga [aturan wajib](../../ATURAN-WAJIB.md), [panduan visual](../../PANDUAN-VISUAL.md), [panduan teknis](../../TEKNIS.md), dan [tugas build](TUGAS-BUILD.md).

Bagian A dan B di bawah **mengalahkan** dokumen konsep asli pada bagian C jika berbeda. Hal yang disebut "usulan" adalah tambahan untuk melengkapi paket dan dapat diubah oleh pemilik.

![Mancing Nusantara — gambar.jpg](gambar.jpg)

## A. Deskripsi gambar referensi
- Kamera dari **belakang** nelayan yang berdiri di dermaga kayu. Danau tenang saat matahari terbit, dengan bukit, pohon pinus low-poly, batu, dan kabut tipis.
- Nelayan memakai **topi bucket hijau**, rambut cokelat, jaket hijau zaitun, celana gelap, dan sepatu bot cokelat. Ia memegang joran yang melengkung.
- **Arwana Emas** melompat keluar dari air dengan percikan dan riak. Ada lentera, peti kayu, dan kotak perlengkapan hijau di dermaga.
- HUD: kiri atas **Danau Pagi**, **05:45**; kanan atas **1.250** koin dengan tombol hijau **+**.
- Gelembung putih di tengah bawah: **Tarik!**, bilah merah, **Tegang: 85%**. Kiri bawah kartu **Ikan Langka: Arwana Emas**. Bawah: petunjuk **Tahan & Tarik ke Atas**, tombol biru ransel, dan **Koleksi Ikan (4/12)** dengan ikon ikan biru, hijau, emas, merah, serta satu slot terkunci.

## B. Penyesuaian mengikuti gambar
- Tambahkan lokasi keenam **Danau Pagi**, terbuka sejak awal, gratis, dan menjadi lokasi awal yang ditampilkan. Dermaga Kampung tetap ada; seluruh 24 pelayaran lama dan 45 ikan lama dipertahankan.
- Danau Pagi memiliki **12 ikan** baru. Total menjadi **6 lokasi dan 57 ikan**.

| # | Ikan Danau Pagi | Kelangkaan | Harga jual | XP |
|---|---|---|---|---|
| 46 | Sepat | Biasa | 10 | 2 |
| 47 | Tawes | Biasa | 12 | 3 |
| 48 | Mujair | Biasa | 14 | 3 |
| 49 | Gabus | Biasa | 20 | 4 |
| 50 | Baung | Biasa | 22 | 4 |
| 51 | Ikan Pelangi Danau | Tidak biasa | 35 | 6 |
| 52 | Tambakan | Tidak biasa | 40 | 7 |
| 53 | Sidat Pagi | Tidak biasa | 48 | 8 |
| 54 | Belida | Langka | 100 | 16 |
| 55 | **Arwana Emas** | Langka | 150 | 22 |
| 56 | Koi Emas Pagi | Langka | 130 | 20 |
| 57 | Ikan Dewa Danau | Legendaris | 400 | 45 |

- Tambahkan tiga pelayaran setelah pelayaran 24, sehingga urutan lama tidak berubah: **25 Pagi di Danau Pagi** (tangkap 5 ikan), **26 Arwana yang Melompat** (tangkap Arwana Emas atau 2 ikan langka lain), **27 Koleksi Danau Pagi** (catat 10 jenis ikan Danau Pagi). Hadiah masing-masing 2.500, 2.600, dan 2.700 koin. Pemain juga dapat memancing bebas di Danau Pagi sejak awal.
- Kamera utama dari belakang nelayan di dermaga seperti gambar; di lokasi laut, kamera berada di belakang nelayan di perahu.
- Kontrol menarik: **tahan dan tarik ke atas** sesuai gambar. Tahan tombol **Tarik** juga tetap didukung. Lepaskan untuk menurunkan ketegangan. Pada 85% atau lebih, bilah menjadi merah.
- Kartu ikan muncul sebagai panel kecil di tepi dan tidak menghentikan permainan.
- Tombol **+** membuka toko perlengkapan dan menjelaskan cara mendapat koin dengan bermain. Jangan gunakan untuk membeli koin dengan uang asli. Tombol ransel membuka keranjang dan umpan.
- Penghitung **Koleksi Ikan (4/12)** adalah koleksi lokasi yang sedang dimainkan. Lokasi lain memiliki 9 ikan, jadi tampilkan jumlah sesuai lokasi, misalnya 4/9. Bonus koleksi Danau Pagi: 15 permata dan +5% harga jual setelah 12 ikan tercatat. Kelipatan koin peti di Danau Pagi = 1.
- Upgrade akuarium tingkat terakhir menampung seluruh 57 ikan; slot awal tetap 10.

### Audio
Musik pagi yang tenang dengan suling, alat musik akustik, dan suara burung. Efek: joran dilempar, pelampung jatuh, tali menegang, ikan melompat, air memercik, dan koin saat menjual.

## C. Dokumen konsep lengkap
Status: konsep. 
Nama: Mancing Nusantara.
Angka di dokumen ini adalah nilai awal untuk disetel saat uji coba.

### 1. Ringkasan

Pemain menjadi nelayan muda yang berkeliling dari dermaga kampung ke berbagai perairan Nusantara. Pemain melempar kail, menarik ikan, lalu menjual atau menyimpannya di akuarium koleksi.

- Tampilan: portrait HP, tampak samping perahu dan air.
- Durasi satu tangkapan: 10–25 detik. Satu perjalanan santai: 3–5 menit.
- Isi penuh: 5 lokasi, 45 ikan, 6 joran, 6 umpan.

### 2. Core loop

1. Pilih lokasi, joran, dan umpan.
2. Tahan tombol untuk menentukan jarak lemparan, lalu lepaskan.
3. Tunggu pelampung bergerak. Saat ikan menggigit, ketuk tepat waktu.
4. Jaga bar ketegangan agar ikan tertarik tanpa memutus tali.
5. Ikan pertama dari setiap jenis otomatis tercatat di ensiklopedia. Pilih jual ikan atau simpan ke akuarium.
6. Kadang kail mengangkat botol pesan atau peti harta.
7. Koin dipakai untuk membeli joran, umpan, dan membuka lokasi baru.

### 3. Kontrol sentuh

| Gerakan | Fungsi |
|---|---|
| Tahan tombol besar "Lempar" | Isi meteran jarak; makin lama ditahan, makin jauh |
| Lepaskan tombol | Lempar kail |
| Ketuk area tujuan di air | Pilih arah lemparan |
| Ketuk di mana saja saat pelampung tenggelam | Sangkutkan ikan dalam batas waktu |
| Tahan tombol "Tarik" | Gulung tali; jarak ikan berkurang, ketegangan naik |
| Lepaskan tombol | Longgarkan tali; ketegangan turun |
| Seret ke kiri atau kanan | Mengikuti arah ikan langka atau boss ikan (setelah MVP) |
| Ketuk ikan di keranjang | Lihat berat, jual, simpan ke akuarium |

Tombol berukuran minimal 56 × 56 piksel CSS dan bisa dipakai dengan satu tangan.

### 4. Aturan menangkap ikan

| Hal | Nilai awal |
|---|---|
| Waktu tunggu gigitan | 2–6 detik acak |
| Batas waktu menyangkut | 1,2 detik (ikan biasa), 0,8 detik (langka), 0,6 detik (legendaris) |
| Zona hijau ketegangan | 30–70% |
| Efek zona hijau | Jarak ikan berkurang normal |
| Ketegangan di atas 85% | Tali memberi tanda merah dan bergetar |
| Ketegangan 100% | Tali putus, ikan lepas |
| Ketegangan di bawah 10% selama 2 detik | Kail terlepas, ikan lepas |
| Kapasitas keranjang awal | 10 ikan |
| Akuarium | 1 slot per jenis; mulai 10 slot |

Jika ikan lepas, pemain mendapat 1 kartu sinopsis (lihat bagian hadiah buku). Umpan tetap terpakai, kecuali umpan cacing dasar yang tidak terbatas.

#### Kelangkaan dan ukuran
| Kelangkaan | Peluang dasar | Kekuatan tarikan | Pengali harga |
|---|---|---|---|
| Biasa | 60% | 1,0 | ×1 |
| Tidak biasa | 25% | 1,3 | ×1 |
| Langka | 11% | 1,6 | ×1 |
| Legendaris | 4% | 2,0 | ×1 |

Harga di tabel ikan sudah mencakup perbedaan kelangkaan. Bobot setiap ikan acak 80–140% dari berat normal. Ikan dengan bobot ≥ 120% dijual ×1,5.

Pity timer: jika 25 tangkapan berturut-turut tidak menghasilkan ikan langka atau legendaris, tangkapan berikutnya pasti langka.

### 5. Lokasi

| # | Lokasi | Level buka | Biaya buka | Mata uang / ciri | Waktu terbaik |
|---|---|---|---|---|---|
| 1 | Dermaga Kampung | 1 | 0 | Air tenang, cocok untuk belajar | Pagi |
| 2 | Terumbu Karang | 4 | 600 | Ikan berwarna-warni, peti harta lebih sering | Siang |
| 3 | Laut Dalam | 8 | 2.500 | Butuh perahu, ikan besar | Malam |
| 4 | Danau Gunung | 12 | 6.000 | Air tawar dingin, ikan langka | Senja |
| 5 | Hutan Bakau | 16 | 12.000 | Kepiting dan ikan payau | Pagi dan malam |

Satu siklus siang-malam berlangsung 6 menit: pagi, siang, senja, malam, masing-masing 90 detik. Memancing pada waktu terbaik lokasi memberi +10% peluang ikan tidak biasa atau lebih tinggi.

### 6. Daftar 45 ikan

#### Dermaga Kampung
| # | Ikan | Kelangkaan | Harga jual | XP |
|---|---|---|---|---|
| 1 | Teri | Biasa | 8 | 2 |
| 2 | Kembung | Biasa | 12 | 3 |
| 3 | Sarden | Biasa | 14 | 3 |
| 4 | Bandeng | Biasa | 18 | 4 |
| 5 | Belanak | Tidak biasa | 30 | 6 |
| 6 | Cumi-cumi | Tidak biasa | 36 | 6 |
| 7 | Udang Windu | Tidak biasa | 40 | 7 |
| 8 | Kakap Putih | Langka | 90 | 15 |
| 9 | Ikan Naga Emas | Legendaris | 300 | 40 |

#### Terumbu Karang
| # | Ikan | Kelangkaan | Harga jual | XP |
|---|---|---|---|---|
| 10 | Ikan Badut | Biasa | 25 | 4 |
| 11 | Ikan Kupu-kupu | Biasa | 28 | 4 |
| 12 | Ikan Dokter Biru | Biasa | 30 | 5 |
| 13 | Ikan Buntal | Biasa | 35 | 5 |
| 14 | Ikan Kakatua | Tidak biasa | 60 | 8 |
| 15 | Ikan Singa | Tidak biasa | 70 | 9 |
| 16 | Gurita Karang | Tidak biasa | 75 | 9 |
| 17 | Ikan Napoleon | Langka | 180 | 20 |
| 18 | Pari Manta Emas | Legendaris | 600 | 60 |

#### Laut Dalam
| # | Ikan | Kelangkaan | Harga jual | XP |
|---|---|---|---|---|
| 19 | Tongkol | Biasa | 50 | 6 |
| 20 | Tenggiri | Biasa | 55 | 6 |
| 21 | Tuna Sirip Kuning | Biasa | 65 | 7 |
| 22 | Barakuda | Biasa | 70 | 7 |
| 23 | Cumi Lentera | Tidak biasa | 120 | 12 |
| 24 | Hiu Martil (dilepas setelah difoto, tetap dibayar pemandu) | Tidak biasa | 140 | 13 |
| 25 | Ikan Pedang | Tidak biasa | 160 | 14 |
| 26 | Marlin Biru | Langka | 380 | 30 |
| 27 | Hiu Paus Bintang | Legendaris | 1.200 | 80 |

#### Danau Gunung
| # | Ikan | Kelangkaan | Harga jual | XP |
|---|---|---|---|---|
| 28 | Nila | Biasa | 90 | 8 |
| 29 | Lele | Biasa | 95 | 8 |
| 30 | Mas | Biasa | 100 | 8 |
| 31 | Gurame | Biasa | 110 | 9 |
| 32 | Patin | Tidak biasa | 200 | 15 |
| 33 | Belut | Tidak biasa | 220 | 16 |
| 34 | Sidat Gunung | Tidak biasa | 240 | 17 |
| 35 | Koi Pelangi | Langka | 650 | 40 |
| 36 | Arwana Perak | Legendaris | 2.000 | 100 |

#### Hutan Bakau
| # | Ikan | Kelangkaan | Harga jual | XP |
|---|---|---|---|---|
| 37 | Ikan Gelodok | Biasa | 150 | 10 |
| 38 | Kepiting Bakau | Biasa | 160 | 10 |
| 39 | Kakap Merah | Biasa | 170 | 11 |
| 40 | Kerapu | Biasa | 180 | 11 |
| 41 | Lobster | Tidak biasa | 320 | 18 |
| 42 | Rajungan | Tidak biasa | 340 | 19 |
| 43 | Belut Listrik Rawa | Tidak biasa | 360 | 20 |
| 44 | Ikan Arowana Bakau Hitam | Langka | 950 | 50 |
| 45 | Buaya Mutiara | Legendaris | 3.000 | 120 |

### 7. Joran, umpan, dan perlengkapan

| Joran | Level | Biaya | Efek |
|---|---|---|---|
| Joran Bambu | 1 | Awal | Zona hijau 30–70% |
| Joran Kayu Jati | 3 | 350 | Zona hijau +5 poin di kedua sisi; tarikan +10% |
| Joran Fiber | 6 | 1.200 | Tarikan +20%; batas waktu menyangkut +0,2 detik |
| Joran Karbon | 9 | 3.500 | Tarikan +30%; peluang langka +3 poin |
| Joran Titanium | 13 | 8.000 | Tarikan +45%; peluang langka +5 poin |
| Joran Naga Laut | 17 | 18.000 | Tarikan +60%; peluang langka +8 poin; peluang legendaris +2 poin |

Efek joran menggantikan efek joran sebelumnya, tidak dijumlahkan.

| Umpan | Biaya | Efek |
|---|---|---|
| Cacing | Gratis, tidak terbatas | Tanpa efek tambahan |
| Udang kecil | 10 per kali | Waktu tunggu −30% |
| Pipis jagung | 15 per kali | Peluang ikan tidak biasa +10 poin |
| Umpan berkilau | 40 per kali | Peluang langka +8 poin |
| Umpan magnet | 60 per kali | Peluang peti harta menjadi 35% pada lemparan itu |
| Umpan bulan | 2 permata per kali | Peluang legendaris +10 poin |

Bonus peluang mengurangi peluang ikan biasa.

| Perlengkapan | Tingkatan dan biaya | Efek |
|---|---|---|
| Keranjang | 200 / 800 / 2.500 / 6.000 | Kapasitas 10 → 15 → 20 → 30 → 40 |
| Tali | 300 / 1.000 / 3.000 | Ketegangan naik 10% / 20% / 30% lebih lambat |
| Perahu | 2.000 | Wajib untuk Laut Dalam, Danau Gunung, dan Hutan Bakau |
| Akuarium | 400 / 1.500 / 4.000 / 9.000 | Slot 10 → 20 → 30 → 40 → 45 |

#### Level pemain
XP untuk naik dari level `n` ke `n + 1`: `60 × n`. Level maksimal 20. Setiap naik level: 40 × level baru koin dan 2 permata.

### Daftar pelayaran (24 level)

Setiap level adalah pelayaran dengan tujuan tertentu. Pelayaran terbuka berurutan. Pemain tetap bisa memancing bebas untuk mengisi level pemain dan membuka lokasi. Pelayaran yang gagal karena batas 30 lemparan tetap memberi 1 kartu sinopsis dan bisa diulang.

| Level | Nama | Lokasi | Kesulitan | Tujuan | Hadiah |
|---|---|---|---|---|---|
| 1 | Pagi di Dermaga | Dermaga Kampung | Sangat mudah | Tangkap 3 ikan | 100 koin |
| 2 | Belajar Menarik | Dermaga Kampung | Sangat mudah | Tangkap 2 kembung dan 1 sarden | 200 koin |
| 3 | Pasar Ikan Pagi | Dermaga Kampung | Sangat mudah | Jual 8 ikan | 300 koin |
| 4 | Botol Terapung | Dermaga Kampung | Mudah | Temukan 1 botol pesan dan tangkap 5 ikan | 400 koin |
| 5 | Pelabuhan Senja | Dermaga Kampung | Mudah | Tangkap 2 ikan tidak biasa | 500 koin |
| 6 | Kakap Sang Juara | Dermaga Kampung | Mudah | Tangkap 1 kakap putih atau ikan langka lain | 600 koin |
| 7 | Snorkeling Karang | Terumbu Karang | Mudah | Tangkap 3 ikan badut dan 3 ikan dokter biru | 700 koin |
| 8 | Taman Kupu-kupu | Terumbu Karang | Mudah | Tangkap 10 ikan di Terumbu Karang | 800 koin |
| 9 | Peti Karang | Terumbu Karang | Sedang | Temukan 2 peti harta | 900 koin |
| 10 | Arus Terumbu | Terumbu Karang | Sedang | Tangkap 3 ikan dengan bobot ≥ 120% | 1000 koin |
| 11 | Raja Terumbu | Terumbu Karang | Sedang | Tangkap 2 ikan langka atau 15 ikan Terumbu Karang tanpa kehilangan kail | 1100 koin |
| 12 | Berlayar Jauh | Laut Dalam | Sedang | Tangkap 5 ikan di Laut Dalam | 1200 koin |
| 13 | Malam Lentera | Laut Dalam | Sedang | Tangkap 2 cumi lentera | 1300 koin |
| 14 | Ombak Besar | Laut Dalam | Sulit | Tangkap 12 ikan Laut Dalam | 1400 koin |
| 15 | Marlin Biru | Laut Dalam | Sulit | Tangkap 1 marlin biru atau 3 ikan tidak biasa di Laut Dalam | 1500 koin |
| 16 | Kabut Danau | Danau Gunung | Sulit | Tangkap 8 ikan di Danau Gunung | 1600 koin |
| 17 | Danau Senja | Danau Gunung | Sulit | Tangkap 5 ikan tidak biasa di Danau Gunung | 1700 koin |
| 18 | Koi Pelangi | Danau Gunung | Sangat sulit | Tangkap 1 koi pelangi atau 2 ikan langka | 1800 koin |
| 19 | Hutan Bakau Pagi | Hutan Bakau | Sangat sulit | Tangkap 10 ikan di Hutan Bakau | 1900 koin |
| 20 | Lobster dan Rajungan | Hutan Bakau | Sangat sulit | Tangkap 2 lobster dan 2 rajungan | 2000 koin |
| 21 | Harta Kapal Tua | Laut Dalam | Sangat sulit | Temukan 1 peti perak atau emas | 2100 koin |
| 22 | Legenda Nusantara | Danau Gunung | Ahli | Tangkap 1 ikan legendaris | 2200 koin |
| 23 | Turnamen Agung | Hutan Bakau | Ahli | Tangkap 20 ikan dan menangkan 1 turnamen | 2300 koin |
| 24 | Master Nelayan | Semua lokasi | Ahli | Catat 40 jenis ikan di ensiklopedia | 2400 koin |

MVP memakai level 1–10, lalu 10 pelayaran tambahan berikut di dua lokasi MVP. Umpan dan syarat level pemain untuk MVP disesuaikan dengan biaya lokasi.

| Level MVP | Nama | Lokasi | Kesulitan | Tujuan | Hadiah |
|---|---|---|---|---|---|
| 11 | Lemparan Jauh | Dermaga Kampung | Mudah | Lakukan 5 lemparan dengan meteran ≥ 90% | 1100 koin |
| 12 | Bandeng Segar | Dermaga Kampung | Mudah | Tangkap 5 bandeng | 1200 koin |
| 13 | Cumi di Bawah Lampu | Dermaga Kampung | Sedang | Tangkap 3 cumi-cumi | 1300 koin |
| 14 | Ikan Kupu-kupu | Terumbu Karang | Sedang | Tangkap 4 ikan kupu-kupu | 1400 koin |
| 15 | Koleksi Dermaga | Dermaga Kampung | Sedang | Catat 7 jenis ikan Dermaga Kampung | 1500 koin |
| 16 | Ikan Buntal | Terumbu Karang | Sedang | Tangkap 4 ikan buntal | 1600 koin |
| 17 | Koin Nelayan | Dermaga Kampung | Sedang | Jual ikan senilai 500 koin | 1700 koin |
| 18 | Pesan dari Laut | Terumbu Karang | Sulit | Temukan 3 botol pesan | 1800 koin |
| 19 | Ikan Kakatua | Terumbu Karang | Sulit | Tangkap 2 ikan kakatua | 1900 koin |
| 20 | Juara Dua Lokasi | Dermaga Kampung dan Terumbu Karang | Sulit | Tangkap 15 ikan tanpa ikan lepas | 2000 koin |

### 8. Peti harta dan ekonomi

Setiap lemparan dengan umpan biasa: 88% ikan, 7% botol pesan, 5% peti harta.

| Peti | Peluang di antara peti | Isi |
|---|---|---|
| Kayu | 65% | 50–150 koin dan 3 umpan udang |
| Perak | 28% | 200–500 koin, 3 umpan berkilau, peluang 25% buku lengkap |
| Emas | 7% | 5 permata, 1 umpan bulan, 1 buku lengkap pasti |

Koin peti dikalikan 1 / 1,5 / 2 / 3 / 4 sesuai lokasi 1–5.

| Mata uang | Sumber | Kegunaan |
|---|---|---|
| Koin | Jual ikan, peti, misi; awal 50 | Lokasi, joran, umpan, perlengkapan |
| Permata | Naik level, bonus koleksi, misi; awal 5 | Umpan bulan, dekorasi akuarium |
| Sisik | Pecahkan ikan duplikat: biasa 1, tidak biasa 2, langka 5, legendaris 15 | Dekorasi akuarium dan perahu |
| XP | Setiap tangkapan | Naik level |

- Jika pemain tidak ingin menjual ikan duplikat, ikan bisa dipecah menjadi Sisik.
- Bonus koleksi: setiap lokasi dengan 9 ikan tercatat memberi 15 permata dan +5% harga jual di lokasi itu.
- Jika keranjang penuh, pemain harus menjual atau memecah ikan sebelum melempar lagi. Ikan besar tetap bisa ditangkap dan dijual langsung dengan tombol cepat.
- Tidak ada pembelian dengan uang sungguhan.

### 9. Power-up otomatis

| Power-up | Pemicu | Efek |
|---|---|---|
| Arus Tenang | Ketegangan mencapai 90%, sekali per 5 lemparan | Ketegangan langsung turun ke 60% |
| Rompi Penyelamat | 3 ikan berturut-turut lepas | Tangkapan berikutnya: waktu menyangkut ×2 dan zona hijau lebih lebar |
| Kabar Burung Camar | Setiap 10 lemparan | 3 lemparan berikutnya waktu tunggu dikurangi 50% |
| Pasar Ramai | Saat menjual minimal 10 ikan, peluang 20% | Nilai penjualan +30% |
| Kompas Harta | 30 lemparan tanpa peti | Lemparan berikutnya mengangkat peti kayu |

Semua aktif sendiri tanpa pop-up. Ikon kecil muncul di bawah bilah atas.

### 10. Hadiah buku

Botol pesan dan peti harta membawa buku best-seller terkenal. Nanti buku memakai **sampul asli**, judul, dan penulis. Sinopsis diambil dari [daftar buku kafe](../../BUKU-HADIAH.md).

| Kejadian | Hadiah |
|---|---|
| Botol pesan | 20% buku lengkap, 80% 1 kartu sinopsis |
| Peti kayu | 10% buku lengkap, jika tidak 1 kartu sinopsis |
| Peti perak | 25% buku lengkap, jika tidak 1 kartu sinopsis |
| Peti emas | 1 buku lengkap |
| Ikan legendaris pertama dari suatu jenis | 1 buku lengkap |
| Ikan lepas atau tali putus | Tetap **1 kartu sinopsis** |
| Keranjang penuh dan perjalanan selesai tanpa ikan langka | Tidak ada hadiah tambahan |

Buku awal yang cocok untuk MVP: The Alchemist, The Little Prince, Laskar Pelangi, The Hobbit, Harry Potter and the Philosopher's Stone, Charlotte's Web, Ready Player One, Life of Pi (Yann Martel), dan The Old Man and the Sea (Ernest Hemingway). Versi penuh memakai 28 buku dari daftar kafe ditambah Life of Pi dan The Old Man and the Sea.

- Sinopsis tambahan: **Life of Pi**, remaja India bertahan hidup di sekoci bersama seekor harimau. **The Old Man and the Sea**, nelayan tua berjuang menangkap ikan marlin raksasa.
- 3 kartu sinopsis buku yang sama menjadi 1 buku lengkap.
- Pilih buku yang belum dimiliki. Duplikat diganti 5 permata.
- Hadiah masuk otomatis dengan tanda kecil di ikon rak buku, dan dikirim ke rak portal Semuaide GitHub.
- Tidak memakai Mindset, Essentialism, Principles, atau Start with Why.

### 11. Misi harian

Reset pukul 00.00 WIB. Setiap hari ada 3 misi acak.

| Misi | Target | Hadiah |
|---|---|---|
| Tangkap ikan | 10 ikan | 120 koin |
| Tangkap ikan langka | 1 ikan langka atau legendaris | 3 umpan berkilau |
| Jual ikan | 8 ikan | 100 koin |
| Temukan harta | 2 botol atau peti | 2 permata |
| Ikan besar | 2 ikan dengan bobot ≥ 120% | 150 koin |
| Kunjungi lokasi | Tangkap 3 ikan di 2 lokasi berbeda | 5 umpan udang |
| Lemparan jauh | 5 lemparan dengan meteran ≥ 90% | 80 koin |

Bonus menyelesaikan 3 misi: 5 permata dan 1 kartu sinopsis. Hadiah masuk otomatis.

Event mingguan: Turnamen Mancing setiap Sabtu–Minggu. Tiga sesi, masing-masing 10 lemparan. Juara berdasarkan total berat skor (biasa 1, tidak biasa 2, langka 5, legendaris 10) melawan 3 nelayan NPC. Menang memberi 10 permata. Kalah turnamen tetap memberi 1 kartu sinopsis.

### 12. Layar UI

| Layar | Isi |
|---|---|
| Menu utama | Mulai, lanjutkan, pengaturan |
| Peta Nusantara | 5 lokasi, syarat level, biaya buka |
| Bermain | Atas: koin, lokasi, waktu, kapasitas keranjang. Tengah: air dan pelampung. Samping: bar ketegangan. Bawah: tombol lempar/tarik dan pilihan umpan |
| Hasil tangkapan | Panel kecil di bawah tanpa menutup air: gambar ikan, nama, berat, tombol jual dan simpan |
| Keranjang | Isi ikan, jual semua, pecah menjadi Sisik |
| Ensiklopedia dan akuarium | Ikan yang sudah ditemukan, rekor berat, siluet ikan yang belum ada |
| Toko nelayan | Joran, umpan, perlengkapan |
| Rak buku | Buku lengkap dan kartu sinopsis |
| Misi dan turnamen | Misi harian dan skor turnamen |
| Pengaturan | Musik, efek suara, getar, ekspor dan impor |

### 13. Simpanan

- Kunci localStorage: `semuaide_mancing_nusantara_v1`.
- Simpan otomatis setiap selesai satu lemparan, setiap 10 detik, serta saat `visibilitychange` dan `pagehide`.
- Data: `version`, `lastSaved`, `level`, `xp`, `coins`, `gems`, `scales`, `location`, `locationsUnlocked`, `rods`, `bait`, `gear`, `basket`, `collection`, `aquarium`, `pity`, `books`, `daily`, `settings`.
- Migrasi versi lama tanpa menghapus data. Ekspor dan impor di pengaturan. Jika localStorage tidak tersedia, tampilkan peringatan kecil.

### 14. Cakupan MVP dan setelahnya

#### MVP
- 2 lokasi: Dermaga Kampung dan Terumbu Karang.
- 15 ikan: 9 ikan Dermaga Kampung dan 6 ikan pertama Terumbu Karang.
- 3 joran pertama, 3 umpan pertama.
- Koleksi ikan, botol pesan, peti harta, hadiah buku.
- Misi harian, power-up otomatis, simpanan localStorage.
- 3D low-poly, robots.txt dan `noindex, nofollow`.

#### Setelahnya
- 5 lokasi, 45 ikan, 6 joran, 6 umpan.
- Perahu, akuarium dekoratif, siklus siang-malam.
- Turnamen mingguan dan ikan boss dengan kontrol kiri-kanan.
- Memancing bersama teman lewat papan skor.

Tunjukkan screenshot preview HP dan tunggu persetujuan pemilik sebelum publikasi di akun `semuaide`.
