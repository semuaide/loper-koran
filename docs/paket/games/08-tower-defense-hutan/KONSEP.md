# Tower Defense Hutan

**Status:** konsep, belum ada kode game. **Jumlah level:** 40. **Kunci simpanan:** `semuaide_tower_defense_v1`. **Usulan repo:** `semuaide/tower-defense-hutan`.

## Identitas dan urutan prioritas
Baca juga [aturan wajib](../../ATURAN-WAJIB.md), [panduan visual](../../PANDUAN-VISUAL.md), [panduan teknis](../../TEKNIS.md), dan [tugas build](TUGAS-BUILD.md).

Bagian A dan B di bawah **mengalahkan** dokumen konsep asli pada bagian C jika berbeda. Hal yang disebut "usulan" adalah tambahan untuk melengkapi paket dan dapat diubah oleh pemilik.

![Tower Defense Hutan — gambar.jpg](gambar.jpg)

## A. Deskripsi gambar referensi
- Kamera **tinggi miring** melihat hutan tropis dengan reruntuhan candi berlumut. Jalan setapak batu berkelok dari latar belakang ke bagian bawah.
- Bos **golem batu** raksasa berada di belakang, tubuhnya berlumut, mata dan dada bersinar biru muda.
- Musuh kecil: makhluk kotak cokelat bermata jingga dan robot kotak abu-abu-biru.
- Tiga menara: **Bambu Meriam** menembakkan bola hijau; **Menara Layangan** berupa menara kayu beratap layang-layang jingga dan biru dengan pemanah yang menembakkan anak panah merah muda; **Gong Gelombang** menghasilkan lingkaran gelombang emas.
- HUD: kiri atas **Gelombang 20/20 - Bos**, hati **15/15**, koin **2.450**; kanan atas jeda. Bawah: panel **BANGUN MENARA** dengan **BAMBU MERIAM 150**, **MENARA LAYANGAN 200**, **GONG GELOMBANG 250**, dan tombol bulat **x2**.

## B. Penyesuaian mengikuti gambar
- Nama game belum dipilih pemilik. Usulan: **Penjaga Candi Rimba**. Pakai nama sementara **Tower Defense Hutan** sampai pemilik memilih.
- **Ganti empat menara lama dengan tiga menara** berikut sebagai menara utama. Nilai baru di bawah adalah usulan awal untuk diseimbangkan.

| Menara | Biaya | Kerusakan | Jangkauan | Kecepatan | Sifat | Kemampuan tingkat 3 |
|---|---|---|---|---|---|---|
| Bambu Meriam | 150 | 25 | 2,5 petak | 0,5/dtk | Kerusakan area radius 1 petak; tidak menyerang musuh terbang | Radius ledakan +50% |
| Menara Layangan | 200 | 18 | 3,5 petak | 1,0/dtk | Satu target jarak jauh; dapat menyerang musuh terbang | Panah menembus 2 musuh |
| Gong Gelombang | 250 | 8 | 2,5 petak | 0,7/dtk | Gelombang mengenai semua musuh dalam radius dan memperlambat 35% selama 2 detik | Peluang 20% membuat musuh berhenti 1 detik |

- Koin awal level naik dari 250 menjadi **300**.
- Nyawa markas awal menjadi **15**. Bintang: 3 jika sisa nyawa ≥ 90%, 2 jika ≥ 50%, 1 jika tersisa di bawah 50% tetapi menang. Hitung terhadap nyawa maksimal agar upgrade nyawa tetap adil.
- Level **4-8 Istana Golem** memakai **20 gelombang** dan bos golem batu sesuai gambar. Level lain tetap memakai jumlah gelombang dalam tabel. Seimbangkan HP dan pendapatan koin level 4-8 saat uji coba.
- Ubah tampilan musuh menjadi makhluk dan robot hutan buatan sendiri. Pertahankan statistik lama dengan pemetaan berikut:

| Musuh lama | Tampilan dan nama baru |
|---|---|
| Goblin | Boneka Kayu cokelat bermata jingga |
| Goblin cepat | Boneka Lumut kecil |
| Serigala | Robot Merayap cepat |
| Orc | Robot Batu-Besi abu-abu-biru |
| Orc perisai | Robot Perisai |
| Dukun goblin | Robot Pemulih |
| Ogre kecil | Golem Kecil |
| Bos Ogre | Raja Boneka Kayu |
| Raja Goblin penunggang serigala | Raja Lumut penunggang robot |
| Buaya raksasa | Buaya Rawa Mekanik |
| Golem batu | Golem Candi Raksasa |
| Raja Ogre | Raja Benteng Besi |

- Power-up lama **Hujan Panah** menjadi **Hujan Panah Layangan**: Menara Layangan menembak 2× lebih cepat. **Beku Massal** menjadi **Gema Gong Raya** dengan efek yang sama.
- Pemanah di Menara Layangan memakai ikat kepala atau topi dan terlihat berambut.
- Panel bawah menampilkan tiga kartu menara. Ketuk kartu lalu ketuk petak, atau seret kartu ke petak. Tampilkan lingkaran jangkauan saat memilih.
- Nama musuh dan bos baru di atas adalah usulan paket ini.

### Audio
Musik gamelan modern yang cerah, bertambah cepat saat bos muncul. Efek: meriam bambu, busur, gong, menara dibangun, koin, dan langkah berat golem.

## C. Dokumen konsep lengkap
Status: konsep. 
Nama: belum dipilih.

### 1. Ringkasan

Musuh berjalan di jalan tanah yang berkelok di hutan menuju markas pemain. Pemain membangun menara di sisi jalan untuk menghentikan mereka. Gambar konsep menampilkan menara pemanah di atas batu, meriam, menara kristal es, menara petir, goblin, dan bos ogre besar.

- Tampilan: portrait HP.
- Durasi satu level: 4–7 menit.
- Kontrol: ketuk petak untuk membangun, ketuk menara untuk upgrade atau jual.

### 2. Core loop

1. Pilih level di peta.
2. Bangun menara dengan koin awal.
3. Mulai gelombang. Musuh yang kalah memberi koin.
4. Di antara gelombang, bangun menara baru atau upgrade menara yang ada.
5. Tahan semua gelombang, termasuk bos di gelombang terakhir.
6. Hasil: bintang 1–3 berdasarkan sisa nyawa markas, lalu hadiah buku.
7. Koin permanen dan bintang dipakai untuk upgrade menara di luar level.

### 3. Aturan dasar

| Hal | Nilai awal |
|---|---|
| Nyawa markas | 20 |
| Koin awal level | 250 |
| Jumlah gelombang per level | 12 (level awal 8) |
| Jeda antar gelombang | 8 detik, bisa dilewati dengan tombol "Mulai cepat" (+10 koin) |
| Kecepatan game | ×1 dan ×2 |
| Menara terjual | Kembali 70% dari total biaya |

Nyawa berkurang sesuai musuh yang lolos: goblin 1, orc 2, serigala 1, ogre kecil 3, bos 10.

### 4. Menara

| Menara | Biaya | Kerusakan | Jangkauan | Kecepatan serang | Khusus |
|---|---|---|---|---|---|
| Pemanah | 100 | 8 | 3,0 petak | 1,2/dtk | Target tunggal, cepat |
| Meriam | 150 | 25 | 2,5 petak | 0,5/dtk | Kerusakan area radius 1 petak, lambat |
| Kristal Es | 125 | 4 | 2,5 petak | 1,0/dtk | Memperlambat 35% selama 2 detik |
| Petir | 175 | 14 | 3,0 petak | 0,8/dtk | Menyambar hingga 3 musuh |

#### Upgrade
Setiap menara punya 3 level.

| Level | Biaya upgrade | Efek |
|---|---|---|
| 2 | 80% biaya dasar | Kerusakan +50%, jangkauan +0,3 petak |
| 3 | 150% biaya dasar | Kerusakan +100% dari level 1, membuka 1 kemampuan khusus |

Kemampuan khusus level 3:
- Pemanah: panah tembus 2 musuh.
- Meriam: radius ledakan +50%.
- Kristal Es: peluang 20% membekukan 1 detik.
- Petir: menyambar hingga 5 musuh.

Rumus kerusakan level: `D(L) = D1 × (1 + 0,5 × (L − 1))`.

### 5. Musuh

| Musuh | HP dasar | Kecepatan | Koin | Catatan |
|---|---|---|---|---|
| Goblin | 30 | Sedang | 6 | Musuh utama |
| Goblin cepat | 20 | Cepat | 6 | Kecil, lincah |
| Serigala | 25 | Sangat cepat | 7 | Muncul berkelompok |
| Orc | 80 | Lambat | 12 | Tahan lama |
| Orc perisai | 120 | Lambat | 16 | Kerusakan dari depan −40%, meriam dan petir menembus |
| Dukun goblin | 60 | Sedang | 14 | Menyembuhkan musuh sekitar 5 HP/dtk |
| Ogre kecil | 250 | Lambat | 30 | Mini bos |
| Bos Ogre | 1.500 | Sangat lambat | 150 | Gelombang terakhir, memukul tanah dan membuat menara terdekat berhenti 2 detik setiap 10 detik |

Skala HP per level: `HP = HP dasar × (1 + 0,12 × (level − 1)) × (1 + 0,06 × (gelombang − 1))`.

### 6. Level dan progres

| Dunia | Tema | Jumlah level | Bos |
|---|---|---|---|
| 1 | Hutan Hijau | 8 | Bos Ogre |
| 2 | Hutan Bambu | 8 | Raja Goblin penunggang serigala |
| 3 | Rawa Kabut | 8 | Buaya raksasa |
| 4 | Gunung Berbatu | 8 | Golem batu |
| 5 | Kastil Ogre | 8 | Raja Ogre |

MVP: Dunia 1 dan 2, total 16 level.

Bintang:
- 3 bintang: sisa nyawa 18–20.
- 2 bintang: sisa nyawa 10–17.
- 1 bintang: sisa nyawa 1–9.

Membuka level berikutnya butuh minimal 1 bintang di level sebelumnya. Membuka dunia berikutnya butuh total 18 bintang di dunia sebelumnya.

#### Daftar lengkap 40 level
Level dibuka sesuai syarat bintang di atas. MVP mencakup dunia 1 dan 2, yaitu 16 level pertama.

| Level | Nama | Tema | Kesulitan | Tujuan |
|---|---|---|---|---|
| 1-1 | Jalan Setapak | Hutan Hijau | Sangat mudah | Tahan 8 gelombang |
| 1-2 | Padang Rumput | Hutan Hijau | Sangat mudah | Tahan 8 gelombang; capai minimal 18 sisa nyawa untuk bonus |
| 1-3 | Tepi Sungai | Hutan Hijau | Sangat mudah | Tahan 10 gelombang dan kalahkan semua musuh |
| 1-4 | Bukit Batu | Hutan Hijau | Sangat mudah | Tahan 10 gelombang termasuk serigala cepat |
| 1-5 | Persimpangan Pohon | Hutan Hijau | Sangat mudah | Tahan 12 gelombang di jalan bercabang |
| 1-6 | Lembah Bunga | Hutan Hijau | Mudah | Tahan 12 gelombang dengan perisai musuh |
| 1-7 | Pintu Hutan | Hutan Hijau | Mudah | Tahan 12 gelombang yang mencakup ogre kecil |
| 1-8 | Benteng Ogre | Hutan Hijau | Mudah | Tahan 12 gelombang dan kalahkan Bos Ogre |
| 2-1 | Gerbang Bambu | Hutan Bambu | Mudah | Tahan 8 gelombang |
| 2-2 | Jembatan Bambu | Hutan Bambu | Mudah | Tahan 8 gelombang; capai minimal 18 sisa nyawa untuk bonus |
| 2-3 | Kebun Lumut | Hutan Bambu | Mudah | Tahan 10 gelombang dan kalahkan semua musuh |
| 2-4 | Air Terjun Hijau | Hutan Bambu | Mudah | Tahan 10 gelombang termasuk serigala cepat |
| 2-5 | Jalur Serigala | Hutan Bambu | Mudah | Tahan 12 gelombang di jalan bercabang |
| 2-6 | Celah Kabut | Hutan Bambu | Sedang | Tahan 12 gelombang dengan perisai musuh |
| 2-7 | Kuil Bambu | Hutan Bambu | Sedang | Tahan 12 gelombang yang mencakup ogre kecil |
| 2-8 | Kamp Raja Goblin | Hutan Bambu | Sedang | Tahan 12 gelombang dan kalahkan Raja Goblin penunggang serigala |
| 3-1 | Muara Rawa | Rawa Kabut | Sedang | Tahan 8 gelombang |
| 3-2 | Jembatan Lapuk | Rawa Kabut | Sedang | Tahan 8 gelombang; capai minimal 18 sisa nyawa untuk bonus |
| 3-3 | Danau Teratai | Rawa Kabut | Sedang | Tahan 10 gelombang dan kalahkan semua musuh |
| 3-4 | Pasar Rawa Tua | Rawa Kabut | Sedang | Tahan 10 gelombang termasuk serigala cepat |
| 3-5 | Pohon Bakau | Rawa Kabut | Sedang | Tahan 12 gelombang di jalan bercabang |
| 3-6 | Kabut Tebal | Rawa Kabut | Sulit | Tahan 12 gelombang dengan perisai musuh |
| 3-7 | Pulau Lumpur | Rawa Kabut | Sulit | Tahan 12 gelombang yang mencakup ogre kecil |
| 3-8 | Sarang Buaya | Rawa Kabut | Sulit | Tahan 12 gelombang dan kalahkan Buaya raksasa |
| 4-1 | Kaki Gunung | Gunung Berbatu | Sulit | Tahan 8 gelombang |
| 4-2 | Tebing Angin | Gunung Berbatu | Sulit | Tahan 8 gelombang; capai minimal 18 sisa nyawa untuk bonus |
| 4-3 | Tambang Besi | Gunung Berbatu | Sulit | Tahan 10 gelombang dan kalahkan semua musuh |
| 4-4 | Ngarai Sempit | Gunung Berbatu | Sulit | Tahan 10 gelombang termasuk serigala cepat |
| 4-5 | Jembatan Batu | Gunung Berbatu | Sulit | Tahan 12 gelombang di jalan bercabang |
| 4-6 | Puncak Salju | Gunung Berbatu | Sangat sulit | Tahan 12 gelombang dengan perisai musuh |
| 4-7 | Lereng Longsor | Gunung Berbatu | Sangat sulit | Tahan 12 gelombang yang mencakup ogre kecil |
| 4-8 | Istana Golem | Gunung Berbatu | Sangat sulit | Tahan 12 gelombang dan kalahkan Golem batu |
| 5-1 | Parit Kastil | Kastil Ogre | Sangat sulit | Tahan 8 gelombang |
| 5-2 | Gerbang Luar | Kastil Ogre | Sangat sulit | Tahan 8 gelombang; capai minimal 18 sisa nyawa untuk bonus |
| 5-3 | Barak Goblin | Kastil Ogre | Sangat sulit | Tahan 10 gelombang dan kalahkan semua musuh |
| 5-4 | Menara Pengawas | Kastil Ogre | Sangat sulit | Tahan 10 gelombang termasuk serigala cepat |
| 5-5 | Pelataran Besi | Kastil Ogre | Sangat sulit | Tahan 12 gelombang di jalan bercabang |
| 5-6 | Ruang Bawah Tanah | Kastil Ogre | Ahli | Tahan 12 gelombang dengan perisai musuh |
| 5-7 | Lorong Emas | Kastil Ogre | Ahli | Tahan 12 gelombang yang mencakup ogre kecil |
| 5-8 | Ruang Tahta | Kastil Ogre | Ahli | Tahan 12 gelombang dan kalahkan Raja Ogre |

#### Upgrade permanen
Koin sisa level dan hadiah bintang masuk ke toko upgrade:
- Kerusakan semua menara +5% per level, 10 level, biaya 200 × 1,6^n.
- Koin awal +25 per level, 6 level.
- Nyawa markas +2 per level, 5 level.

### 7. Power-up otomatis

Power-up aktif sendiri tanpa pop-up:
- **Hujan Panah**: setiap 45 detik, semua pemanah menembak 2× lebih cepat selama 6 detik.
- **Beku Massal**: saat nyawa markas turun ke 5 atau kurang, semua musuh melambat 50% selama 5 detik. Sekali per level.
- **Koin Ganda**: musuh yang kalah dalam 10 detik setelah gelombang dimulai memberi koin ×2.

Ikon kecil dengan hitung mundur muncul di bawah bilah atas.

### 8. Hadiah buku

- Menang dengan 3 bintang: peluang 35% kartu buku lengkap, jika tidak kartu sinopsis.
- Menang dengan 1–2 bintang: peluang 15% kartu buku lengkap, jika tidak kartu sinopsis.
- Kalah: tetap mendapat **1 kartu sinopsis**.
- Bos menjatuhkan peti buku. Pertama kali bos dikalahkan, pemain pasti mendapat 1 kartu buku lengkap.
- Buku adalah best-seller terkenal dengan sampul asli. Buku yang sudah dimiliki diganti 50 koin permanen.
- Buku dikirim ke rak portal Semuaide GitHub.

### 9. Daftar fitur

- 4 jenis menara dengan 3 level upgrade.
- 8 jenis musuh dan 5 bos.
- 5 dunia, 40 level.
- Bintang, peta dunia, dan upgrade permanen.
- Kecepatan ×2 dan mulai gelombang lebih cepat.
- Power-up otomatis.
- Hadiah buku dan kartu sinopsis.
- Simpan lokal, kunci `semuaide_tower_defense_v1`.
- Mode tanpa akhir (setelah MVP): gelombang terus sampai kalah, skor tertinggi.

### 10. Cakupan MVP

- Dunia 1 dan 2, 16 level.
- 4 menara, upgrade sampai level 3.
- 6 musuh dan 2 bos.
- Bintang, upgrade permanen dasar.
- Hadiah buku.
- Portrait HP, 3D low-poly, robots.txt dan noindex.

### 11. UI
- Atas: koin, nyawa, gelombang.
- Bawah: 4 tombol menara dengan harga.
- Ketuk menara: panel kecil upgrade, jual, dan target (pertama, terakhir, terkuat).
- Jeda: tombol kecil di pojok.
