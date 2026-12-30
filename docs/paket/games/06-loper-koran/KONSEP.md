# Loper Kampung: BMX Koran Pagi

**Status:** konsep, belum ada kode game. **Jumlah level:** 20. **Kunci simpanan:** `semuaide_loper_koran_v1`. **Usulan repo:** `semuaide/loper-koran`.

## Identitas dan urutan prioritas
Baca juga [aturan wajib](../../ATURAN-WAJIB.md), [panduan visual](../../PANDUAN-VISUAL.md), [panduan teknis](../../TEKNIS.md), dan [tugas build](TUGAS-BUILD.md).

Bagian A dan B di bawah **mengalahkan** dokumen konsep asli pada bagian C jika berbeda. Hal yang disebut "usulan" adalah tambahan untuk melengkapi paket dan dapat diubah oleh pemilik.

![Loper Kampung: BMX Koran Pagi — gambar.jpg](gambar.jpg)

## A. Deskripsi gambar referensi
- Kamera **tinggi dan miring** melihat jalan paving kampung pada pagi yang cerah. Rumah beratap genteng merah, dinding biru, pagar bambu, papan **KAMPUNG BERKAH RT 03 / 07**, **POS RONDA**, dan **RT 03 / RW 02**.
- **Raka** berambut hitam runcing, kaus kuning, celana biru, pelindung lutut, mengendarai BMX sambil melempar koran gulung ke kotak pos hijau. Ada juga kotak pos merah.
- Rintangan: anjing cokelat-putih, becak yang dikayuh pengemudi bertopi caping, dan anak berskateboard berhelm hijau serta kaus hijau. Ada genangan air.
- HUD: kiri atas koran **x 18**; kanan atas skor **2,450** dan **+120**. Kanan bawah tombol bulat besar **LEMPAR**.

## B. Penyesuaian mengikuti gambar
- Gunakan kamera tinggi yang mengikuti Raka **dari belakang** sesuai dokumen, sehingga pemain melihat jalan dan rintangan di depan. Pertahankan sudut tinggi, warna cerah, dan karakter dari gambar. Pada gambar, Raka tampak menghadap kamera; ini hanya pilihan sudut ilustrasi.
- Sediakan tombol **LEMPAR** besar: seret tombol ke kiri atau kanan lalu lepaskan untuk memilih arah; ketukan biasa melempar ke rumah pelanggan terdekat yang ditandai garis bidik. Pertahankan juga kontrol usap dan ketuk dari dokumen.
- Tandai rumah pelanggan dengan tanda atap hijau **dan** ikon, agar tidak hanya bergantung pada warna.
- Tulis angka dengan format Indonesia pada layar, misalnya **2.450**.
- Tambahkan tombol kecil lonceng dan indikator nyawa.

### Audio
Musik dangdut-funk instrumental orisinal. Efek: lonceng sepeda, koran dilempar, koran masuk kotak pos, anjing menggonggong, roda becak, dan percikan genangan.

## C. Dokumen konsep lengkap
Gaya: 3D low-poly/stylized layar penuh. Semua karakter dan nama di dokumen ini original.

**Cerita.** Raka (16), loper koran harian *Kabar Warga* milik Bu Sinta, memakai BMX untuk mengantar koran ke seluruh kampung. Sindikat "Cetak Gelap" pimpinan Bos Timbul menyebar koran palsu dan menghalangi pengiriman. Raka harus mengantar semua pesanan dan mengungkap mereka.

### 1. Core loop
1. Pilih rute di peta kampung. Raka membawa 1 koran per pelanggan + 6 koran cadangan.
2. BMX melaju otomatis ke arah depan layar (kamera di belakang, sedikit dari atas). Lintas 5 lajur.
3. Rumah pelanggan punya tanda atap hijau; rumah bukan pelanggan berwarna biasa. Lempar koran ke kiri atau kanan.
4. Kumpulkan koin dan paket koran, hindari rintangan, lalu capai pos akhir.
5. Terima upah, belanja peningkatan sepeda, buka rute berikutnya.
- Durasi: 90–150 detik per level. Bos: 2–3 menit.
- Poin: masuk kotak pos 100, jatuh di teras 50, mengenai rumah bukan pelanggan −50 dan −5 koin. Lemparan tepat 5 kali berturut-turut memberi pengali ×2; 10 kali ×3.
- Bintang: ★1 selesai dan target terkirim; ★2 kirim minimal 90% pelanggan; ★3 kirim 100% tanpa menabrak lebih dari 2 kali.
- Nyawa: 3. Tiap tabrakan berat −1 nyawa, lalu kebal 1,5 detik. Kalah jika nyawa 0 atau peluang mencapai target sudah tidak mungkin.

### 2. Kontrol sentuh
| Gerakan | Aksi |
|---|---|
| Seret horizontal di separuh kiri | Pindah lajur secara halus |
| Usap ke atas | Lompat / bunny hop |
| Usap ke bawah | Merunduk di bawah jemuran |
| Ketuk separuh kanan atas | Lempar ke kanan |
| Ketuk separuh kanan bawah | Lempar ke kiri |
| Tahan 0,4 detik lalu lepas di area lempar | Lemparan melambung ke balkon |
| Tombol lonceng kecil (kiri bawah) | Lonceng, jeda 3 detik |

Mode kidal menukar sisi kontrol. Garis bidik tipis menunjukkan rumah tujuan terdekat. Tombol jeda ada di pojok kanan atas. Ukuran tombol minimal 48 × 48 px.

### 3. Level
| # | Nama / tema | Kesulitan | Tujuan | Mekanik baru |
|---|---|---|---|---|
| 1 | Gang Melati, pagi cerah | Mudah | Kirim 8 dari 10 koran | Lempar kiri dan kanan |
| 2 | Taman Bacaan RW 03 | Mudah | Kirim 10 dari 12 | Lompati lubang dan ambil ramp |
| 3 | Pasar Subuh | Mudah | Kirim 11 dari 14 | Pedagang menyeberang, lonceng |
| 4 | Gang Jemuran | Mudah | Kirim 12 dari 15 | Merunduk di bawah jemuran |
| 5 | Pos Koran Palsu | Bos, mudah | Kalahkan Bang Jagoan Darto; kirim 12 dari 15 | Bos 1 |
| 6 | Kampung Tepi Sungai | Sedang | Kirim 13 dari 16 | Jembatan sempit 3 lajur |
| 7 | Sawah Pagi | Sedang | Kirim 14 dari 17 | Lumpur memperlambat 30% |
| 8 | Desa Perbukitan | Sedang | Kirim 15 dari 18 | Turunan cepat; lemparan melambung |
| 9 | Kompleks Rumah Susun | Sedang | Kirim 15 dari 18 | Pelanggan balkon, lempar berantai |
| 10 | Gudang Koran Bekas | Bos, sedang | Kalahkan Nyonya Gunting Warsi | Bos 2 |
| 11 | Kota Lama Saat Hujan | Sedang | Kirim 16 dari 19 | Jalan licin dan genangan listrik |
| 12 | Terminal Angkot | Sulit | Kirim 17 dari 20 | Angkot berpindah lajur |
| 13 | Pesisir Nelayan | Sulit | Kirim 17 dari 20 | Angin samping membelokkan lemparan |
| 14 | Pasar Malam Lampion | Sulit | Kirim 18 dari 21 | Malam hari; lampu sepeda |
| 15 | Alun-Alun Festival | Bos, sulit | Kalahkan Si Kembar Dua Roda, Bimo dan Bayu | Bos 3 |
| 16 | Kawasan Industri | Sulit | Hancurkan 10 tumpukan koran palsu dan kirim 16 koran | Sasaran koran palsu berhadiah |
| 17 | Jalur Kereta Desa | Sulit | Kirim 18 dari 21 | Palang kereta dan dua jalur bercabang |
| 18 | Kabut Pegunungan | Sangat sulit | Kirim 19 dari 22 | Kabut; pelanggan hanya ditandai lonceng |
| 19 | Pengejaran ke Percetakan | Sangat sulit | Kirim 19 dari 22 dalam 120 detik | Mobil pengejar; gagal jika tersusul |
| 20 | Percetakan Cetak Gelap | Bos akhir | Kalahkan Bos Timbul dan kirim 15 edisi khusus | Bos akhir tiga fase |

### 4. Musuh dan rintangan
| Nama | Muncul | Perilaku dan cara mengatasi |
|---|---|---|
| Si Belang, anjing penjaga | 1 | Menggonggong 1 detik lalu mengejar satu lajur. Lonceng membuatnya berhenti 2 detik; kena = −1 nyawa |
| Becak Pak Udin | 1 | Melaju lambat di satu lajur; oper atau lompati dari ramp |
| Skater Jeki | 2 | Zigzag dua lajur; lompati atau lempar koran untuk menghindar (Jeki hanya terkejut dan berhenti) |
| Penjual Gorengan Keliling | 3 | Menghalangi dua lajur; belok |
| Ayam Kadut | 3 | Menyeberang; tidak mengurangi nyawa, hanya melambat 20% selama 1 detik |
| Monyet Pencuri Momon | 8 | Mengambil 2 koran jika menyentuh Raka; kena lemparan koran akan kabur |
| Pengendara Liar | 12 | Menyenggol pemain ke lajur lain; peringatan panah 1,2 detik |
| Drone Selebaran | 16 | Menjatuhkan pupuk kertas ke area merah; kena 2 lemparan koran untuk menjatuhkannya |

### 5. Bos
| Bos | Level | HP / cara menang | Serangan dan fase |
|---|---|---|---|
| Bang Jagoan Darto, naik skateboard motor | 5 | 12 lemparan koran | Fase 1: melempar gulungan kertas ke 1 lajur. Fase 2 (HP ≤ 6): memanggil 2 anjing. Raka mendapat paket koran tak terbatas selama pertarungan, laju lempar maks. 3/detik |
| Nyonya Gunting Warsi, gerobak gunting raksasa | 10 | 20 lemparan | Memotong jalur dengan gunting (area peringatan 1 detik); pada HP ≤ 10 membuka payung perisai yang hancur setelah 3 lemparan |
| Bimo dan Bayu, si kembar | 15 | 12 + 12 lemparan | Saling bertukar lajur setiap 3 detik; tersisa satu, kecepatan +25% dan melempar dua bola sekaligus |
| Bos Timbul, truk percetakan "Si Gading" | 20 | 40 lemparan | Fase 1: tumpukan koran palsu. Fase 2: drone dan barikade. Fase 3: truk mempercepat laju; lempar ke cerobong belakang yang terbuka setiap 2 detik |

Selama bos, paket +10 koran muncul setiap 5 detik. Raka mulai dengan koran cadangan ditambah 20.

### 6. Peningkatan
| Peningkatan | Efek per tingkat | Tingkat maks. | Harga dasar |
|---|---|---|---|
| Rangka Bambu Ringan | +1 nyawa pada tingkat 2 dan 4; tingkat lain kebal +0,3 detik | 4 | 300 |
| Tas Selempang | +3 koran cadangan | 5 | 200 |
| Sarung Tangan Bidik | Area tangkap kotak pos +15% | 4 | 250 |
| Roda Empuk | Kecepatan maksimal +4%, pemulihan setelah lumpur +15% | 5 | 200 |
| Lonceng Kuningan | Jeda lonceng −0,4 detik; tingkat 3 membuat skater menjauh | 3 | 350 |
| Koran Ganda | Peluang 10% lemparan memantul ke pelanggan kedua di sisi yang sama | 3 | 500 |

Harga tingkat n (mulai 1): **harga = harga dasar × n**. Contoh Tas Selempang: 200, 400, 600, 800, 1.000.
BMX kosmetik: BMX Hijau Todak (awal), Merah Cabe (1.500 koin), Biru Langit (25 bintang), Emas Warga (menang level 20). Total biaya semua peningkatan: 300×10 + 200×15 + 250×10 + 200×15 + 350×6 + 500×6 = 3.000 + 3.000 + 2.500 + 3.000 + 2.100 + 3.000 = **16.600 koin**.

### 7. Progresi dan ekonomi
- Mata uang: **Koin Warga**. Semua diperoleh dengan bermain; tidak ada pembelian dengan uang asli.
- Upah pengiriman: 8 koin per koran masuk kotak pos, 4 koin per koran di teras. Koin di jalan bernilai 2; tiap level berisi 30–50 koin jalan.
- Kemenangan pertama level n: **150 + 25 × n** koin. Menang ulang: 40% dari itu, maksimal 5 pembayaran penuh per jam per level; setelah itu hanya upah pengiriman.
- Kalah: tetap menyimpan 50% upah pengiriman dan koin jalan yang diambil, ditambah 1 kartu sinopsis.
- Bos pertama kali: bonus 500 koin. Tiap 10 bintang baru: 300 koin (total 60 bintang).
- Perkiraan sekali tamat 20 level: kemenangan pertama Σ(150 + 25n) = 3.000 + 5.250 = 8.250; 4 bos = 2.000; pengiriman dan jalan sekitar 150 × 20 = 3.000; total sekitar **13.250 koin**. Sisa peningkatan dibayar dari misi harian dan permainan ulang.
- Level berikutnya terbuka setelah menang. Tidak ada energi yang membatasi jumlah permainan.

### 8. Power-up otomatis
Langsung aktif saat disentuh. Hanya ikon kecil dan bunyi singkat; tidak ada pop-up.
| Power-up | Efek | Durasi |
|---|---|---|
| Kopi Sachet | Kecepatan +30%, menembus rintangan ringan | 5 detik |
| Magnet Sedot | Menarik koin dan koran dalam radius 4 m | 8 detik |
| Koran Pelangi | Setiap lemparan tepat sasaran tanpa perlu membidik | 6 detik |
| Helm Gelembung | Menahan 1 tabrakan | 1 kali, hingga 15 detik |
| Roti Bakar | +1 nyawa, tidak melebihi nyawa maksimal | Seketika |
| Paket Koran | +8 koran | Seketika |

### 9. Misi harian
Setiap hari pukul 00.00 WIB muncul 3 misi acak dari daftar. Hadiah selesai ketiganya: 1 kartu sinopsis + 200 koin.
| Misi | Hadiah |
|---|---|
| Kirim 40 koran | 150 koin |
| Masukkan 20 koran ke kotak pos | 150 koin |
| Lakukan 15 lompatan | 100 koin |
| Usir 5 anjing dengan lonceng | 120 koin |
| Ambil 10 power-up | 120 koin |
| Raih 3 bintang di 1 level | 200 koin |
| Kalahkan 1 bos | 250 koin |

### 10. Hadiah buku
Buku best-seller sungguhan. Sampul asli ditambahkan kemudian; sementara tampilkan sampul teks.
| Level | Buku | Penulis |
|---|---|---|
| 2 | Diary of a Wimpy Kid | Jeff Kinney |
| 4 | Matilda | Roald Dahl |
| 5 | Laskar Pelangi | Andrea Hirata |
| 8 | The Kite Runner | Khaled Hosseini |
| 10 | The Alchemist | Paulo Coelho |
| 13 | Atomic Habits | James Clear |
| 15 | Rich Dad Poor Dad | Robert T. Kiyosaki |
| 17 | The Psychology of Money | Morgan Housel |
| 18 | Bumi Manusia | Pramoedya Ananta Toer |
| 20 | Harry Potter and the Philosopher's Stone | J.K. Rowling |

- Kemenangan pertama di level tersebut memberi kartu buku lengkap.
- **Kalah tetap memberi 1 kartu sinopsis**, setiap kali permainan berakhir kalah. Menang di level tanpa buku lengkap memberi 1 kartu sinopsis.
- 3 kartu sinopsis buku yang sama menjadi 1 kartu buku lengkap. Pilih buku yang belum dimiliki.
- Duplikat buku lengkap = 100 koin. Hadiah buku ditampilkan di layar hasil, tidak menyela permainan.

### 11. Layar UI
1. Menu utama: Main, Koleksi Buku, Bengkel, Misi, Pengaturan.
2. Peta kampung: 20 rute dan bintang.
3. Persiapan rute: target, peningkatan, tombol Mulai.
4. HUD bermain: nyawa, jumlah koran, pelanggan tersisa, kombo, progres; tipis dan transparan.
5. Jeda.
6. Hasil menang / kalah beserta hadiah buku.
7. Bengkel BMX.
8. Koleksi buku dan sinopsis.
9. Misi harian.
10. Pengaturan: suara, getar, mode kidal, kualitas grafis, kurangi gerakan.

### 12. Simpanan
Kunci localStorage: **`semuaide_loper_koran_v1`**.
Isi: `{ version, koin, levelTerbuka, bintang, peningkatan, bmx, kosmetik, buku, kartuSinopsis, misiHarian, tanggalMisi, pengaturan }`. Simpan setelah setiap level, pembelian, dan saat halaman disembunyikan. Hadiah diberi sekali per ID percobaan agar tidak dobel saat dimuat ulang.

### 13. MVP dan pengembangan lanjutan
- **MVP:** level 1–5 termasuk Bos Darto (desain data tetap untuk 20 level; 15 level lain dibuat dari modul yang sama sebelum rilis penuh), Raka, 4 musuh awal, 3 peningkatan, buku, misi harian, simpanan lokal.
- **Lanjutan:** level 6–20, cuaca, pelanggan harian spesial, mode kiriman tanpa akhir, tantangan skor mingguan, BMX kosmetik.
- Rilis lengkap wajib memiliki minimal 20 level.

### 14. Catatan teknis
- **Three.js + Vite + TypeScript.** Kamera perspektif mengikuti Raka, FOV 60. Render layar penuh potret 100dvh, hormati safe-area; HUD DOM/CSS. Tambahkan robots.txt Disallow: / dan meta noindex, nofollow.
- Jalur dibuat dari potongan 20 m yang dipakai ulang dari data JSON level. Proyektil memakai lintasan parabola analitik.
- Model GLB dikompresi; pakai MeshLambertMaterial atau MeshStandardMaterial flat shading, satu cahaya directional dan satu hemisphere. Instancing untuk rumah, pohon, koin. Anggaran < 100 draw call, < 150 ribu segitiga, pixel ratio maks. 2, target 60 fps (30 fps di mode hemat).
- Daftar aset low-poly: Raka beserta BMX (1.500 segitiga), 6 variasi rumah kampung, kotak pos, warung, pohon pisang, pohon mangga, tiang listrik dan jemuran, ramp, lubang, jembatan, lumpur, angkot, palang kereta, anjing, becak, skater, gerobak, ayam, monyet, pengendara liar, drone, 4 bos, gulungan koran, koin, ikon power-up 3D, buku.
- Audio: musik dangdut-funk instrumental asli dan efek lonceng, lemparan, dan kotak pos.
