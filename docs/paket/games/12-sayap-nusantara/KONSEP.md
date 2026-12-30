# Sayap Nusantara (nama lama: Galaksi Tembak)

**Status:** konsep, belum ada kode game. **Jumlah level:** 20. **Kunci simpanan:** `semuaide_shmup_v1`. **Usulan repo:** `semuaide/sayap-nusantara`.

## Identitas dan urutan prioritas
Baca juga [aturan wajib](../../ATURAN-WAJIB.md), [panduan visual](../../PANDUAN-VISUAL.md), [panduan teknis](../../TEKNIS.md), dan [tugas build](TUGAS-BUILD.md).

Bagian A dan B di bawah **mengalahkan** dokumen konsep asli pada bagian C jika berbeda. Hal yang disebut "usulan" adalah tambahan untuk melengkapi paket dan dapat diubah oleh pemilik.

![Sayap Nusantara (nama lama: Galaksi Tembak) — gambar.jpg](gambar.jpg)

## A. Deskripsi gambar referensi
- Kamera shooter **dari belakang**, sedikit tinggi, mengikuti pesawat baling-baling abu-abu dengan sayap hijau dan aksen merah. Pilot memakai helm.
- Di atas, **benteng kapal udara** raksasa abu-abu dengan jendela merah, dikelilingi beberapa kapal udara kecil yang menembak.
- Latar berupa kepulauan terapung di atas laut biru, candi, pohon palem, dan awan. Ada **buku emas** bercahaya yang melayang di udara.
- Ledakan jingga memecahkan batu menjadi serpihan low-poly.
- HUD: kiri atas **3 hati**, kanan atas **Skor 48.200**, kiri bawah **Bom x2** dengan ikon bom merah. Tidak ada joystick yang terlihat.

## B. Penyesuaian mengikuti gambar
- Dokumen lama bertema luar angkasa. **Ubah tema menjadi langit Nusantara** sesuai gambar, dengan mekanik, jumlah musuh, HP, ekonomi, dan hadiah yang tetap.
- Nama usulan: **Sayap Nusantara**. Konfirmasikan nama kepada pemilik. Kunci simpanan tetap semuaide_shmup_v1.
- Gunakan tabel nama pengganti berikut:

| Level | Nama baru | Penyesuaian visual |
|---|---|---|
| 1 | Langit Desa Pesisir | Mulai terbang di atas laut dan desa |
| 2 | Kepulauan Awan | Batu terapung yang bisa dihancurkan |
| 3 | Lembah Candi | Candi di atas pulau terapung |
| 4 | Cincin Puing Puri | Puing reruntuhan |
| 5 | Benteng Udara Merah | Bos kapal udara Garuda Besi |
| 6 | Awan Senja Ungu | Awan ungu |
| 7 | Puri Terbengkalai | Menara tetap di pulau |
| 8 | Hujan Batu Langit | Batu melintas diagonal |
| 9 | Labirin Batu Terapung | Batu pecah menjadi dua |
| 10 | Ratu Awan Senja | Bos kapal udara Ratu Senja |
| 11 | Padang Savana | Dataran kering |
| 12 | Badai Samudra | Hujan dan angin |
| 13 | Puncak Salju | Gunung bersalju |
| 14 | Sabuk Pulau Terpencil | Pulau-pulau kecil |
| 15 | Benteng Kristal Es | Bos Benteng Kristal |
| 16 | Pusaran Angin | Pusaran menarik pesawat ke tengah |
| 17 | Armada Bayangan | Langit malam berkabut |
| 18 | Benteng Matahari | Matahari dan dinding energi |
| 19 | Gerbang Langit | Gerbang candi raksasa |
| 20 | Inti Benteng Niskala | Bos akhir tiga fase |

- Bos **Ratu Nebula → Ratu Senja**, **Niskala → Benteng Niskala**, pesawat **Komodo Bintang → Komodo Langit**. Asteroid, komet, meteor, dan menara stasiun diubah tampilannya menjadi batu terbang dan menara pulau. Peta galaksi menjadi **peta langit Nusantara**.
- Kamera mengikuti di belakang pesawat seperti gambar. Pesawat bergerak ke kiri, kanan, dan sedikit atas-bawah dengan seret relatif.
- **Bom:** pemain mulai dengan 2 bom dan dapat menekannya sebagai aksi permainan untuk menghapus peluru musuh dan memberi kerusakan area (usulan: 100 kerusakan). Kapsul bom menambah 1 bom, maksimal 3. Bom Pembersih otomatis dari dokumen tetap aktif sekali per level sebagai penyelamat dan tidak memakai bom manual.
- Buku emas terbang adalah koleksi di level. Usulan: mengambilnya menambah peluang hadiah buku lengkap sebesar 10 poin persentase jika menang, maksimal sekali per level.
- Tambahkan tombol jeda kecil di pojok atas. Peluru musuh harus sangat jelas; kurangi ledakan yang menutupi peluru.

### Audio
Musik orkestra petualangan dengan gamelan dan drum. Efek: mesin baling-baling, tembakan, ledakan, bom, mengambil buku emas, dan peringatan bos.

## C. Dokumen konsep lengkap
Status: konsep, belum dibangun. Gaya visual **3D low-poly**, semua teks antarmuka berbahasa Indonesia. Angka di bawah adalah nilai awal untuk pengujian.

Game tembak-menembak vertikal dengan pesawat kecil yang menjelajahi angkasa dan menghadapi kapal induk di akhir setiap sektor. Tampilan potret. Satu level berlangsung 2–4 menit.

### 1. Core loop

1. Pilih misi dan pesawat di hanggar.
2. Terbang sambil menembak otomatis dan menghindari pola peluru.
3. Kumpulkan kristal dan kalahkan bos sektor.
4. Terima bintang, koin, dan suku cadang.
5. Tingkatkan pesawat untuk misi berikutnya.

### 2. Kontrol sentuh di HP

- Sentuh dan geser di mana saja pada layar untuk menggerakkan pesawat secara relatif. Pesawat tidak bergerak tepat di bawah jari sehingga tetap terlihat.
- Tembakan utama berlangsung otomatis.
- Joystick virtual di kiri tersedia sebagai pilihan.
- Tombol jeda berada di pojok kanan atas.
- Titik inti pesawat diberi titik putih kecil agar area tabrakan mudah dilihat. Peluru musuh memakai bentuk dan tepi terang.

Tombol penting berukuran minimal 48 × 48 piksel CSS dan mendukung banyak jari. Game otomatis dijeda saat aplikasi atau tab berpindah ke latar belakang.

### 3. Level (20 level)

| Level | Nama / tema | Kesulitan | Tujuan | Mekanik baru |
|---|---|---|---|---|
| 1 | Orbit Bumi | Sangat mudah | Hancurkan 20 musuh | Tembakan lurus dasar |
| 2 | Sabuk Satelit | Mudah | Bertahan 90 detik dan hancurkan 25 musuh | Asteroid yang bisa dihancurkan |
| 3 | Sisi Bulan | Mudah | Hancurkan 30 musuh | Musuh menembak menyebar tiga arah |
| 4 | Cincin Puing | Mudah | Hancurkan 35 musuh | Formasi musuh bergerak sinusoidal |
| 5 | Kapal Induk Merah | Sedang | Kalahkan Kapal Induk Garuda Besi | Bos dua fase |
| 6 | Nebula Ungu | Sedang | Hancurkan 35 musuh | Musuh berpelindung depan |
| 7 | Stasiun Terbengkalai | Sedang | Hancurkan 40 musuh | Menara tetap |
| 8 | Komet Biru | Sedang | Bertahan 120 detik | Komet melintas diagonal dengan peringatan |
| 9 | Labirin Meteor | Sulit | Hancurkan 40 musuh | Meteor pecah menjadi dua bagian kecil |
| 10 | Kapal Induk Nebula | Sulit | Kalahkan Ratu Nebula | Bos spiral dan panggilan musuh |
| 11 | Gurun Mars | Sedang | Hancurkan 45 musuh | Laser musuh yang membutuhkan waktu pengisian 1 detik |
| 12 | Badai Jupiter | Sulit | Bertahan 120 detik | Arus angin yang menggeser pesawat |
| 13 | Bulan Es | Sulit | Hancurkan 45 musuh | Musuh penyembuh |
| 14 | Sabuk Saturnus | Sangat sulit | Hancurkan 50 musuh | Peluru pelacak lambat |
| 15 | Kapal Induk Es | Sangat sulit | Kalahkan Benteng Kristal | Bos dengan tiga titik lemah |
| 16 | Pusaran Lubang Hitam | Sangat sulit | Bertahan 150 detik | Gravitasi menarik pesawat ke tengah |
| 17 | Armada Bayangan | Sangat sulit | Hancurkan 55 musuh | Musuh menghilang sesaat sebelum menembak |
| 18 | Benteng Matahari | Sangat sulit | Hancurkan 55 musuh | Dinding energi yang membuka celah bergantian |
| 19 | Gerbang Dimensi | Sangat sulit | Hancurkan 60 musuh | Gabungan semua musuh biasa |
| 20 | Inti Galaksi | Sangat sulit | Kalahkan Kapal Induk Niskala | Bos akhir tiga fase |

Pemain memulai level dengan 3 nyawa; pesawat memiliki 1 HP per nyawa dan kebal 2 detik setelah terkena. Bintang: 3 jika tidak kehilangan nyawa, 2 jika kehilangan 1 nyawa, 1 jika kehilangan 2 nyawa atau lebih tetapi tetap menang. Kalah saat nyawa habis. Setiap pola berbahaya memberi tanda awal minimal 0,6 detik dan selalu menyisakan celah untuk menghindar. Skala HP musuh = HP dasar × (1 + 0,10 × (level − 1)).

Menyelesaikan satu level dengan minimal 1 bintang membuka level berikutnya. Semua level bisa dimainkan ulang.

### 4. Progres dan ekonomi

Mata uang: koin dan permata.
- Menang pertama level n: 80 + 8 × n koin. Kemenangan ulang: 35 koin. Kalah: 15 koin.
- Kristal yang dijatuhkan musuh bernilai 1 koin; maksimal 30 kristal per level. Bos pertama kali memberi 3 permata.
- Pemain mulai dengan 100 koin.
- Upgrade senjata, kecepatan, dan magnet masing-masing 5 tingkat. Biaya tingkat k = 180 × k koin.
- Senjata: +10% kerusakan per tingkat. Kecepatan: +5% per tingkat. Magnet: radius +15 piksel per tingkat dari dasar 30 piksel.
- Pesawat tambahan dibeli di hanggar; upgrade berlaku untuk semua pesawat.

Bintang terbaik saja yang disimpan. Setiap kenaikan bintang pertama kali memberi tambahan 25 koin. Permata hanya diperoleh dari bermain, tanpa pembelian uang sungguhan.

### 5. Musuh dan pesawat

| Musuh | HP dasar | Perilaku |
|---|---|---|
| Drone Merah | 12 | Terbang lurus, menembak satu peluru setiap 2 detik |
| Sayap Ungu | 20 | Bergerak sinusoidal, tembakan kipas 3 peluru |
| Asteroid | 30 | Melayang tanpa menembak, rusak saat ditabrak |
| Pelindung | 45 | Mengurangi kerusakan dari depan 40%; rudal samping mengabaikan pelindung |
| Menara Stasiun | 60 | Berdiam di layar 8 detik dan menembak ke arah pemain |
| Penyembuh | 25 | Memulihkan musuh terdekat 5 HP setiap 2 detik |
| Bayangan | 35 | Menghilang 1 detik, muncul kembali, lalu menembak |
| Kapal Induk Garuda Besi | 600 | Fase 1 tembakan kipas; fase 2 dua lajur laser |
| Ratu Nebula | 850 | Peluru spiral dan memanggil drone |
| Benteng Kristal | 1.100 | Tiga titik lemah; inti terbuka setelah dua meriam hancur |
| Niskala | 1.600 | Tiga fase: cincin peluru, laser bergantian, dan gabungan keduanya |

| Pesawat | Harga | Serangan |
|---|---|---|
| Cenderawasih | Gratis | Dua tembakan lurus, 3 kerusakan per tembakan, 4 tembakan/detik |
| Elang Laut | 800 koin | Tiga tembakan menyebar, 2 kerusakan per tembakan |
| Komodo Bintang | 1.200 koin | Satu laser, 14 kerusakan/detik, menembus 2 musuh |

### 6. Power-up otomatis

| Power-up | Pemicu dan efek |
|---|---|
| Perisai Bintang | Diambil dengan melewati kapsul perisai; menahan 1 serangan selama maksimal 10 detik |
| Tembakan Ganda | Setiap 15 musuh hancur, laju tembak +50% selama 6 detik |
| Bom Pembersih | Saat nyawa tersisa 1 dan terkena serangan berikutnya, bom otomatis mencegah kehilangan nyawa dan menghapus semua peluru musuh; 1 kali per level |
| Rudal Pendamping | Kapsul rudal langsung memanggil 2 drone selama 8 detik |
| Magnet Kristal | Aktif otomatis 5 detik setiap kali 10 musuh dihancurkan |

Semua power-up aktif sendiri saat syaratnya terpenuhi. Tidak ada pop-up dan permainan tidak berhenti; penandanya hanya ikon kecil dan kilau kecil di layar permainan.

### 7. Misi harian

Tiga misi di bawah berganti setiap pukul 00.00 WIB. Hadiah diambil dari layar misi setelah bermain.

| Misi | Hadiah |
|---|---|
| Hancurkan 100 musuh | 100 koin |
| Selesaikan 3 misi | 80 koin |
| Kumpulkan 40 kristal | 60 koin |

Menyelesaikan ketiga misi memberi tambahan 2 permata. Login 3 hari berturut-turut memberi 1 kartu sinopsis; hari ke-7 memberi 1 kartu buku lengkap.

### 8. Hadiah buku

Pertama kali mengalahkan setiap bos (level 5, 10, 15, dan 20) memberi 1 kartu buku lengkap. Kemenangan ulang melawan bos memiliki peluang 30% memberi kartu buku lengkap.

| # | Buku best-seller | Penulis |
|---|---|---|
| 1 | Dune | Frank Herbert |
| 2 | Ready Player One | Ernest Cline |
| 3 | The Little Prince | Antoine de Saint-Exupéry |
| 4 | The Lord of the Rings | J.R.R. Tolkien |
| 5 | The Hunger Games | Suzanne Collins |
| 6 | Harry Potter and the Philosopher's Stone | J.K. Rowling |

- Nanti kartu memakai **sampul asli** buku. Judul asli dan nama penulis tetap seperti terbitannya; sinopsis ditulis ulang dalam bahasa Indonesia.
- Menang biasa: peluang 15% mendapat 1 kartu buku lengkap; jika tidak, 1 kartu sinopsis.
- **Kalah tetap memberi 1 kartu sinopsis**, termasuk menyerah setelah permainan dimulai. Meninggalkan tutorial sebelum memulai tidak dihitung.
- 3 kartu sinopsis buku yang sama menjadi 1 kartu buku lengkap, lalu masuk rak portal Semuaide.
- Kartu mengutamakan buku yang belum dimiliki. Buku lengkap ganda diganti 2 permata; kartu sinopsis untuk buku yang sudah dimiliki diganti 20 koin.
- Mindset, Essentialism, Principles, dan Start with Why tidak dipakai.

### 9. Layar UI

Layar khusus: peta galaksi, hanggar pesawat dan upgrade, layar pertempuran dengan nyawa serta bilah HP bos, dan ensiklopedia musuh.

Layar bersama: menu utama, peta level, hasil menang atau kalah (bintang, koin, hadiah buku), toko, misi harian, rak buku, serta pengaturan suara, getaran, dan kontrol kidal.

### 10. Penyimpanan

- Kunci localStorage: `semuaide_shmup_v1`.
- Isi JSON: versi data, level terbuka, bintang terbaik, koin, permata, upgrade, koleksi buku, kartu sinopsis, misi harian beserta tanggalnya, dan pengaturan.
- Tambahan khusus: pesawat yang dimiliki dan dipilih, skor tertinggi, dan jumlah musuh yang dihancurkan.
- Simpan otomatis setelah setiap level selesai, pembelian, dan perubahan pengaturan. Game tetap bisa dimainkan jika penyimpanan gagal, dengan peringatan kecil di layar pengaturan.

### 11. MVP dan pengembangan lanjutan

**MVP**
- 20 misi dengan 4 bos.
- 2 pesawat, 5 musuh biasa, dan kontrol geser relatif.

MVP tetap memiliki minimal **20 level**, semua power-up otomatis, hadiah buku termasuk hadiah saat kalah, serta robots.txt (`User-agent: *` / `Disallow: /`) dan meta `noindex, nofollow` di setiap halaman.

**Pengembangan lanjutan**
- Pesawat ketiga, semua musuh, dan 10 misi tambahan.
- Mode bertahan tanpa akhir dan mode dua pemain lokal.

Peluncuran hanya di akun semuaide setelah pemilik meninjau preview HP dan menyetujui publikasi.
