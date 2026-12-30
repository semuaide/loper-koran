# Candi Hilang

**Status:** konsep, belum ada kode game. **Jumlah level:** 32. **Kunci simpanan:** `semuaide_candi_hilang_v1`. **Usulan repo:** `semuaide/candi-hilang`.

## Identitas dan urutan prioritas
Baca juga [aturan wajib](../../ATURAN-WAJIB.md), [panduan visual](../../PANDUAN-VISUAL.md), [panduan teknis](../../TEKNIS.md), dan [tugas build](TUGAS-BUILD.md).

Bagian A dan B di bawah **mengalahkan** dokumen konsep asli pada bagian C jika berbeda. Hal yang disebut "usulan" adalah tambahan untuk melengkapi paket dan dapat diubah oleh pemilik.

![Candi Hilang — gambar.jpg](gambar.jpg)

## A. Deskripsi gambar referensi
- Platformer **tampak samping 2,5D** dalam layar potret. Langit biru cerah, awan low-poly, gunung berapi, sawah terasering, sungai, pohon palem, dan rumah desa beratap merah.
- Pahlawan berambut cokelat runcing dengan **ikat kepala merah**, rompi penjelajah hijau, kaus putih, celana pendek cokelat, sarung tangan, sepatu bot, dan ransel. Ia melompat di antara platform rumput-tanah dan jembatan kayu kecil; jejak titik putih menunjukkan lintasan lompatan.
- Tiga buku terbuka **bersinar ungu** melayang di udara. Ada duri abu-abu dan **kumbang cokelat**.
- HUD atas memakai panel krem: **Level 7** dengan ikon perisai, **3 hati**, dan **Halaman 12/20**. Gambar tidak menampilkan tombol kontrol.

## B. Penyesuaian mengikuti gambar
- Game ini **berbeda** dari Kancil Cilik dan Candi Rimba. Candi Hilang dimainkan menyamping oleh penjelajah manusia; Kancil sebagian besar dimainkan dari belakang.
- Gunakan layar **potret** seperti gambar, menggantikan keterangan landscape lama. Kamera mengikuti pemain ke kanan dan memperlihatkan jalur di depan.
- Pahlawan mengikuti gambar. Nama pahlawan belum ditentukan; usulan **Ardi Penjelajah**.
- Tambahkan tombol bulat semi-transparan: kiri/kanan di bawah kiri, **Lompat** dan kemampuan lain di bawah kanan, serta tombol jeda kecil di dekat HUD.
- Anggap **Level 7** pada gambar sebagai level ke-7 secara berurutan, yaitu **1-7 Jembatan Rotan**. Buat suasana level itu seperti gambar: desa, sawah terasering, sungai, dan gunung berapi di kejauhan.
- **Penyesuaian usulan halaman buku:** setiap level menyediakan **20 halaman buku**, sehingga HUD menampilkan misalnya **Halaman 12/20**.
  - Bintang ketiga: selesai, kumpulkan minimal 60% koin, dan minimal **15 dari 20** halaman.
  - Menang dengan minimal 15 halaman: peluang 30% buku lengkap; jika tidak, 1 kartu sinopsis. Menang dengan kurang dari 15 halaman: 1 kartu sinopsis.
  - Setiap **20 halaman akumulatif** memberi 1 buku lengkap; sisa halaman dibawa ke hitungan berikutnya. Bos juga menjatuhkan 20 halaman.
  - Misi harian mengumpulkan halaman berubah menjadi 20 halaman.
  - Jika pemilik lebih suka mempertahankan aturan 3 halaman per level, gunakan dokumen asli.
- Ganti satuan piksel menjadi satuan dunia: 1 petak = 1 meter. Jalan 2,5 m/dtk dan lari 4 m/dtk sebagai nilai awal.
- Aturan lama membatasi percobaan (3 percobaan, pulih setiap 10 menit). Usulan bawaan: hilangkan batas percobaan agar pemain dapat mencoba lagi langsung. Ganti upgrade Kantung Nyawa dengan upgrade lain yang setara, misalnya pelindung awal. Tetap beri kartu sinopsis saat kalah.
- Double jump terbuka setelah level **1-3** pada versi penuh; untuk prototipe buka setelah 1-2 sesuai dokumen.

### Audio
Musik petualangan cerah dengan marimba, angklung, dan suling. Efek: lompat, mendarat, mengambil halaman buku, menginjak kumbang, terkena duri, dan melewati pos pemeriksaan.

## C. Dokumen konsep lengkap
Status: konsep. 
Nama: Candi Hilang.
Angka di dokumen ini adalah nilai awal untuk disetel saat uji coba.

### 1. Ringkasan

Seorang penjelajah muda mencari candi yang hilang di tengah hutan. Ia berlari dan melompat di atas reruntuhan, menghindari duri dan kumbang, serta mengumpulkan koin dan halaman buku.

- Tampilan: landscape HP, tampak samping dengan pengguliran ke kanan.
- Durasi satu level: 2–4 menit. Level bos: 3–5 menit.
- Isi penuh: 4 dunia × 8 level = 32 level. Level ke-8 setiap dunia adalah bos.

### 2. Core loop

1. Pilih level di peta dunia.
2. Lari, lompat, injak musuh, dan hindari rintangan.
3. Kumpulkan koin dan 3 halaman buku di setiap level.
4. Lewati pos periksa di tengah level.
5. Capai gerbang candi atau kalahkan bos.
6. Terima bintang, koin, dan hadiah buku.
7. Beli upgrade permanen, buka kemampuan baru, lalu lanjut ke level berikutnya.

### 3. Kontrol sentuh

| Gerakan | Fungsi |
|---|---|
| Tahan tombol kiri atau kanan di kiri bawah | Berjalan; setelah 0,4 detik karakter berlari |
| Tombol lompat di kanan bawah | Lompat. Tahan sebentar untuk lompatan tinggi, ketuk cepat untuk lompatan pendek |
| Ketuk lompat lagi di udara | Double jump, setelah kemampuan terbuka |
| Tombol dash | Dash ke arah hadap, setelah kemampuan terbuka |
| Geser ke bawah pada area kiri | Menunduk atau jatuh menembus platform tipis |
| Tahan tombol arah saat menempel dinding | Meluncur pelan di dinding (dunia 3) |
| Ketuk tombol jeda di kanan atas | Jeda game |

Tombol semi-transparan, minimal 56 × 56 piksel CSS. Mendukung multitouch agar bisa berlari dan melompat bersamaan. Tombol bisa ditukar untuk pengguna kidal.

### 4. Aturan dasar dan kemampuan

| Hal | Nilai awal |
|---|---|
| Nyawa | 3 percobaan; pulih 1 percobaan setiap 10 menit |
| Hati per percobaan | 3 |
| Waktu kebal setelah terkena | 1,5 detik |
| Kecepatan jalan / lari | 80 / 130 piksel per detik |
| Tinggi lompatan | Lompat pendek 2 petak, lompat penuh 3,5 petak |
| Coyote time | 0,1 detik setelah meninggalkan tepi |
| Jump buffer | 0,12 detik |
| Pos periksa | 1 di tengah level; saat mati kembali ke pos dengan 3 hati |
| Jatuh ke jurang | Kehilangan 1 hati dan kembali ke tanah aman terakhir; jika hati habis, kalah |
| Durasi maksimum level | 5 menit; waktu habis dihitung kalah |

Nyawa hanya berkurang jika pemain kalah seluruhnya. Jika nyawa habis, level yang sudah selesai tetap bisa dimainkan ulang tanpa hadiah tambahan.

| Kemampuan | Terbuka | Efek |
|---|---|---|
| Lompat | Awal | Lompat dan menginjak musuh |
| Double jump | Selesai 1-3 | Lompat sekali lagi di udara, tinggi 2,5 petak; di MVP terbuka setelah 1-2 |
| Dash | Selesai 2-2 | Melaju 4 petak, kebal 0,15 detik; jeda 1 detik; satu kali di udara |
| Luncur dinding | Selesai 3-1 | Meluncur di dinding dan lompat dinding |
| Hentakan tanah | Selesai 3-6 | Di udara, geser ke bawah lalu ketuk lompat untuk menghantam dan memecahkan blok retak |

#### Bintang
- 1 bintang: selesai.
- 2 bintang: selesai dan mengumpulkan minimal 60% koin.
- 3 bintang: selesai, mengumpulkan minimal 60% koin, dan mengambil 3 halaman buku.
- MVP memakai level 1-1 sampai 1-5 biasa dan 1-6 bos. Ability double jump tetap tersedia.

### 5. Dunia dan level

| Dunia | Tema | Bahaya utama | Kemampuan yang dikenalkan | Hadiah pertama kali mengalahkan bos |
|---|---|---|---|---|
| 1 | Hutan Keliling Candi | Duri, semak, lubang | Double jump | 300 koin, 10 permata, 1 buku lengkap |
| 2 | Candi Batu | Platform bergerak, panah jebakan | Dash | 500 koin, 10 permata, 1 buku lengkap |
| 3 | Gua Kristal | Gelap, stalaktit jatuh, dinding licin | Luncur dinding, hentakan tanah | 800 koin, 15 permata, 1 buku lengkap |
| 4 | Gunung Api | Lava, batu api, platform runtuh | Gabungan semua kemampuan | 1.200 koin, 20 permata, 2 buku lengkap |

| Level | Pelajaran level | Jumlah koin | Hadiah penyelesaian pertama | Ulangi level |
|---|---|---|---|---|
| x-1 | Gerakan dan lompat dasar sesuai dunia | 40 | 50 | 10 |
| x-2 | Musuh dan menginjak | 50 | 60 | 10 |
| x-3 | Rintangan vertikal | 55 | 70 | 15 |
| x-4 | Platform bergerak atau rapuh | 60 | 80 | 15 |
| x-5 | Kemampuan baru dipakai bersama rintangan | 65 | 90 | 20 |
| x-6 | Jalur rahasia | 70 | 100 | 20 |
| x-7 | Tantangan gabungan | 80 | 120 | 25 |
| x-8 | Bos | 30 | Lihat tabel dunia | 40 |

- Koin dunia 2, 3, dan 4 dari hadiah penyelesaian dikalikan 1,5, 2, dan 2,5.
- Setiap koin yang dipungut juga masuk ke dompet, tetapi saat mengulang level hanya 50% koin yang dipungut yang disimpan. Level memberi maksimal 80 koin yang tersebar.
- Level berikutnya terbuka setelah menyelesaikan level sebelumnya. Dunia berikutnya terbuka setelah bos dunia sebelumnya kalah.
- Bos juga menjatuhkan 3 halaman buku, sehingga aturan bintang tetap sama.

#### Rincian dunia
| Dunia | Nama-nama level |
|---|---|
| 1 | Gerbang Akar, Jalan Bambu, Pohon Beringin, Sungai Tua, Air Terjun, Rumah Pohon, Jembatan Rotan, Arena Raja Kumbang |
| 2 | Tangga Seribu, Pelataran Relief, Lorong Panah, Arca Penjaga, Menara Miring, Ruang Rahasia, Puncak Candi, Aula Golem |
| 3 | Mulut Gua, Danau Kristal, Terowongan Kelelawar, Tebing Gema, Sungai Bawah Tanah, Tambang Tua, Inti Kristal, Sarang Ular Giok |
| 4 | Kaki Gunung, Sungai Lava, Hutan Abu, Jembatan Obsidian, Kawah Kecil, Bengkel Kuno, Jalur Erupsi, Kawah Utama |

#### Daftar lengkap 32 level
MVP memakai 1-1 sampai 1-5, lalu bos Raja Kumbang sebagai level 1-6. Level 1-6 dan 1-7 dari tabel ini ditambahkan setelah MVP.

| Level | Nama | Tema | Kesulitan | Tujuan |
|---|---|---|---|---|
| 1-1 | Gerbang Akar | Hutan | Sangat mudah | Capai gerbang candi dan kumpulkan 20 koin |
| 1-2 | Jalan Bambu | Hutan | Mudah | Kalahkan 5 musuh dan capai gerbang |
| 1-3 | Pohon Beringin | Hutan | Mudah | Naiki lereng dan ambil 3 halaman buku untuk 3 bintang |
| 1-4 | Sungai Tua | Hutan | Sedang | Lewati 8 platform bergerak atau rapuh |
| 1-5 | Air Terjun | Hutan | Sedang | Gunakan kemampuan dunia dan capai gerbang dalam 3 menit |
| 1-6 | Rumah Pohon | Hutan | Sulit | Temukan Pecahan Relief dan capai gerbang |
| 1-7 | Jembatan Rotan | Hutan | Sangat sulit | Capai gerbang dengan koin minimal 60% |
| 1-8 | Arena Raja Kumbang | Hutan | Sedang | Kalahkan Raja Kumbang |
| 2-1 | Tangga Seribu | Candi | Mudah | Capai gerbang candi dan kumpulkan 20 koin |
| 2-2 | Pelataran Relief | Candi | Mudah | Kalahkan 5 musuh dan capai gerbang |
| 2-3 | Lorong Panah | Candi | Sedang | Naiki lereng dan ambil 3 halaman buku untuk 3 bintang |
| 2-4 | Arca Penjaga | Candi | Sedang | Lewati 8 platform bergerak atau rapuh |
| 2-5 | Menara Miring | Candi | Sulit | Gunakan kemampuan dunia dan capai gerbang dalam 3 menit |
| 2-6 | Ruang Rahasia | Candi | Sangat sulit | Temukan Pecahan Relief dan capai gerbang |
| 2-7 | Puncak Candi | Candi | Sangat sulit | Capai gerbang dengan koin minimal 60% |
| 2-8 | Aula Golem | Candi | Sulit | Kalahkan Golem Candi |
| 3-1 | Mulut Gua | Gua | Mudah | Capai gerbang candi dan kumpulkan 20 koin |
| 3-2 | Danau Kristal | Gua | Sedang | Kalahkan 5 musuh dan capai gerbang |
| 3-3 | Terowongan Kelelawar | Gua | Sedang | Naiki lereng dan ambil 3 halaman buku untuk 3 bintang |
| 3-4 | Tebing Gema | Gua | Sulit | Lewati 8 platform bergerak atau rapuh |
| 3-5 | Sungai Bawah Tanah | Gua | Sangat sulit | Gunakan kemampuan dunia dan capai gerbang dalam 3 menit |
| 3-6 | Tambang Tua | Gua | Sangat sulit | Temukan Pecahan Relief dan capai gerbang |
| 3-7 | Inti Kristal | Gua | Sangat sulit | Capai gerbang dengan koin minimal 60% |
| 3-8 | Sarang Ular Giok | Gua | Sangat sulit | Kalahkan Ular Giok |
| 4-1 | Kaki Gunung | Gunung api | Sedang | Capai gerbang candi dan kumpulkan 20 koin |
| 4-2 | Sungai Lava | Gunung api | Sedang | Kalahkan 5 musuh dan capai gerbang |
| 4-3 | Hutan Abu | Gunung api | Sulit | Naiki lereng dan ambil 3 halaman buku untuk 3 bintang |
| 4-4 | Jembatan Obsidian | Gunung api | Sangat sulit | Lewati 8 platform bergerak atau rapuh |
| 4-5 | Kawah Kecil | Gunung api | Sangat sulit | Gunakan kemampuan dunia dan capai gerbang dalam 3 menit |
| 4-6 | Bengkel Kuno | Gunung api | Sangat sulit | Temukan Pecahan Relief dan capai gerbang |
| 4-7 | Jalur Erupsi | Gunung api | Sangat sulit | Capai gerbang dengan koin minimal 60% |
| 4-8 | Kawah Utama | Gunung api | Ahli | Kalahkan Naga Lahar |

### 6. Musuh dan bos

| Musuh | Dunia | HP | Perilaku | Kerusakan | Koin |
|---|---|---|---|---|---|
| Kumbang hijau | 1 | 1 | Berjalan bolak-balik pelan | 1 | 3 |
| Laba-laba kecil | 1, 3 | 1 | Bergantung dan turun naik di sarang | 1 | 4 |
| Kelelawar | 1, 2, 3 | 1 | Terbang bergelombang | 1 | 4 |
| Monyet pelempar | 1 | 2 | Melempar buah setiap 2,5 detik | 1 | 6 |
| Kodok batu | 2 | 2 | Melompat ke arah pemain | 1 | 6 |
| Arca pemanah | 2 | 3 | Menembak panah lurus setiap 2 detik; perisai hanya bisa dihancurkan dari atas | 1 | 8 |
| Kumbang berduri | 2, 4 | 1 | Tidak bisa diinjak; kalah dengan dash atau hentakan | 1 | 6 |
| Slime kristal | 3 | 2 | Terbelah menjadi 2 slime kecil | 1 | 7 |
| Ular batu | 3 | 2 | Muncul dari lubang lalu menyembur | 1 | 7 |
| Salamander api | 4 | 2 | Menyembur api pendek | 1 | 9 |
| Bola lava | 4 | Tidak bisa dikalahkan | Melompat dari lava tiap 3 detik | 1 | 0 |
| Kumbang lava | 4 | 3 | Berlari cepat saat pemain dekat | 1 | 10 |

Menginjak musuh biasa mengurangi 1 HP musuh. Dash mengurangi 2 HP musuh, hentakan tanah mengurangi 3 HP dalam radius 1,5 petak.

| Bos | HP | Fase dan serangan | Kerusakan |
|---|---|---|---|
| Raja Kumbang (dunia 1) | 12 | Fase 1: menyeruduk lurus. Di bawah 6 HP: melompat dan memanggil 2 kumbang hijau | 1 |
| Golem Candi (dunia 2) | 18 | Fase 1: memukul lantai, menghasilkan gelombang kejut. Di bawah 9 HP: menjatuhkan batu dan melempar lengan | 1–2 |
| Ular Giok (dunia 3) | 22 | Fase 1: keluar dari 3 lubang bergantian. Di bawah 11 HP: menembakkan kristal | 1 |
| Naga Lahar (dunia 4) | 30 | Fase 1: menyembur api. Di bawah 20 HP: lava naik dan turun. Di bawah 10 HP: terbang menyambar | 1–2 |

Setiap serangan bos diberi tanda 0,6–0,8 detik sebelumnya. Setelah menyerang, bos berhenti 1,5 detik dan bisa diserang.

### 7. Ekonomi dan upgrade

| Mata uang | Sumber | Kegunaan |
|---|---|---|
| Koin | Dipungut di level, mengalahkan musuh, hadiah level | Upgrade permanen, tampilan karakter |
| Permata | Bintang, bos, misi harian; awal 5 | Kostum, melanjutkan level (10 permata = lanjut dari pos periksa sekali) |
| Pecahan Relief | 1 tersembunyi di setiap level | Membuka galeri cerita dan kostum |
| Halaman buku | 3 di setiap level | Membuka hadiah buku |

- Bintang baru: setiap bintang yang pertama kali didapat memberi 1 permata.
- Tidak ada pembelian dengan uang sungguhan.

| Upgrade | Level | Biaya | Efek |
|---|---|---|---|
| Magnet koin | 1 / 2 / 3 | 200 / 500 / 1.000 | Menarik koin dalam radius 1 / 2 / 3 petak |
| Hati tambahan | 1 / 2 | 800 / 2.000 | Maksimal hati 4 / 5 |
| Dompet | 1 / 2 / 3 | 300 / 700 / 1.400 | Hadiah penyelesaian +10% / +20% / +30% |
| Sandal cepat | 1 / 2 | 400 / 1.000 | Jeda dash 0,8 / 0,6 detik |
| Jimat perisai | 1 / 2 | 600 / 1.500 | Perisai otomatis aktif 1 kali lagi per level / bertahan lebih lama |
| Kantung nyawa | 1 | 1.000 | Maksimal percobaan 4 |

### 8. Power-up otomatis

| Power-up | Pemicu | Efek |
|---|---|---|
| Daun Pelindung | Hati tersisa 1, sekali per percobaan | Perisai menahan 1 serangan selama 10 detik |
| Magnet Emas | Mengambil 10 koin dalam 5 detik | Menarik semua koin di layar selama 8 detik |
| Bulu Garuda | Karakter jatuh ke jurang, sekali per level | Membatalkan jatuh dan melempar karakter ke atas sekali |
| Bunga Teratai | Mengalahkan 5 musuh berturut-turut tanpa terkena | +1 hati, tidak melebihi maksimum |
| Obor Leluhur | Kalah 2 kali di level yang sama | Percobaan berikutnya: kecepatan +10% dan 1 perisai di awal |

Semua aktif sendiri tanpa pop-up. Ikon kecil dengan hitung mundur tampil di sebelah hati.

### 9. Hadiah buku

Halaman kuno jika disatukan menjadi buku best-seller terkenal. Nanti buku memakai **sampul asli**, judul, dan penulis. Sinopsis diambil dari [daftar buku kafe](../../BUKU-HADIAH.md).

| Kejadian | Hadiah |
|---|---|
| Menang dengan 3 halaman buku | 30% buku lengkap, jika tidak 1 kartu sinopsis |
| Menang dengan 0–2 halaman buku | 1 kartu sinopsis |
| Kumpulkan 6 halaman buku secara akumulatif | 1 buku lengkap pasti, lalu hitungan kembali ke 0 |
| Kalahkan bos pertama kali | Buku lengkap sesuai tabel dunia |
| Kalah: hati habis atau waktu habis | Tetap **1 kartu sinopsis** |

Halaman yang dikumpulkan dan hadiah di atas dapat diberikan bersama. Halaman dari level yang diulang tetap dihitung akumulatif.

Buku bertema petualangan yang didahulukan:
- The Hobbit, The Lord of the Rings, Harry Potter and the Philosopher's Stone, The Chronicles of Narnia: The Lion, the Witch and the Wardrobe.
- The Alchemist, Dune, Laskar Pelangi, Bumi Manusia, The Da Vinci Code.
- Tambahan: **Percy Jackson & the Lightning Thief** (Rick Riordan), remaja yang mengetahui dirinya putra Poseidon. **Alice's Adventures in Wonderland** (Lewis Carroll), Alice jatuh ke dunia ajaib lewat lubang kelinci.
- Buku lain diambil dari 28 buku di daftar kafe.

Aturan:
- 3 kartu sinopsis buku yang sama menjadi 1 buku lengkap.
- Pilih buku yang belum dimiliki. Jika semua sudah dimiliki, ganti dengan 5 permata.
- Hadiah ditampilkan di layar hasil level dan dikirim ke rak portal Semuaide GitHub.
- MVP berisi 8 buku pertama dari daftar prioritas di atas.
- Tidak memakai Mindset, Essentialism, Principles, atau Start with Why.

### 10. Misi harian

Reset pukul 00.00 WIB. Tiga misi acak per hari.

| Misi | Target | Hadiah |
|---|---|---|
| Selesaikan level | 3 level | 100 koin |
| Kumpulkan koin | 150 koin | 80 koin |
| Kalahkan musuh | 15 musuh | 120 koin |
| Kumpulkan halaman | 6 halaman buku | 3 permata |
| Dapatkan bintang | 1 level dengan 3 bintang | 3 permata |
| Pakai kemampuan | 20 double jump atau dash | 100 koin |
| Tanpa cedera | Selesaikan 1 level dengan hati penuh | 150 koin |

Selesaikan ketiganya untuk bonus 5 permata dan 1 kartu sinopsis. Hadiah masuk otomatis.

Event akhir pekan: Tantangan Waktu pada level yang sudah dibuka. Selesaikan 20% lebih cepat dari target untuk mendapat kostum atau 10 permata. Jika gagal, tetap mendapat 1 kartu sinopsis.

### 11. Layar UI

| Layar | Isi |
|---|---|
| Menu utama | Main, lanjutkan, koleksi, pengaturan |
| Peta dunia | 4 dunia, jalur level, bintang per level |
| Bermain | Kiri atas: hati. Kanan atas: koin, halaman buku, jeda. Bawah: kontrol sentuh |
| Jeda | Lanjutkan, ulang level, peta, pengaturan |
| Menang | Waktu, koin, bintang, halaman, hadiah buku, tombol level berikutnya |
| Kalah | Tombol coba lagi, lanjutkan dengan permata, dan 1 kartu sinopsis |
| Toko upgrade | Daftar upgrade dan kostum |
| Rak buku | Buku lengkap, kartu sinopsis, hitungan halaman |
| Galeri relief | Pecahan relief dan cerita candi |
| Misi harian | 3 misi dan bonus |
| Pengaturan | Musik, efek suara, getar, mode kidal, ekspor dan impor |

### 12. Simpanan

- Kunci localStorage: `semuaide_candi_hilang_v1`.
- Simpan otomatis saat melewati pos periksa, selesai atau kalah di level, membeli upgrade, serta saat `visibilitychange` dan `pagehide`.
- Data: `version`, `lastSaved`, `coins`, `gems`, `lives`, `livesTimer`, `levels` (bintang, waktu terbaik, relief), `abilities`, `upgrades`, `pages`, `books`, `daily`, `settings`.
- Migrasi versi lama tanpa menghapus data. Ekspor dan impor di pengaturan. Jika localStorage tidak tersedia, tampilkan peringatan kecil.

### 13. Cakupan MVP dan setelahnya

#### MVP
- 1 dunia Hutan Keliling Candi, 6 level: 5 level biasa dan 1 bos Raja Kumbang.
- Lompat dan double jump.
- 4 musuh: kumbang hijau, laba-laba, kelelawar, monyet pelempar.
- Duri, koin, halaman buku, bintang, pos periksa.
- Upgrade magnet koin dan hati tambahan.
- Kontrol sentuh, hadiah buku, misi harian, power-up otomatis.
- Simpanan localStorage, pixel art, robots.txt dan `noindex, nofollow`.

#### Setelahnya
- Dunia 1 dilengkapi menjadi 8 level, lalu dunia 2–4.
- Dash, luncur dinding, hentakan tanah.
- Semua musuh, 3 bos lain, kostum, galeri relief.
- Tantangan waktu dan papan skor.

Tunjukkan screenshot preview HP dan tunggu persetujuan pemilik sebelum publikasi di akun `semuaide`.
