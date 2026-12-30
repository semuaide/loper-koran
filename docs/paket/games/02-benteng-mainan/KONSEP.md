# Benteng Mainan: Tank Kecil

**Status:** konsep, belum ada kode game. **Jumlah level:** 20. **Kunci simpanan:** `semuaide_benteng_mainan_v1`. **Usulan repo:** `semuaide/benteng-mainan`.

## Identitas dan urutan prioritas
Baca juga [aturan wajib](../../ATURAN-WAJIB.md), [panduan visual](../../PANDUAN-VISUAL.md), [panduan teknis](../../TEKNIS.md), dan [tugas build](TUGAS-BUILD.md).

Bagian A dan B di bawah **mengalahkan** dokumen konsep asli pada bagian C jika berbeda. Hal yang disebut "usulan" adalah tambahan untuk melengkapi paket dan dapat diubah oleh pemilik.

![Benteng Mainan: Tank Kecil — gambar.jpg](gambar.jpg)

## A. Deskripsi gambar referensi
- Kamera **dari atas**, sedikit miring, melihat arena petak tanah hijau-kecokelatan.
- Tank pemain berwarna **biru** dengan kubah abu-abu di bagian bawah, sedang menembakkan peluru kuning. Tank musuh berwarna merah, ungu, kuning, dan hijau; setiap warna mudah dibedakan.
- Dinding bata merah, dinding besi abu-abu berpaku, semak hijau, dan kolam air biru. Ledakan memecahkan bata menjadi serpihan.
- Markas di tengah atas berupa landasan batu dengan **patung burung bersayap emas** berkepala putih.
- HUD: kiri atas ikon tank **18/20**, kanan atas **3 hati**. Kiri bawah joystick bulat, kanan bawah tombol bulat dengan ikon peluru putih.

## B. Penyesuaian mengikuti gambar
- Markas mengikuti gambar: landasan batu dengan patung burung bersayap emas buatan sendiri. Dalam cerita, tandai bahwa ini adalah markas mainan keluarga Karim; Rumah Mercusuar Mini tetap menjadi latar cerita atau hiasan di sisi markas.
- Penghitung kiri atas menunjukkan jumlah musuh yang sudah dikalahkan dibanding seluruh musuh level, misalnya 18/20.
- Joystick kiri menggerakkan tank 4 arah. Tombol kanan adalah **tembak**: tahan untuk tembak, seret untuk mengubah arah. Tembak otomatis ke depan tetap menjadi bawaan; sediakan pengaturan untuk mematikannya. Tambahkan tombol kecil terpisah untuk **Perisai Kubah**.
- Bar kesehatan pemain dan markas 100 HP tetap ada sebagai bilah tipis; 3 hati pada gambar dapat menjadi tampilan ringkas nyawa pemain, tetapi **markas harus selalu terlihat statusnya**. Gunakan tiga hati sebagai pembagian HP pemain (setiap hati = sepertiga HP) dan tambahkan bilah kecil HP markas.
- Tiko muncul di menu atau potret dengan helm pengemudi dan rambut terlihat, bukan karakter botak.

### Audio
Musik mainan ceria dengan xilofon dan kotak musik berirama cepat. Efek: tembakan kaleng, bata pecah, peluru beradu dengan baja, percikan air, dan alarm singkat saat markas terkena.

## C. Dokumen konsep lengkap
Gaya: 3D low-poly/stylized layar penuh. Karakter dan nama original.

**Kisah:** Saat anak-anak tidur, mainan di rumah keluarga Karim hidup. Komandan **Tiko**, pengemudi tank kaleng **Si Kumbang**, menjaga **Rumah Mercusuar Mini** dari serbuan tentara mainan **Raja Sekrup**.

### Core loop
Pilih peta → gerakkan tank di arena atas-bawah → tembak dan hancurkan tembok untuk membuka jalur → lindungi markas → kalahkan semua gelombang → dapatkan Baut → pasang peningkatan. Arena 11 × 15 petak, durasi 2–4 menit. Pemain 100 HP, markas 100 HP. Kalah jika salah satunya 0. Meriam dasar 20 kerusakan, 3 tembakan/detik; proyektil menghancurkan proyektil musuh yang bertabrakan. Bintang: menang; markas tersisa ≥ 75%; selesai dalam 3 menit.

Dinding: bata kayu (20 HP, hancur 1 tembakan), balok busa (40 HP), baja (tidak hancur kecuali peluru baja), air (tidak bisa dilalui, peluru lewat), semak (menghalangi pandangan musuh), pasir (kecepatan −30%).

### Kontrol sentuh
- Joystick kiri: gerak 4 arah; bantu pelurusan ke tengah petak.
- Tembak otomatis ke depan. Pemicu kanan opsional menembakkan ke arah seret keempat arah.
- Tombol **Kemampuan**: satu ketuk mengaktifkan Perisai Kubah.
- Opsi: tahan tombol tembak untuk menembak manual. Tombol ≥ 48 px.

### Level
| # | Nama / tema | Kesulitan | Tujuan | Mekanik baru |
|---|---|---|---|---|
| 1 | Meja Makan | Mudah | Kalahkan 8 tank | Tembok bata |
| 2 | Karpet Ruang Tamu | Mudah | Kalahkan 10 tank | Balok busa |
| 3 | Kolam Akuarium Mini | Mudah | Kalahkan 10 tank | Air |
| 4 | Kebun Pot Bunga | Mudah | Kalahkan 12 tank | Semak penyembunyi |
| 5 | Lemari Mainan | Bos, sedang | Kalahkan Tank Kaleng Raksasa Grombol | Bos 1 |
| 6 | Kotak Pasir | Sedang | Kalahkan 12 tank | Pasir |
| 7 | Dapur Dini Hari | Sedang | Bertahan 90 detik | Sabuk konveyor |
| 8 | Benteng Balok Susun | Sedang | Kalahkan 14 tank | Pintu baja beralih |
| 9 | Rel Kereta Kayu | Sedang | Kalahkan 14 tank | Kereta melintas |
| 10 | Garasi Mini | Bos, sedang | Kalahkan Kapten Bor Mindi | Bos 2 |
| 11 | Kulkas dan Baki Es | Sedang | Kalahkan 15 tank | Lantai es licin |
| 12 | Rak Buku Atas | Sulit | Lindungi 2 markas | Dua markas, HP masing-masing 60 |
| 13 | Meja Laboratorium | Sulit | Kalahkan 16 tank | Peluru memantul 1 kali di cermin |
| 14 | Halaman Hujan | Sulit | Kalahkan 16 tank | Genangan dan lumpur |
| 15 | Menara Jam | Bos, sulit | Kalahkan Jenderal Kincir Oto | Bos 3 |
| 16 | Kotak Panggung | Sulit | Kalahkan 18 tank | Dinding bergerak |
| 17 | Bawah Tempat Tidur | Sulit | Kalahkan 18 tank | Gelap; area terlihat terbatas |
| 18 | Loteng Berdebu | Sangat sulit | Kalahkan 20 tank | Tong peledak berantai |
| 19 | Gerbang Pabrik Mainan | Sangat sulit | Bertahan 120 detik | Pabrik menghasilkan musuh; hancurkan |
| 20 | Takhta Raja Sekrup | Bos akhir | Kalahkan Raja Sekrup | Bos akhir tiga fase |

### Musuh
HP × (1 + 0,04 × (level − 1)). Maksimal 5 musuh aktif.
| Musuh | HP | Perilaku |
|---|---|---|
| Tank Kaleng Dasar | 40 | Bergerak dan menembak lurus |
| Tank Kincir Cepat | 30 | Cepat, menyerang markas |
| Tank Baju Baja | 100 | Lambat, 3 lapis |
| Tank Mortir Kelereng | 50 | Tembakan melengkung melewati dinding |
| Tank Tukang | 60 | Membangun bata untuk melindungi teman |
| Tank Penyelinap | 40 | Tembakan memantul, mulai level 13 |
| Drone Kipas | 25 | Terbang melewati air |

### Bos
| Bos | Level | HP | Pola |
|---|---|---|---|
| Grombol | 5 | 800 | Menembak 3 arah; menghancurkan bata di depannya |
| Kapten Bor Mindi | 10 | 1.200 | Menyelam di bawah lantai, muncul di petak bertanda; memanggil tukang |
| Jenderal Kincir Oto | 15 | 1.700 | Menembak pola spiral; perisai berputar |
| Raja Sekrup | 20 | 2.800 | Fase 1 mortir; fase 2 membangun benteng baja sementara; fase 3 memanggil drone dan menembak lingkaran |

### Senjata dan peningkatan
- Meriam Dasar: 20 kerusakan.
- Meriam Kembar: 2 × 15 kerusakan.
- Peluru Baja: 30 kerusakan, merusak baja.
- Mortir Mini: 50 kerusakan area, melewati dinding.
- Laser Senter: 60 kerusakan, menembus garis lurus.

Peningkatan permanen, 5 tingkat: Pelat Baja (+15 HP), Pegas Meriam (+8% kerusakan), Roda Karet (+5% kecepatan), Bata Markas (+15 HP markas). Harga tingkat n = **200 × n**; total **12.000 Baut**. Kemampuan aktif **Perisai Kubah**: melindungi markas 5 detik, jeda 30 detik.

### Progresi dan ekonomi
- Mata uang **Baut**. Musuh biasa memberi 8.
- Kemenangan pertama level n: **200 + 20 × n**. Ulangi: 50%. Bos pertama +500.
- Kalah: simpan 50% baut rampasan + 1 kartu sinopsis.
- Perkiraan sekali tamat: kemenangan 8.200 + bos 2.000 + rampasan sekitar 2.000 = **12.200 Baut**.
- Tidak ada energi pembatas. Level berikut terbuka setelah menang.

### Power-up otomatis
Langsung aktif saat diambil; hanya ikon kecil, tanpa pop-up.
- Bintang Meriam: naikkan senjata sementara selama 15 detik (bergiliran: kembar → baja → mortir → laser).
- Palu Tukang: perbaiki dinding markas dan +30 HP markas.
- Baut Emas: +50 baut.
- Jam Beku: hentikan musuh 5 detik.
- Helm Gelembung: pemain kebal 6 detik.
- Kotak Obat: +50 HP.

### Misi harian
Reset 00.00 WIB; 3 misi acak. Bonus ketiganya: 200 Baut + 1 kartu sinopsis.
| Misi | Hadiah |
|---|---|
| Hancurkan 40 dinding | 120 |
| Kalahkan 40 tank musuh | 150 |
| Menang tanpa kerusakan markas | 220 |
| Ambil 8 power-up | 120 |
| Tabrakkan 10 peluru dengan peluru musuh | 150 |
| Selesaikan 2 level | 180 |

### Hadiah buku
Sampul asli ditambahkan kemudian.
| Level | Buku | Penulis |
|---|---|---|
| 3 | Charlie and the Chocolate Factory | Roald Dahl |
| 5 | The Lord of the Rings | J.R.R. Tolkien |
| 8 | The Hobbit | J.R.R. Tolkien |
| 10 | Dune | Frank Herbert |
| 13 | The Hunger Games | Suzanne Collins |
| 15 | Ready Player One | Ernest Cline |
| 18 | Atomic Habits | James Clear |
| 20 | The Lion, the Witch and the Wardrobe | C.S. Lewis |

Kemenangan pertama memberi buku sesuai tabel. **Kalah tetap memberi 1 kartu sinopsis**; menang di level lain juga 1 kartu. 3 kartu sama = 1 buku lengkap. Duplikat = 100 Baut.

### Layar UI
Menu utama, peta rumah, bengkel, HUD pertarungan, jeda, hasil menang/kalah, koleksi buku, misi harian, pengaturan.

### Simpanan
**`semuaide_benteng_mainan_v1`**: level, bintang, baut, peningkatan, buku, kartu sinopsis, misi, pengaturan.

### MVP dan lanjutan
- MVP: level 1–5, 3 musuh, 3 jenis dinding, bos 1; editor data JSON untuk melengkapi 20 level sebelum rilis penuh.
- Lanjutan: level 6–20, co-op 2 pemain, editor peta pemain, mode gelombang tanpa akhir.

### Catatan teknis
- Three.js + Vite + TypeScript. Portret layar penuh 100dvh; kamera ortografis miring 60° menampilkan seluruh arena. HUD safe-area. robots.txt dan noindex, nofollow.
- Grid disimpan sebagai array; pergerakan musuh dengan A* yang memperhitungkan biaya menghancurkan dinding. Dinding memakai InstancedMesh; puing dan peluru memakai object pool.
- Aset low-poly: Tiko, Si Kumbang, 7 musuh, 4 bos, mercusuar mini, bata kayu, balok busa, baja, air, semak, pasir, es, konveyor, kereta, tong, power-up, buku. Maks. 100 draw call, 150 ribu segitiga.
