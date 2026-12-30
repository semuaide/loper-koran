# Panduan Visual

Acuan visual yang disetujui pemilik adalah **13 gambar** di folder `games/`. Buka gambar game yang akan dibangun sebelum membuat model atau HUD.

## 1. Arah utama
- Tampilkan **seperti screenshot game mobile 3D sungguhan**: game 3D stylized low-poly, layar penuh, orientasi **potret**.
- Gunakan **kamera gameplay**: dari belakang karakter, dari atas, atau dari samping. Karakter berukuran sedang atau kecil di dalam adegan dan sedang melakukan aksi.
- Bentuk geometris jelas dan bersudut. Permukaan bersih dengan **flat shading**, siluet mudah dibaca, dan detail lingkungan cukup untuk membuat dunia terasa hidup.
- Warna **cerah, bersih, dan mudah dibedakan**. Adegan malam atau hujan boleh lebih gelap, tetapi karakter, jalur, musuh, dan benda yang dapat diambil tetap jelas melalui cahaya aksen.
- Gunakan bayangan lembut, pencahayaan terarah, dan kedalaman latar secukupnya. Jangan berlebihan dengan blur, efek lensa, atau kabut.
- Nuansa Indonesia dan Nusantara: candi, rumah beratap genteng, sawah, pohon palem, hutan tropis, kampung, dan jalanan Jakarta.

## 2. Karakter
- Karakter manusia bergaya **kotak/low-poly**, dengan wajah sederhana: mata titik atau mata kecil, bentuk kepala tegas. Beberapa tokoh aksi pada enam gambar pertama lebih ramping, tetapi tetap low-poly.
- Proporsi mengikuti gambar masing-masing game. Jangan menyeragamkan semua karakter menjadi boneka yang sama.
- **Semua karakter manusia memiliki rambut dan/atau aksesori**, seperti ikat kepala, topi, helm, kacamata, headset, atau syal. Tidak boleh ada karakter manusia botak.
- Pakaian rapi, masuk akal, dan sesuai peran: rompi penjelajah, mantel detektif, jaket, seragam kapten. Hindari kombinasi warna pakaian yang norak.
- Karakter utama maupun bos harus terlihat menarik. Bedakan pemain, kawan, dan musuh dengan siluet dan warna.
- Animasi mengikuti aksi: berlari, melompat, memukul, menembak, menarik ikan, memeriksa petunjuk. Hindari pose diam menghadap kamera selama bermain.

## 3. HUD dan tombol
- HUD berupa lapisan HTML/CSS di atas canvas; dunia 3D memenuhi seluruh layar di belakangnya.
- Sebagian besar panel HUD **gelap, transparan, dengan sudut membulat**, teks putih tebal, dan ikon berwarna.
- Variasi yang disetujui tetap boleh dipakai: panel krem pada Candi Hilang, panel gelap bertepi emas pada Detektif Pustaka, dan gelembung putih kecil pada Mancing Nusantara.
- Status game berada di **atas**: nyawa, skor, level, mata uang. Kontrol berada di **bawah** agar mudah dijangkau ibu jari.
- Tombol aksi **bulat**, semi-transparan, dengan ikon putih besar. Joystick umumnya di kiri bawah dan tombol aksi di kanan bawah.
- Jangan menutupi karakter atau objek penting. Hormati safe-area layar berponi.

| Elemen | Nilai awal |
|---|---|
| Panel HUD | `rgba(15, 20, 28, 0.62)`, radius 14–18 px, tepi tipis putih transparan |
| Panel krem Candi Hilang | `#F5EBD2`, teks `#3B2A1A` |
| Aksen detektif | emas `#C9A45C` di atas cokelat sangat gelap |
| Bahaya / nyawa | merah `#E53935` |
| Koleksi / hadiah | kuning emas `#FFC83D`; buku koleksi juga memakai ungu bercahaya pada Candi Hilang |
| BELI | hijau `#3F9B36` |
| JUAL | merah `#B9322D` |
| TUNGGU | abu-abu kebiruan `#64748B` sebagai bawaan |

Nilai warna adalah perkiraan untuk implementasi, bukan kode warna resmi. Font: gunakan font sans-serif tebal yang mudah dibaca, misalnya Fredoka atau Plus Jakarta Sans, dan simpan file font secara lokal.

### Tombol Pemburu Pola
- **BELI = hijau**, **JUAL = merah**, di semua kota.
- Untuk **TUNGGU**, rancangan tertulis sebelumnya memakai **ungu**, sedangkan dua gambar terbaru memakai **abu-abu kebiruan**. **Tanyakan kepada pemilik** warna yang dipilih. Jika belum dijawab, gunakan **abu-abu kebiruan sesuai gambar terbaru**. Apa pun pilihannya, gunakan warna yang sama di seluruh Pemburu Pola.
- Ketiga tombol berbentuk persegi panjang tebal dengan sudut membulat, sisi bawah lebih gelap, dan animasi tertekan.

## 4. Yang ditolak pemilik
- **Poster sinematik**: karakter besar di tengah gambar yang berpose ke kamera, dengan pencahayaan dramatis. Pemilik menilai hasil seperti itu terlalu terlihat seperti AI.
- **Wajah realistis atau terlalu detail**, yang dinilai pemilik "terlalu AI". Gunakan wajah sederhana.
- Karakter **terlalu imut seperti kartun anak-anak** atau chibi berlebihan.
- Karakter botak dan pakaian yang norak.
- Gambar yang menyalin HUD atau aksi dari game lain sehingga tidak sesuai mekaniknya, misalnya koki yang berpose berkelahi dengan tombol Jump dan Dodge.
- Teks acak, salah eja, atau bahasa selain Indonesia pada papan dan HUD.
- Pixel art dan tampilan ilustrasi lukisan bukan gaya untuk paket ini, meskipun beberapa dokumen lama masih menyebut pixel art.

## 5. Membaca gambar konsep
- Gambar adalah acuan **tampilan**. Angka HUD pada gambar hanyalah contoh keadaan permainan.
- Sebagian gambar memuat label bahasa Inggris, seperti JUMP, SPIN, PUNCH, dan FAKE LINK. Terjemahkan ke bahasa Indonesia.
- Jika gambar berbeda dari dokumen tentang tampilan, **ikuti gambar**. Jika berbeda tentang aturan permainan, ikuti bagian **Penyesuaian mengikuti gambar** di awal `KONSEP.md`, lalu dokumen aslinya.
- Jangan memakai gambar konsep sebagai latar belakang statis untuk menggantikan dunia 3D. Bangun adegan 3D yang sebenarnya. Gambar boleh dipakai sebagai thumbnail dengan persetujuan pemilik, tetapi lebih baik gunakan screenshot game asli.

## 6. Daftar kamera per game
| Folder | Kamera | Suasana |
|---|---|---|
| 01-kancil-rimba | Dari belakang | Candi hutan, dikejar batu |
| 02-benteng-mainan | Dari atas | Arena tank mainan |
| 03-gas-puncak | Dari belakang, rendah | Jalan pegunungan saat senja |
| 04-jagoan-malam-jakarta | Samping-belakang 2,5D | Jakarta malam dengan neon |
| 05-pasukan-rimba | Samping 2,5D | Hutan tropis dan bos robot |
| 06-loper-koran | Tinggi mengikuti sepeda | Kampung pagi |
| 07-detektif-pustaka | Sudut ruang pemeriksaan | Perpustakaan malam |
| 08-tower-defense-hutan | Tinggi miring | Hutan dan candi, bos golem |
| 09-pemburu-pola | Sudut adegan dan sisi grafik | Pelabuhan kripto neon dan atap kota hujan |
| 10-mancing-nusantara | Dari belakang | Danau pagi |
| 11-candi-hilang | Samping 2,5D | Desa tropis cerah |
| 12-sayap-nusantara | Dari belakang pesawat | Pulau terapung dan kapal udara |

## 7. Pemeriksaan visual
Ambil screenshot gameplay dari HP dan letakkan berdampingan dengan gambar referensi. Periksa sudut kamera, ukuran karakter, warna, rambut dan pakaian karakter, keterbacaan HUD, serta posisi tombol. Jika hasilnya terlihat seperti poster atau terlalu halus dan realistis, perbaiki sebelum melanjutkan.
