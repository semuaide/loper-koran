# Kancil Cilik dan Candi Rimba

**Status:** konsep, belum ada kode game. **Jumlah level:** 20. **Kunci simpanan:** `semuaide_kancil_rimba_v1`. **Usulan repo:** `semuaide/kancil-rimba`.

## Identitas dan urutan prioritas
Baca juga [aturan wajib](../../ATURAN-WAJIB.md), [panduan visual](../../PANDUAN-VISUAL.md), [panduan teknis](../../TEKNIS.md), dan [tugas build](TUGAS-BUILD.md).

Bagian A dan B di bawah **mengalahkan** dokumen konsep asli pada bagian C jika berbeda. Hal yang disebut "usulan" adalah tambahan untuk melengkapi paket dan dapat diubah oleh pemilik.

![Kancil Cilik dan Candi Rimba — gambar.jpg](gambar.jpg)

## A. Deskripsi gambar referensi
- Kamera perspektif dari **belakang**, sedikit tinggi, mengikuti Kila di jalur batu candi yang berlumut. Di kejauhan ada gerbang candi dan tangga menuju patung emas.
- **Kila** adalah kancil cokelat-jingga dengan telinga besar, mengenakan celana pendek biru bermotif garis putih. Kila sedang berputar dan memecahkan peti kayu; buah, papan kayu, dan koin beterbangan dengan jejak putaran kuning.
- Batu bulat besar mengejar dari kiri belakang. Di depan ada jurang berisi sungai dan paku-paku tajam. Ada pilar batu berukir, tumbuhan, dan bunga ungu.
- HUD: kiri atas penghitung buah **72/100**, kanan atas **3 hati** (2 merah, 1 kosong). Kiri bawah tombol bulat transparan **JUMP**, kanan bawah **SPIN**.

## B. Penyesuaian mengikuti gambar
- Gunakan kamera dan suasana gambar. Jalur permainan adalah jalan batu candi; jurang diberi tanda tepi yang jelas.
- Tombol utama mengikuti gambar: **Lompat** di kiri bawah dan **Putar** di kanan bawah. Tambahkan joystick kecil untuk gerak samping di atas tombol Lompat, serta tombol **Luncur** yang lebih kecil di dekat tombol Putar. Selain itu pemain bisa mengusap layar sesuai pengaturan kontrol.
- Ubah label Inggris **JUMP → Lompat** dan **SPIN → Putar**, dengan ikon yang sama.
- Penghitung buah di kiri atas menampilkan koleksi buah atau pecahan peti level. Simpan jumlah **Biji Embun** sebagai mata uang terpisah dan tampilkan di layar hasil dan jeda.
- Pipo (burung kutilang) dapat muncul sebagai pendamping kecil, tanpa menutupi jalur.

### Audio
Musik instrumental petualangan dengan suling, kendang ringan, dan petikan. Efek: peti kayu pecah, buah terkumpul, putaran berdesir, batu bergulir, dan cipratan air jurang.

## C. Dokumen konsep lengkap
Gaya: 3D low-poly/stylized layar penuh. Karakter dan nama original.

**Kisah:** **Kila**, kancil kecil dari Desa Lumut, dan sahabatnya **Pipo**, burung kutilang, harus mengembalikan lima **Batu Embun** ke Candi Rimba. Kila adalah tokoh baru, terinspirasi cerita rakyat kancil yang cerdik.

### Core loop
Pilih jalur → Kila berlari, melompat, meluncur dan berputar memecahkan peti buah → lewati pengejaran batu → kalahkan bos → kumpulkan Biji Embun → beli kemampuan → buka candi berikutnya. Durasi 2–4 menit. Sebagian besar level dilihat dari belakang dalam jalur lebar 3–5 petak; beberapa bagian menyamping. Kila punya 3 hati. Jatuh ke jurang = −1 hati dan kembali ke titik aman. Pos pemeriksaan di tengah level. Bintang: selesai; pecahkan ≥ 80% peti; kumpulkan 3 Kristal Embun.

### Kontrol sentuh
- Kila berlari otomatis ke depan; joystick kiri atau seret untuk bergerak ke samping.
- Tombol kanan: **Lompat** (tahan untuk lompat lebih tinggi), **Putar**, **Luncur**.
- Alternatif isyarat: usap atas = lompat, usap bawah = luncur, ketuk dua kali = putar. Pilih satu mode di pengaturan; mode tombol adalah bawaan.
- Putar saat di udara memperpanjang lompatan. Toleransi lompat setelah tepi: 0,12 detik. Tombol ≥ 48 px.

### Level
| # | Nama / tema | Kesulitan | Tujuan | Mekanik baru |
|---|---|---|---|---|
| 1 | Gerbang Lumut | Mudah | Capai gerbang | Lompat dan putar |
| 2 | Kebun Salak | Mudah | Pecahkan 20 peti buah | Peti pantul |
| 3 | Jembatan Akar | Mudah | Seberangi jurang | Platform bergerak |
| 4 | Lorong Batu Bulat | Mudah | Kabur dari batu besar | Pengejaran batu |
| 5 | Halaman Penjaga | Bos, sedang | Kalahkan Golek Batu Mbah Gembol | Bos 1 |
| 6 | Sungai Bawah Candi | Sedang | Berpindah lewat 6 rakit | Arus air |
| 7 | Air Terjun Tersembunyi | Sedang | Temukan 3 Kristal Embun | Jalur tersembunyi |
| 8 | Puncak Pohon Beringin | Sedang | Capai sarang Pipo | Tali liana |
| 9 | Ruang Relief | Sedang | Tekan 4 tombol lantai | Pintu berwaktu |
| 10 | Kolam Buaya | Bos, sedang | Kalahkan Panglima Buaya Togar | Bos 2 |
| 11 | Candi Terbakar Lentera | Sedang | Capai menara | Api berkala |
| 12 | Gua Jamur Cahaya | Sulit | Lewati gua | Jamur pemantul |
| 13 | Tangga Langit | Sulit | Naik 5 tingkat | Platform runtuh |
| 14 | Lembah Angin | Sulit | Capai kuil | Angin dan melayang |
| 15 | Sarang Elang | Bos, sulit | Kalahkan Elang Raja Wulung | Bos 3 |
| 16 | Hutan Kabut | Sulit | Capai menara lonceng | Kabut dan platform tak terlihat |
| 17 | Terowongan Batu Ganda | Sangat sulit | Kabur dari dua batu | Dua pengejaran berturut-turut |
| 18 | Candi Cermin | Sangat sulit | Balik 3 cermin | Portal cermin |
| 19 | Jembatan Runtuh | Sangat sulit | Capai istana dalam 150 detik | Lantai runtuh berurutan |
| 20 | Inti Candi Rimba | Bos akhir | Kalahkan Raja Bayangan Karang | Bos akhir tiga fase |

### Musuh
| Musuh | Cara mengalahkan | Perilaku |
|---|---|---|
| Kumbang Lumut | 1 putaran atau injak | Berjalan bolak-balik |
| Monyet Pelempar Kelapa | 1 putaran | Melempar kelapa setiap 2 detik |
| Ular Daun | Injak atau putar | Muncul dari semak |
| Kelelawar Lentera | Putar | Terbang naik-turun |
| Landak Duri | Tunggu duri turun lalu putar | Tidak bisa diinjak saat berduri |
| Patung Penjaga Kecil | 2 putaran | Mengejar Kila jika terlihat |

### Bos
| Bos | Level | Cara menang | Pola |
|---|---|---|---|
| Mbah Gembol | 5 | Injak 3 kali | Menghantam tanah; terhuyung setelah serudukan menabrak pilar |
| Panglima Buaya Togar | 10 | Putar kelapa kembali 4 kali | Menyapu ekor dan melempar kelapa; air naik |
| Elang Raja Wulung | 15 | 5 serangan saat mendarat | Menukik ke petak bertanda; hembusan bulu |
| Raja Bayangan Karang | 20 | 3 fase × 3 serangan | Fase 1 tebasan; fase 2 memanggil kelelawar; fase 3 menggulingkan batu besar |

### Kemampuan dan peningkatan
Enam kemampuan, masing-masing 3 tingkat. Harga tingkat 1/2/3 = 300 / 600 / 900. Total **10.800 Biji Embun**.
| Kemampuan | Efek |
|---|---|
| Hati Rimba | +1 hati pada tingkat 2; tingkat 1 dan 3 memberi kebal +0,5 detik setelah terkena |
| Kaki Jangkrik | Tinggi lompat +8% per tingkat |
| Putaran Topan | Radius putaran +15% per tingkat |
| Luncur Licin | Durasi luncur +15% per tingkat |
| Kantung Buah | +10% Biji Embun dari peti per tingkat |
| Sayap Pipo | Melayang 0,3 detik per tingkat di udara |

### Progresi dan ekonomi
- Mata uang: **Biji Embun**. Peti buah berisi 5 biji; 25 buah tambahan memberi +1 hati (maks. hati maksimal). Tiap level berisi 20–35 peti.
- Kemenangan pertama level n: **150 + 20 × n**. Ulangi: 50% biji dari peti, tanpa bonus kemenangan. Bos pertama +400. Kristal Embun pertama kali +50.
- Kalah: simpan 50% biji yang dikumpulkan + 1 kartu sinopsis.
- Perkiraan sekali tamat: kemenangan 7.200 + bos 1.600 + peti sekitar 2.500 = **11.300**. Kristal memberi tambahan hingga 3.000.
- Tidak ada energi pembatas.

### Power-up otomatis
Langsung aktif saat pecah dari peti atau disentuh; hanya ikon kecil, tanpa pop-up.
- Topeng Daun: menahan 1 serangan; dua topeng berturut-turut memberi kebal 5 detik.
- Salak Emas: kecepatan +30% dan kebal 5 detik.
- Jambu Merah: +1 hati.
- Magnet Kacang: menarik buah dan biji selama 8 detik.
- Bulu Pipo: lompat ganda selama 10 detik.
- Lonceng Waktu: memperlambat pengejaran dan musuh 50% selama 6 detik.

### Misi harian
Reset 00.00 WIB; 3 misi acak. Bonus ketiganya: 200 Biji + 1 kartu sinopsis.
| Misi | Hadiah |
|---|---|
| Pecahkan 50 peti | 120 |
| Kalahkan 30 musuh | 150 |
| Kabur dari 2 pengejaran batu | 180 |
| Ambil 3 Kristal Embun | 150 |
| Luncur 20 kali | 100 |
| Selesaikan 2 level | 180 |

### Hadiah buku
Sampul asli ditambahkan kemudian.
| Level | Buku | Penulis |
|---|---|---|
| 2 | Charlotte's Web | E.B. White |
| 4 | The Little Prince | Antoine de Saint-Exupéry |
| 5 | The Hobbit | J.R.R. Tolkien |
| 8 | Matilda | Roald Dahl |
| 10 | The Da Vinci Code | Dan Brown |
| 13 | Laskar Pelangi | Andrea Hirata |
| 15 | Harry Potter and the Philosopher's Stone | J.K. Rowling |
| 18 | The Alchemist | Paulo Coelho |
| 20 | The Lord of the Rings | J.R.R. Tolkien |

Kemenangan pertama memberi buku sesuai tabel. **Kalah tetap memberi 1 kartu sinopsis**; menang di level lain juga 1 kartu. 3 kartu sama = 1 buku lengkap. Duplikat = 100 Biji.

### Layar UI
Menu utama, peta candi, HUD (hati, biji, kristal), jeda, hasil menang/kalah, toko kemampuan, koleksi buku, misi harian, pengaturan kontrol.

### Simpanan
**`semuaide_kancil_rimba_v1`**: level, bintang, kristal, biji, kemampuan, buku, kartu sinopsis, misi, pengaturan.

### MVP dan lanjutan
- MVP: level 1–5, 3 musuh, peti buah, pengejaran batu, bos 1; potongan level modular untuk melengkapi 20 level sebelum rilis penuh.
- Lanjutan: level 6–20, adu waktu, tantangan harian, kostum Kila.

### Catatan teknis
- Three.js + Vite + TypeScript. Portret layar penuh 100dvh; kamera mengikuti dari belakang dengan sudut tinggi agar tiga jalur terlihat jelas di layar sempit. HUD safe-area. robots.txt dan noindex, nofollow.
- Kontroler karakter kinematik dengan gravitasi tetap 60 Hz; level dibuat dari modul 10 m dalam JSON. Kamera beralih halus pada bagian menyamping.
- Aset low-poly: Kila, Pipo, 6 musuh, 4 bos, peti buah, peti pantul, batu besar, gerbang candi, pilar, relief, jembatan akar, liana, pohon beringin, rakit, jamur, kristal, portal, buku. Instancing untuk peti dan vegetasi; maks. 100 draw call, 150 ribu segitiga.
