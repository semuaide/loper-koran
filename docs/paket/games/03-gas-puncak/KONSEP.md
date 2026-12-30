# Gas Puncak: Rival Lereng Nusantara

**Status:** konsep, belum ada kode game. **Jumlah level:** 20. **Kunci simpanan:** `semuaide_gas_puncak_v1`. **Usulan repo:** `semuaide/gas-puncak`.

## Identitas dan urutan prioritas
Baca juga [aturan wajib](../../ATURAN-WAJIB.md), [panduan visual](../../PANDUAN-VISUAL.md), [panduan teknis](../../TEKNIS.md), dan [tugas build](TUGAS-BUILD.md).

Bagian A dan B di bawah **mengalahkan** dokumen konsep asli pada bagian C jika berbeda. Hal yang disebut "usulan" adalah tambahan untuk melengkapi paket dan dapat diubah oleh pemilik.

![Gas Puncak: Rival Lereng Nusantara — gambar.jpg](gambar.jpg)

## A. Deskripsi gambar referensi
- Kamera **rendah dari belakang** motor di jalan pegunungan berkelok saat matahari terbenam. Langit jingga dan ungu, gunung, pohon kelapa, tebing, dan pagar jalan.
- Pengendara pemain memakai helm hitam dan jaket kulit hitam, sedang menendang rival di sebelah kanan. Rival juga berhelm dan berjaket hitam, ditandai panah **RIVAL**. Percikan bunga api muncul dari motor rival.
- Truk biru bertuliskan **MUARA JAYA** berada di lajur kiri. Tepi jalan memiliki efek buram kecepatan.
- HUD: kiri atas **3/6 POSISI** dan **218 KM/J**; kanan atas peta mini jalur dan petunjuk **TIKUNGAN 2**. Bawah: tombol bulat kiri/kanan, lalu tombol ungu **pukul** dan **tendang**.

## B. Penyesuaian mengikuti gambar
- Pakai tombol **kiri** dan **kanan** di bawah kiri sesuai gambar; joystick atau seret tetap tersedia sebagai pilihan.
- Sediakan **Pukul** dan **Tendang** di bawah kanan. Tambahkan dua tombol lebih kecil untuk **Rem/Drift** dan **Nitro**, serta bilah ketahanan motor yang tipis.
- Beri rival warna helm atau jaket yang berbeda-beda agar mudah dibedakan dari pemain saat balapan, tanpa menghilangkan penanda RIVAL.
- Angka **218 km/jam** pada gambar hanya ilustrasi. Kecepatan permainan mengikuti tabel motor dalam dokumen (120–155 km/jam sebelum peningkatan dan nitro).
- Gunakan merek, plat nomor, dan logo motor fiktif.

### Audio
Musik rock elektronik instrumental. Efek: deru mesin mengikuti kecepatan, ban mencicit saat drift, suara pukulan kartun tanpa darah, nitro, dan klakson truk.

## C. Dokumen konsep lengkap
Gaya: 3D low-poly/stylized layar penuh. Karakter dan nama original.

**Kisah:** Dimas Angin, kurir desa dari Lereng Cibening, ikut **Reli Lereng Nusantara** untuk memenangkan hadiah perbaikan jalan desa. Geng **Mawar Hitam** berusaha mengacaukan reli. Balapan fiksi di lintasan tertutup; tidak ada penonton yang bisa terluka.

### Core loop
Pilih motor → balapan melawan 5 rival → injak gas, menikung, drift → pukul atau tendang rival → finis → terima Koin Reli → beli suku cadang. Durasi 2–3 menit. Motor otomatis melaju. Ketahanan motor 100; nol = jatuh dan bangkit setelah 2 detik dengan ketahanan 60. Pukulan dasar 15 kerusakan; pukulan mengarah otomatis ke rival terdekat. Bintang: capai posisi target; finis peringkat 1; tidak jatuh.

### Kontrol sentuh
- Joystick kiri atau seret kiri: belok. Opsi kemiringan perangkat opsional.
- Tombol kanan: **Pukul** (target otomatis kiri/kanan), **Tendang** (jangkauan lebih jauh), **Rem/Drift**, **Nitro**.
- Tahan Rem saat menikung untuk drift; drift 1 detik mengisi 15% nitro.
- Serangan dapat diarahkan dengan menggeser tombol Pukul ke kiri atau kanan. Tombol ≥ 48 px.

### Level
| # | Nama / tema | Kesulitan | Tujuan | Mekanik baru |
|---|---|---|---|---|
| 1 | Kebun Teh Cibening | Mudah | Finis 4 besar, 1,2 km | Belok dan pukul |
| 2 | Tanjakan Pinus | Mudah | Finis 3 besar, 1,4 km | Tendang; tanjakan |
| 3 | Turunan Kabut Tipis | Mudah | Finis 3 besar, 1,5 km | Drift dan nitro |
| 4 | Kampung Sayur | Mudah | Finis 3 besar, 1,6 km | Truk pengangkut hasil panen |
| 5 | Duel Jembatan Naga Batu | Bos, sedang | Menang duel melawan Bayu Palu | Bos 1 |
| 6 | Sawah Terasering | Sedang | Finis 3 besar, 1,8 km | Jalan memutar lewat pematang |
| 7 | Hutan Hujan Lereng | Sedang | Finis 3 besar, 1,8 km | Hujan dan jalan licin |
| 8 | Tebing Kapur | Sulit | Finis 2 besar, 2 km | Longsoran batu kecil |
| 9 | Rampa Danau Biru | Sedang | Finis 3 besar, 2 km | Tanjakan lompat |
| 10 | Final Kawah Hangat | Bos, sulit | Menang melawan Laras Rantai | Bos 2 |
| 11 | Hutan Bambu Malam | Sulit | Finis 2 besar, 2,1 km | Malam dan terowongan |
| 12 | Pasar Pagi Pegunungan | Sulit | Finis 2 besar, 2,2 km | Rute cabang |
| 13 | Padang Savana Angin | Sulit | Finis 2 besar, 2,2 km | Angin samping |
| 14 | Jalan Berbatu Selatan | Sulit | Finis 2 besar, 2,3 km | Jalan kerikil mengurangi cengkeraman |
| 15 | Reli Ganda Puncak Kembar | Bos, sulit | Kalahkan Kakak-Beradik Tara dan Toro | Bos 3 |
| 16 | Lembah Air Terjun | Sulit | Finis 2 besar, 2,4 km | Genangan dan jembatan kayu |
| 17 | Badai Punggung Awan | Sangat sulit | Finis 2 besar, 2,4 km | Petir menandai area; hindari |
| 18 | Jalan Kelok Seribu | Sangat sulit | Finis 1, 2,5 km | Tikungan tajam berurutan |
| 19 | Pendakian Benteng Mawar | Sangat sulit | Finis 2 besar, 2,6 km | Barikade bergerak |
| 20 | Puncak Mahkota | Bos akhir | Kalahkan Raden Guntur dan finis pertama | Bos akhir tiga fase |

### Musuh dan rival
| Rival | HP rider | Perilaku |
|---|---|---|
| Pengendara Santuy | 60 | Balapan biasa, sesekali menyenggol |
| Petinju Mawar | 80 | Mensejajarkan motor lalu memukul |
| Penendang Sepatu Besi | 80 | Menendang dari jarak sedikit lebih jauh |
| Pelempar Oli | 70 | Menjatuhkan tumpahan oli |
| Pembela Pelindung | 110 | Menghalangi jalan, lambat |
| Pemburu Cepat | 60 | Melaju di depan lalu mengerem mendadak |
Rintangan: truk, batu, kerucut, lubang. HP rival turun ke 0 = rival jatuh selama 3 detik.

### Bos
| Bos | Level | HP | Pola |
|---|---|---|---|
| Bayu Palu | 5 | 250 | Ayunan palu busa; peringatan 0,7 detik. Jatuhkan 1 kali lalu finis di depannya |
| Laras Rantai | 10 | 350 | Rantai busa menyerang dua sisi; meninggalkan oli. Waspada di tikungan |
| Tara dan Toro | 15 | 250 + 250 | Mengapit pemain; serang salah satu agar celah terbuka |
| Raden Guntur | 20 | 550 | Fase 1 balapan; fase 2 memanggil 2 rival; fase 3 motor berlapis perisai, serang ban belakang saat dia drift |

### Senjata dan peningkatan
Senjata diambil di lintasan, otomatis dipakai untuk serangan berikutnya:
- Sapu Panjang: 25 kerusakan, 8 pukulan.
- Rotan Lentur: 30 kerusakan, jangkauan 2,5 m, 6 pukulan.
- Bantal Tinju: 20 kerusakan, dorongan samping kuat, 10 pukulan.
- Bola Busa: lempar ke rival depan, 35 kerusakan, 3 bola.

Motor:
| Motor | Kecepatan maks. | Ketahanan | Harga |
|---|---|---|---|
| Kutilang 125 | 120 km/jam | 100 | Awal |
| Elang Lereng | 135 km/jam | 110 | 2.000 |
| Banteng Batu | 130 km/jam | 150 | 2.500 |
| Garuda Senja | 155 km/jam | 130 | 4.000 |

Suku cadang untuk semua motor, 5 tingkat: Mesin (+3% kecepatan), Rangka (+10 ketahanan), Sarung Tinju (+8% kerusakan), Tabung Nitro (+20% kapasitas). Harga tingkat n = **150 × n**. Total suku cadang = 4 × 150 × 15 = 9.000; dengan semua motor = **17.500** koin.

### Progresi dan ekonomi
- Koin finish: peringkat 1 = 200, 2 = 140, 3 = 100, 4 = 60. Menjatuhkan rival +15, maks. 90 per balapan.
- Kemenangan pertama level n: tambahan **100 + 20 × n**. Bos pertama +400.
- Kalah: dapat 50 koin dan 1 kartu sinopsis.
- Perkiraan sekali tamat dengan rata-rata 150 koin finish: 3.000 + (2.000 + 4.200) + 1.600 + 1.000 rival ≈ **11.800** koin. Motor terakhir bisa dibeli lewat permainan ulang dan misi.
- Tidak ada batasan energi.

### Power-up otomatis
Langsung aktif saat disentuh, hanya ikon kecil, tanpa pop-up.
- Botol Nitro: isi nitro 50%. Kotak Montir: +40 ketahanan. Helm Baja: kebal 5 detik. Api Biru: kecepatan +20% selama 4 detik. Magnet: menarik koin 8 detik. Sarung Ganda: kerusakan serangan ×2 selama 8 detik.

### Misi harian
Reset 00.00 WIB; 3 misi acak. Bonus ketiganya: 250 koin + 1 kartu sinopsis.
| Misi | Hadiah |
|---|---|
| Selesaikan 3 balapan | 180 |
| Drift total 20 detik | 120 |
| Menjatuhkan 10 rival | 150 |
| Finis peringkat 1 | 200 |
| Pakai nitro 15 kali | 120 |
| Lewati 3 lompatan | 100 |

### Hadiah buku
Sampul asli ditambahkan kemudian.
| Level | Buku | Penulis |
|---|---|---|
| 3 | The Alchemist | Paulo Coelho |
| 5 | The Kite Runner | Khaled Hosseini |
| 8 | Ready Player One | Ernest Cline |
| 10 | The Little Prince | Antoine de Saint-Exupéry |
| 13 | Rich Dad Poor Dad | Robert T. Kiyosaki |
| 15 | Dune | Frank Herbert |
| 18 | Laskar Pelangi | Andrea Hirata |
| 20 | The Hobbit | J.R.R. Tolkien |

Kemenangan pertama memberi buku sesuai tabel. **Kalah tetap memberi 1 kartu sinopsis**; kemenangan di level lain juga memberi 1 kartu. 3 kartu sama = 1 buku lengkap. Duplikat = 100 koin.

### Layar UI
Menu utama, peta pegunungan, garasi, HUD balapan (posisi, kecepatan, ketahanan, nitro), jeda, hasil menang/kalah, koleksi buku, misi harian, pengaturan.

### Simpanan
**`semuaide_gas_puncak_v1`**: motor, suku cadang, level, bintang, waktu terbaik, koin, buku, kartu sinopsis, misi, pengaturan.

### MVP dan lanjutan
- MVP: level 1–5, 2 motor, 3 rival, bos 1; data lintasan modular untuk melengkapi 20 level sebelum rilis penuh.
- Lanjutan: level 6–20, balapan online 6 pemain, mode adu waktu dengan hantu, modifikasi visual.

### Catatan teknis
- Three.js + Vite + TypeScript. Portret layar penuh 100dvh, kamera belakang rendah, FOV 65–75 sesuai kecepatan. HUD safe-area. robots.txt dan noindex, nofollow.
- Lintasan berupa spline; posisi kendaraan disimpan sebagai jarak sepanjang lintasan dan offset lateral. Potongan jalan dipakai ulang. Stabilisasi kesulitan: rival tidak menambah kecepatan lebih dari 8% untuk mengejar.
- Aset low-poly: Dimas, 4 motor, 6 rival, 4 bos, hutan pinus, kebun teh, sawah, batu, jembatan, truk, rumah desa, rambu tikungan, power-up, buku. Instancing vegetasi; maks. 100 draw call, 150 ribu segitiga.
