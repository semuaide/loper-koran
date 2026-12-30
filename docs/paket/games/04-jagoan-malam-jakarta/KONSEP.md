# Jagoan Malam Jakarta

**Status:** konsep, belum ada kode game. **Jumlah level:** 20. **Kunci simpanan:** `semuaide_jagoan_malam_v1`. **Usulan repo:** `semuaide/jagoan-malam-jakarta`.

## Identitas dan urutan prioritas
Baca juga [aturan wajib](../../ATURAN-WAJIB.md), [panduan visual](../../PANDUAN-VISUAL.md), [panduan teknis](../../TEKNIS.md), dan [tugas build](TUGAS-BUILD.md).

Bagian A dan B di bawah **mengalahkan** dokumen konsep asli pada bagian C jika berbeda. Hal yang disebut "usulan" adalah tambahan untuk melengkapi paket dan dapat diubah oleh pemilik.

![Jagoan Malam Jakarta — gambar.jpg](gambar.jpg)

## A. Deskripsi gambar referensi
- Arena jalan **2,5D di Jakarta malam hari**, kamera dari samping-belakang pada sudut sedang. Aspal basah memantulkan neon ungu, merah, dan biru.
- Pahlawan pria berambut hitam runcing dengan **ikat kepala merah**, jaket hitam dengan tudung merah dan pola putih geometris, celana hitam bermotif merah, serta sepatu bot merah. Ia meninju musuh berbaju hijau.
- Musuh lain memakai kaus ungu dan ikat kepala, membawa pemukul. Ada peti kayu pecah dan sepeda motor terparkir.
- Papan neon: **WARUNG KOPI 25**, **JAKARTA / KOTA SEMANGAT**, **SIOMAY BANG AJI / ENAK BOS!**, dan grafiti **JAKARTA UNTUK KITA**.
- HUD: kiri atas potret, HP merah **280 / 280**, bilah biru **SPECIAL**; kanan atas **COMBO 14 HIT** dan waktu **01:23**; teks pukulan **HOOK PUNCH +120**.
- Kontrol: kiri bawah joystick dengan D-pad, kanan tombol merah **PUNCH** dan biru **KICK**; bawah tengah **JUMP**, **DODGE**, **SPECIAL**.

## B. Penyesuaian mengikuti gambar
- Tokoh pada gambar berbeda dari tiga petarung tertulis. **Bawaan usulan:** gunakan tokoh gambar sebagai tampilan **Bagas Rantau**. Sari Wening dan Nino Kecil tetap ada dengan rambut dan pakaian khas masing-masing. Tanyakan pilihan ini kepada pemilik sebelum membangun.
- Pisahkan tombol sesuai gambar: **Pukul**, **Tendang**, **Lompat**, **Menghindar**, dan **Jurus**. Kendali gerak adalah joystick bulat.
- Gunakan label Indonesia: Pukul, Tendang, Lompat, Menghindar, Jurus, KHUSUS, KOMBO, dan nama kombo seperti "Pukulan Kait +120".
- HP 280 pada gambar adalah contoh. HP dasar tetap mengikuti tabel karakter ditambah peningkatan permanen.
- Pertahankan pertarungan tanpa darah.

### Audio
Musik synth 80-an dan dangdut elektronik orisinal. Efek: tinju, tendangan, menghindar, peti pecah, jurus khusus, dan suasana hujan di jalan kota.

## C. Dokumen konsep lengkap
Gaya: 3D low-poly/stylized layar penuh. Karakter dan nama original.

**Kisah:** Sindikat **Topi Merah** memeras pedagang kaki lima di Jakarta. Sari Wening (pesilat), Bagas Rantau (petinju), dan Nino Kecil (pelari parkour) merebut kembali jalanan kota pada malam hari.

### Core loop
Pilih petarung → berjalan ke kanan di jalan 2,5D → bersihkan tiap arena terkunci → pecahkan peti → combo musuh → kalahkan bos → kumpulkan Keping Jagoan → beli jurus. Durasi 3–5 menit. Combo dasar: 3 pukulan (10 + 10 + 20 kerusakan), jendela combo 0,8 detik. Tangkisan tepat 0,2 detik sebelum serangan membuat musuh terhuyung. Bintang: selesai; HP tersisa ≥ 50%; capai combo 20.

### Karakter
| Karakter | HP | Gaya |
|---|---|---|
| Sari Wening | 100 | Silat seimbang; menyapu kaki |
| Bagas Rantau | 130 | Lambat, pukulan kuat (+20%) |
| Nino Kecil | 85 | Lari +25%, serangan udara; terbuka setelah level 5 |

### Kontrol sentuh
Joystick kiri untuk bergerak di sumbu jalan dan kedalaman. Tombol kanan: **Pukul**, **Tendang/Lompat**, **Menghindar**, **Jurus khusus**. Ketuk Pukul berturut-turut = combo; tahan Pukul = pukulan berat; pukul saat dekat peti = ambil senjata yang jatuh. Usap atas pada tombol Lompat = lompat ganda untuk Nino. Ukuran tombol ≥ 48 px, mode kidal tersedia.

### Level
| # | Nama / tema | Kesulitan | Tujuan | Mekanik baru |
|---|---|---|---|---|
| 1 | Gang Kwitang Neon | Mudah | Kalahkan 10 preman | Combo dan peti |
| 2 | Sentra Gorengan Blok M | Mudah | Selamatkan 3 pedagang | Senjata dari peti |
| 3 | Kolong Jembatan | Mudah | Kalahkan 14 preman | Menghindar dan tangkisan |
| 4 | Halte Hujan | Mudah | Capai ujung halte | Lantai licin |
| 5 | Pasar Malam Tanah Abang | Bos, sedang | Kalahkan Bang Kumis Joko Pati | Bos 1 |
| 6 | Pelabuhan Sunda | Sedang | Hancurkan 8 peti barang sitaan | Peti berguling |
| 7 | Atap Ruko Kota Tua | Sedang | Seberangi 4 atap | Jatuh dari tepi, serangan udara |
| 8 | Terowongan Parkir | Sedang | Nyalakan 3 generator | Area gelap |
| 9 | Stasiun Kota | Sedang | Lindungi gerobak selama 60 detik | Misi pertahanan |
| 10 | Klub Disko Merah | Bos, sedang | Kalahkan Ratu Sekop Melani | Bos 2 |
| 11 | Pasar Ikan Malam | Sedang | Kalahkan 20 preman | Musuh perisai |
| 12 | Proyek Sudirman | Sulit | Capai lantai atas | Derek dan balok jatuh |
| 13 | Jalan Layang Hujan | Sulit | Kalahkan 22 preman | Motor lewat sebagai bahaya |
| 14 | Gudang Tanjung Priok | Sulit | Bebaskan 4 pedagang | Musuh peledak tong |
| 15 | Terminal Kampung Rambutan | Bos, sulit | Kalahkan Duo Busur, Rendi dan Roni | Bos 3 |
| 16 | Gang Kampung Melayu | Sulit | Kalahkan 24 preman | Musuh tabib penyembuh |
| 17 | Menara Kantor Kuningan | Sulit | Turun 3 lantai | Lift dan gelombang berurutan |
| 18 | Bendungan dan Kanal | Sangat sulit | Buka 2 pintu kanal | Air menghanyutkan |
| 19 | Halaman Markas Topi Merah | Sangat sulit | Kalahkan 3 elite | Elite dengan perisai dan serangan gabungan |
| 20 | Atap Markas | Bos akhir | Kalahkan Don Saputra Gading | Bos akhir tiga fase |

### Musuh
HP × (1 + 0,05 × (level − 1)). Maksimal 6 musuh aktif; hanya 2 yang boleh menyerang bersamaan.
| Musuh | HP | Serangan |
|---|---|---|
| Preman Topi Merah | 40 | Pukulan 8 |
| Pelempar Botol | 30 | Lemparan jarak jauh 10 |
| Tukang Pentung | 60 | Ayunan lambat 18 |
| Pelari Tendang | 35 | Tendangan loncat 12 |
| Pembawa Papan | 80 | Menahan pukulan depan; kalahkan dengan serangan berat |
| Perakit Peledak | 35 | Melempar petasan area 15 |
| Tabib Keliling | 45 | Menyembuhkan teman 10 HP tiap 3 detik |

Pertarungan bergaya permainan aksi tanpa darah; musuh yang kalah melarikan diri.

### Bos
| Bos | Level | HP | Pola |
|---|---|---|---|
| Joko Pati | 5 | 700 | Pukulan gempa melompat; serangan lari. Hindari ke kedalaman |
| Ratu Sekop Melani | 10 | 1.100 | Ayunan sekop lebar; lampu disko menyorot area bahaya |
| Rendi dan Roni | 15 | 750 + 750 | Satu menyerang, satu melempar; yang tersisa +20% kecepatan |
| Don Saputra Gading | 20 | 2.200 | Fase 1 tinju mekanik; fase 2 memanggil preman; fase 3 serangan area di tepi atap |

### Senjata dan peningkatan
Senjata sementara dari peti:
| Senjata | Kerusakan | Jumlah pukulan |
|---|---|---|
| Sapu Lidi | 18 | 12 |
| Payung Hujan | 22 | 10, jangkauan panjang |
| Tutup Panci | 15 | 8, menahan 3 serangan |
| Papan Skate | 30 | 6 |
| Pot Tanaman | 50 | 1 lemparan |

Jurus permanen (biaya: 200, 400, 600, 800, 1.000 per tingkat): **Napas Panjang** (+10 HP), **Tinju Keras** (+8% kerusakan), **Langkah Kilat** (−8% jeda menghindar), **Api Semangat** (+10% pengisian jurus). Lima tingkat × 4 jurus = **12.000** Keping Jagoan; peningkatan berlaku untuk semua karakter. Jurus khusus memakai 100 energi; energi +5 per pukulan kena.

### Progresi dan ekonomi
- Mata uang: **Keping Jagoan**. Peti berisi 10–25; tiap level 8 peti. Musuh menjatuhkan 4.
- Kemenangan pertama level n: **150 + 20 × n**. Ulangi: 50%. Bos pertama +400.
- Kalah: simpan 50% keping yang terkumpul dan 1 kartu sinopsis.
- Perkiraan sekali tamat: kemenangan 7.200 + bos 1.600 + rampasan sekitar 4.000 = **12.800**.
- Tidak ada energi harian pembatas; level berikutnya terbuka setelah menang.

### Power-up otomatis
Langsung aktif saat diambil; hanya ikon kecil, tanpa pop-up.
- Nasi Goreng: +50 HP. Es Teh: +25 HP. Sambal Pedas: kerusakan ×1,5 selama 8 detik. Kopi Hitam: kecepatan +30% selama 8 detik. Jaket Kebal: kebal 5 detik. Gong Semangat: langsung memenuhi energi jurus.

### Misi harian
Reset 00.00 WIB; 3 misi acak. Bonus tiga misi: 200 Keping + 1 kartu sinopsis.
| Misi | Hadiah |
|---|---|
| Kalahkan 50 preman | 150 |
| Pecahkan 15 peti | 120 |
| Capai combo 15 | 150 |
| Pakai 5 senjata dari peti | 100 |
| Lakukan 10 tangkisan tepat | 180 |
| Selesaikan 2 level | 180 |

### Hadiah buku
Sampul asli ditambahkan kemudian.
| Level | Buku | Penulis |
|---|---|---|
| 3 | Laskar Pelangi | Andrea Hirata |
| 5 | Bumi Manusia | Pramoedya Ananta Toer |
| 8 | Atomic Habits | James Clear |
| 10 | The Psychology of Money | Morgan Housel |
| 13 | To Kill a Mockingbird | Harper Lee |
| 15 | Rich Dad Poor Dad | Robert T. Kiyosaki |
| 18 | Norwegian Wood | Haruki Murakami |
| 20 | The 7 Habits of Highly Effective People | Stephen R. Covey |

Kemenangan pertama memberi buku lengkap sesuai tabel. **Kalah tetap memberi 1 kartu sinopsis**; menang di level lain juga 1 kartu sinopsis. 3 kartu sama = 1 buku lengkap. Duplikat = 100 Keping.

### Layar UI
Menu utama, pilih petarung, peta Jakarta, HUD pertarungan, jeda, hasil menang/kalah, toko jurus, koleksi buku, misi harian, pengaturan.

### Simpanan
**`semuaide_jagoan_malam_v1`**: karakter terbuka, level, bintang, keping, jurus, buku, kartu sinopsis, misi, pengaturan.

### MVP dan lanjutan
- MVP: level 1–5, 2 karakter, 4 musuh, 3 senjata, bos 1; modul untuk menyusun 20 level sebelum rilis penuh.
- Lanjutan: level 6–20, Nino, co-op 2 pemain, mode arena bertahan, kostum.

### Catatan teknis
- Three.js + Vite + TypeScript. Portret layar penuh 100dvh; kamera perspektif mengikuti pemain dari belakang-samping dengan sudut tinggi, dan sedikit menoleh ke arah jalan. HUD DOM mengikuti safe-area. robots.txt dan noindex, nofollow.
- Arena berupa kotak kedalaman; hitbox sederhana per frame animasi; hit-stop 50 ms saat pukulan kena tanpa menghentikan permainan lewat dialog.
- Aset low-poly: 3 petarung, 7 preman, 4 bos, 5 senjata, peti, ruko neon, halte, gerobak gorengan, angkot, lampu jalan, atap, kontainer, makanan, buku. Lampu neon memakai material emissive tanpa banyak point light. Anggaran 100 draw call, 150 ribu segitiga.
