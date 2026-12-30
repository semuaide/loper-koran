# Pasukan Rimba: Tirta dan Arka

**Status:** konsep, belum ada kode game. **Jumlah level:** 20. **Kunci simpanan:** `semuaide_pasukan_rimba_v1`. **Usulan repo:** `semuaide/pasukan-rimba`.

## Identitas dan urutan prioritas
Baca juga [aturan wajib](../../ATURAN-WAJIB.md), [panduan visual](../../PANDUAN-VISUAL.md), [panduan teknis](../../TEKNIS.md), dan [tugas build](TUGAS-BUILD.md).

Bagian A dan B di bawah **mengalahkan** dokumen konsep asli pada bagian C jika berbeda. Hal yang disebut "usulan" adalah tambahan untuk melengkapi paket dan dapat diubah oleh pemilik.

![Pasukan Rimba: Tirta dan Arka — gambar.jpg](gambar.jpg)

## A. Deskripsi gambar referensi
- Kamera **samping 2,5D**, pemain bergerak ke kanan di atas tebing batu hutan tropis. Latar belakang berupa air terjun, tebing, dan pohon palem.
- Dua komando menembak ke kanan: satu berbaju loreng dan **ikat kepala hijau**, satu berbaju lengan pendek abu-abu dan **ikat kepala merah**.
- Bos berupa robot raksasa abu-abu dan merah dengan mata menyala kuning-jingga. Ada ledakan jingga, bunker beton, tong merah, dan turet.
- HUD: kiri atas **3 hati**, potret, amunisi **24 / 72**; kanan atas bilah bos **JUGGERNAUT MK-I**. Kiri bawah joystick; kanan bawah tombol bulat **tembak/granat** dan **lompat**.

## B. Penyesuaian mengikuti gambar
- Gunakan kamera samping seperti gambar. Tirta memakai ikat kepala hijau dan Arka memakai ikat kepala merah (pemetaan usulan). Jika pemilik tidak menentukan lain, ikuti pemetaan ini.
- Nama bos mengikuti dokumen (**Ombo**, **Kapten Sira**, **Ratu Laron**, **Mech Mahakara**). Gunakan tampilan robot pada gambar untuk bos akhir **Mech Mahakara**.
- Tambahkan tombol kecil **Ganti partner**. Tombol kanan bawah: **Granat** dan **Lompat**. Tembak otomatis tetap aktif sesuai dokumen; tombol tembak manual di gambar menjadi cara membidik manual dengan menyeret.
- Senjata dasar tetap beramunisi tak terbatas. HUD boleh menampilkan isi magazen yang diisi ulang otomatis (misalnya 24) tanpa batas cadangan yang menghabiskan senjata; untuk senjata khusus tampilkan sisa waktunya.
- Mulai dengan pendamping AI sebelum membuat co-op online.

### Audio
Musik aksi dengan perkusi cepat dan gulungan dramatis. Efek: tembakan berbeda per senjata, ledakan, granat, lompat, peringatan serangan bos, dan suara hutan serta air terjun.

## C. Dokumen konsep lengkap
Gaya: 3D low-poly/stylized layar penuh. Karakter dan nama original.

Tirta, penembak cepat, dan Arka, penjaga tangguh, adalah anggota **Pasukan Rimba Salak**. Mereka menghentikan Korporasi Baja Rawa yang menebang hutan dan mencuri air. Tirta: 80 HP, kecepatan 6 m/dtk; Arka: 120 HP, kecepatan 5 m/dtk, kerusakan +10%.

### Core loop
Pilih karakter → lari menyamping (kamera mengikuti dari samping-belakang) → tembak dan lompat → ambil senjata → kalahkan gelombang musuh dan bos → terima Keripik Logam → beli peningkatan. Level normal 3–4 menit, bos 1,5–2,5 menit. **Co-op:** MVP memakai pendamping AI; nanti co-op online 2 pemain. HP 0 berarti satu kali tumbang; pemain dapat bangkit 2 kali di pos pemeriksaan terakhir. Bintang: selesai; tanpa tumbang; hancurkan semua 3 mesin penebang.

### Kontrol sentuh
- Joystick virtual kiri: kiri/kanan, atas untuk memanjat, bawah untuk jongkok.
- Tembak otomatis ke musuh terdekat. Seret zona kanan untuk membidik manual ke 8 arah; lepas untuk kembali ke bidik otomatis.
- Tombol kanan: Lompat (joystick ke bawah saat di platform untuk turun), Granat, **Ganti partner** (jeda 8 detik).
- Co-op online: pemain kedua mendapat kontrol yang sama di perangkatnya. Ukuran tombol ≥ 48 px.

### Level
| # | Nama / tema | Kesulitan | Tujuan | Mekanik baru |
|---|---|---|---|---|
| 1 | Pos Masuk Salak | Mudah | Capai sungai, hancurkan 1 mesin | Lari, lompat, tembak |
| 2 | Rumpun Bambu | Mudah | Hancurkan 3 mesin penebang | Platform dan turun melalui platform |
| 3 | Air Terjun Kembar | Mudah | Bebaskan 3 satwa | Platform air bergerak |
| 4 | Jembatan Rotan | Mudah | Seberangi jurang | Jembatan runtuh |
| 5 | Kamp Penebangan | Bos, sedang | Kalahkan Mesin Gergaji Ombo | Bos 1 |
| 6 | Rawa Bakau | Sedang | Hancurkan 3 mesin | Lumpur memperlambat |
| 7 | Terowongan Akar | Sedang | Nyalakan 3 lentera dan keluar | Gelap; tembakan menerangi |
| 8 | Tebing Kabut | Sedang | Naik ke puncak | Guliran vertikal, tiupan angin |
| 9 | Gudang Peti Energi | Sedang | Rebut 5 baterai | Perisai musuh dan ledakan berantai |
| 10 | Pabrik Rawa | Bos, sedang | Kalahkan Kapten Sira dalam Ekskavator | Bos 2 |
| 11 | Hutan Hujan Malam | Sedang | Bertahan di pos 60 detik lalu kabur | Gelombang pertahanan |
| 12 | Sungai Deras | Sulit | Lalui sungai dengan perahu | Tembak-tembakan di atas perahu |
| 13 | Gua Kristal | Sulit | Hancurkan 3 mesin | Kristal memantulkan peluru |
| 14 | Lereng Belerang | Sulit | Capai kawah | Semburan uap berkala |
| 15 | Menara Signal | Bos, sulit | Kalahkan Drone Induk Ratu Laron | Bos 3 |
| 16 | Konvoi Besi | Sulit | Lompati 6 gerbong dan hentikan kereta | Level di atas kendaraan |
| 17 | Laboratorium Getah | Sulit | Matikan 4 reaktor | Teleporter |
| 18 | Bendungan Curi Air | Sangat sulit | Buka 3 pintu air | Air naik bertahap |
| 19 | Gerbang Benteng Baja | Sangat sulit | Hancurkan 6 turet | Kombinasi semua musuh |
| 20 | Inti Benteng | Bos akhir | Kalahkan Mech Mahakara | Bos akhir tiga fase |

### Musuh
HP dasar; dikalikan (1 + 0,04 × (level − 1)).
| Musuh | HP | Perilaku |
|---|---|---|
| Penjaga Rawa | 30 | Menembak lurus tiap 2 detik |
| Pelari Pisau | 20 | Berlari mendekat; menyerang jarak dekat |
| Drone Capung | 25 | Terbang dan menukik setelah tanda 0,7 detik |
| Turet Bambu Besi | 60 | Menembak 3 arah |
| Penjaga Perisai | 80 | Menahan tembakan depan; rentan dari belakang atau granat |
| Robot Anjing | 45 | Melompat ke arah pemain |
| Pelempar Getah | 40 | Lemparan parabola menyisakan getah yang memperlambat |

### Bos
| Bos | Level | HP | Pola |
|---|---|---|---|
| Ombo | 5 | 900 | Menyerbu; melempar batang kayu. Titik lemah: kabin belakang |
| Kapten Sira / Ekskavator | 10 | 1.600 | Bak pengeruk memantulkan peluru; tembak saat bak terbuka. Fase 2 memanggil drone |
| Ratu Laron | 15 | 2.300 | Tiga kipas harus dihancurkan; hujan peluru kipas. Setelah 2 kipas hancur, terbang rendah |
| Mech Mahakara, dikendalikan Direktur Halim Karsa | 20 | 3.800 | Fase 1 peluru tangan; fase 2 laser menyapu lantai (lompat); fase 3 inti dada terbuka dan gelombang tanah |

Setiap serangan bos diberi tanda 0,8 detik. Musuh tumbang berubah menjadi asap kartun, tanpa darah.

### Senjata dan peningkatan
| Senjata dasar | Kerusakan | Catatan |
|---|---|---|
| Pistol Pulsar | 10 | 6 tembakan/detik, peluru tak terbatas |
| Penembak Kipas | 8 × 5 | Sebaran lebar |
| Laser Bambu | 35 | Menembus musuh |
| Pelontar Lengkung | 45 | Area ledakan |
| Peluru Kunang | 12 | Mengejar musuh |

Senjata khusus bertahan 20 detik atau sampai tumbang. Granat: kerusakan 100, mulai dengan 3.
Peningkatan permanen (HP +10, kerusakan +8%, granat +1, pemulihan partner −10%) masing-masing 5 tingkat. Harga tingkat n = **200 × n** Keripik Logam; total 4 × 200 × 15 = **12.000**.

### Progresi dan ekonomi
- Mata uang: **Keripik Logam**. Musuh biasa menjatuhkan 3–8; tiap level berisi rata-rata 40 musuh ≈ 200.
- Kemenangan pertama level n: **150 + 20 × n**. Ulangi level: 50%. Bos pertama: +400.
- Kalah: simpan 50% keripik yang dikumpulkan + 1 kartu sinopsis.
- Total kemenangan pertama: 20 × 150 + 20 × 210 = 7.200; bos 1.600; rampasan sekitar 4.000; total ≈ **12.800**. Misi harian menutup sisanya.
- Level berikutnya terbuka setelah menang. Tidak ada batas energi.

### Power-up otomatis
Langsung aktif saat diambil, hanya ikon dan suara, tanpa pop-up.
- Kapsul senjata: senjata sesuai warna (merah = kipas, biru = laser, kuning = pelontar, hijau = kunang), 20 detik.
- Daun Obat: +40 HP. Perisai Kelapa: kebal 5 detik. Kopi Dingin: laju tembak +50% selama 8 detik. Kotak Granat: +2 granat (maks. 9). Magnet: menarik logam 8 detik.

### Misi harian
Reset 00.00 WIB; 3 misi acak. Selesaikan ketiganya: +200 Keripik dan 1 kartu sinopsis.
| Misi | Hadiah |
|---|---|
| Kalahkan 80 musuh | 150 |
| Hancurkan 5 mesin penebang | 150 |
| Lempar 10 granat | 100 |
| Selesaikan 2 level | 180 |
| Tukar partner 5 kali | 100 |
| Kalahkan 1 bos | 250 |

### Hadiah buku
Sampul asli ditambahkan kemudian.
| Level | Buku | Penulis |
|---|---|---|
| 3 | The Hunger Games | Suzanne Collins |
| 5 | The Hobbit | J.R.R. Tolkien |
| 8 | Ready Player One | Ernest Cline |
| 10 | Dune | Frank Herbert |
| 13 | The Alchemist | Paulo Coelho |
| 15 | The Lord of the Rings | J.R.R. Tolkien |
| 18 | Laskar Pelangi | Andrea Hirata |
| 20 | The Chronicles of Narnia: The Lion, the Witch and the Wardrobe | C.S. Lewis |

Kemenangan pertama di level tabel memberi buku lengkap. **Kalah tetap memberi 1 kartu sinopsis**; menang di level lain juga memberi 1 kartu sinopsis. 3 kartu buku yang sama = 1 buku lengkap. Duplikat = 100 Keripik.

### Layar UI
Menu utama, pilih karakter dan peta misi, HUD layar penuh, jeda, hasil menang/kalah, gudang senjata, koleksi buku, misi harian, lobi co-op, pengaturan.

### Simpanan
**`semuaide_pasukan_rimba_v1`**: level terbuka, bintang, mata uang, peningkatan, karakter pilihan, buku, kartu sinopsis, misi harian, pengaturan. Simpan di pos pemeriksaan dan akhir level.

### MVP dan lanjutan
- MVP: 5 level pertama, 2 karakter, pendamping AI, 3 senjata, 4 musuh, 1 bos. Data level modular untuk melengkapi 20 level sebelum rilis penuh.
- Lanjutan: level 6–20, co-op online 2 pemain, mode bertahan, kostum.

### Catatan teknis
- Three.js + Vite + TypeScript. Portret layar penuh 100dvh; kamera mengejar dari belakang dengan sudut 35° ke samping agar jalur sempit terlihat jauh ke depan, dengan pergerakan pada jalur 2,5D. HUD dalam safe-area. robots.txt dan noindex, nofollow wajib.
- Level dari potongan JSON; peluru, efek, dan partikel memakai object pool. Kolisi kapsul sederhana.
- Aset low-poly: Tirta, Arka, 7 musuh, 4 bos, pohon hutan, bambu, akar, air terjun, jembatan rotan, mesin penebang, kristal, gerbong, gerbang, kapsul, buku. Maks. 150 ribu segitiga, 100 draw call, pixel ratio ≤ 2.
