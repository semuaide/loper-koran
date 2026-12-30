# Pemburu Pola

**Status:** konsep, belum ada kode game. **Jumlah level:** 65. **Kunci simpanan:** `semuaide_pemburu_pola_v1`. **Usulan repo:** `semuaide/pemburu-pola`.

## Identitas dan urutan prioritas
Baca juga [aturan wajib](../../ATURAN-WAJIB.md), [panduan visual](../../PANDUAN-VISUAL.md), [panduan teknis](../../TEKNIS.md), dan [tugas build](TUGAS-BUILD.md).

Bagian A dan B di bawah **mengalahkan** dokumen konsep asli pada bagian C jika berbeda. Hal yang disebut "usulan" adalah tambahan untuk melengkapi paket dan dapat diubah oleh pemilik.

![Pemburu Pola — gambar.jpg](gambar.jpg)

![Pemburu Pola — gambar-bos.jpg](gambar-bos.jpg)

## A. Deskripsi gambar referensi
Dua gambar ini adalah **satu game yang sama**.

**gambar.jpg — Pelabuhan Kripto, Level 13: Leverage**
- Pelabuhan malam dengan gedung berjendela ungu, derek, dan air gelap bersudut yang memantulkan cahaya neon.
- Pemain berambut cokelat keriting, kacamata bulat, headset biru muda, dan hoodie ungu, berdiri di perahu bersama **Kapten Blok**, kapten tua berjanggut putih dengan topi dan seragam biru tua.
- Di depan perahu ada **METER LEVERAGE** berbentuk setengah lingkaran 1X–4X, menunjukkan **3.2X**. Kapal menimbulkan percikan air.
- Jembatan balok bercahaya ungu dan biru yang dihubungkan rantai hitam, bertuliskan **BLOCKCHAIN BRIDGE / Aman • Terdesentralisasi • Transparan**.
- Di dermaga kanan, penipu bertopeng berkepala abu-abu dengan jas hitam mengangkat papan **FAKE LINK** dan tanda tanya ungu.
- Atas: judul **Pelabuhan Kripto**, **Level 13: Leverage**, **Pasar Buka 24 Jam**, empat koin **KOIN-B** (ungu), **ETHERA** (biru), **STABIL** (hijau), **KUCING** (merah muda), serta grafik volatilitas **+2.48% (24 Jam)**.
- Bawah: **BELI** hijau, **JUAL** merah, **TUNGGU** abu-abu kebiruan, dan keterangan **Simulasi, bukan saran investasi**.

**gambar-bos.jpg — Bos Akhir: Badai Berita**
- Atap kota malam saat hujan, dengan latar laboratorium berkubah hijau dan ungu serta neon **LAB** dan **NEON LABS**.
- Bos awan raksasa dari potongan koran, bermuka marah, melepaskan petir.
- Pemain berambut hitam, kacamata bulat, syal merah, baju biru, membawa **penggaris kuning** besar. **Pak Lilin** di kiri berjanggut abu-abu, mengenakan topi lilin hijau menyala dan jubah cokelat.
- Grafik candlestick hijau dan merah di dinding belakang; garis tren emas menjadi pijakan di lantai.
- HUD: **Bos Akhir - Badai Berita**, **Fase 3/3**, **HP Bos**, **Meter Disiplin** hijau, tombol jeda.
- Bawah: BELI, JUAL, TUNGGU, **SL 48.50** merah dan **TP 62.80** hijau.

## B. Penyesuaian mengikuti gambar
- Satukan kedua gambar dalam satu repo game dengan satu kunci simpanan semuaide_pemburu_pola_v1.
- **Tombol aksi:** dokumen lama menetapkan TUNGGU berwarna ungu. Kedua gambar terbaru memakai **TUNGGU abu-abu kebiruan**. Tanyakan kepada pemilik. Jika belum ada jawaban, gunakan **abu-abu kebiruan** sesuai gambar terbaru. **BELI selalu hijau** dan **JUAL selalu merah** di ketiga kota. Gunakan satu bentuk ikon yang konsisten, sebaiknya ikon pada gambar kripto; untuk TUNGGU, ikon jam pada gambar bos juga boleh dipakai. Simpan warna dalam variabel CSS.
- Tampilan pemain berbeda di kedua gambar. Tanyakan tampilan utama. Bawaan usulan: rambut hitam, kacamata bulat, syal merah, dan baju biru untuk kampanye utama; tampilan keriting dengan hoodie ungu dan headset menjadi **kostum Pelabuhan Kripto** yang terbuka saat masuk kota tersebut. Kapten Blok dan Pak Lilin tetap seperti gambar.
- Terjemahkan teks dekorasi: **BLOCKCHAIN BRIDGE → JEMBATAN BLOCKCHAIN**, **FAKE LINK → TAUTAN PALSU**, **NEON LABS → LAB NEON**. Papan penipu hanya berupa objek permainan dan tidak membuka tautan apa pun.
- Tulis angka desimal dengan koma di antarmuka, misalnya **3,2X**, **+2,48%**, **48,50**, **62,80**.
- Tampilkan **Simulasi, bukan saran investasi** di semua layar permainan Pemburu Pola, termasuk pertarungan bos (gambar bos belum menampilkannya), serta di layar judul.
- Level 13 Pelabuhan Kripto (**Funding & Leverage**) dibuat sesuai gambar kripto. Bos akhir kampanye utama level 20 dibuat sesuai gambar bos.
- Leverage hanya simulasi. Usulan rumus: perubahan nilai posisi = persentase perubahan harga × leverage; likuidasi terjadi jika kerugian mencapai 100% margin. Jelaskan dalam bahasa Indonesia. Jangan meminta seed phrase, kata sandi, atau data dompet sungguhan.
- Pertahankan aturan bahwa ekspansi terbuka setelah tamat kampanye utama. Untuk preview, sediakan menu debug lokal agar pemilik dapat melihat Pelabuhan Kripto dan bos; sembunyikan menu debug dari rilis.
- Semua koin, harga, dan grafik adalah fiktif.

### Audio
Musik lo-fi ceria per distrik; musik bos lebih cepat dengan petikan dan drum. Efek: ketukan kayu saat candle muncul, lonceng pola benar, ombak dan mesin perahu di Pelabuhan Kripto, hujan dan guntur saat Badai Berita. Hindari suara mesin judi.

## C. Dokumen konsep lengkap
### Ringkasan
Game edukasi-aksi tentang membaca chart. Pemain adalah "Pemburu Pola" yang menjelajahi kota grafik 3D low-poly: candlestick berdiri seperti gedung, garis tren jadi jembatan, dan support/resistance jadi lantai/atap. Tujuannya mengenali pola, mengambil keputusan (Beli / Jual / Tunggu), dan mengatur risiko. Semua data harga adalah **simulasi/fiktif** — bukan saran investasi.

- Genre: puzzle-keputusan + simulasi trading kertas (tanpa uang asli)
- Gaya: stylized low-poly 3D, figur mainan kepala kotak dengan mata titik, full screen, mobile-first
- Sesi: 2–4 menit per level
- Mata uang game: Poin Analis (PA); tidak bisa dibeli

### Core loop
1. Chart muncul candle demi candle sebagai gedung 3D yang tumbuh.
2. Pemain menandai sesuatu (garis tren, support/resistance, nama pola) atau memilih aksi Beli / Jual / Tunggu.
3. Pasang Stop Loss dan Take Profit dengan menggeser bendera 3D.
4. Chart "diputar maju" → hasil dinilai: ketepatan pola, rasio risk:reward, disiplin.
5. Dapat PA, bintang (1–3), dan kartu buku.

### Mode
- **Kampanye** (20+ level, di bawah)
- **Latihan Pola**: kuis cepat 10 pola acak
- **Tantangan Harian**: satu chart sama untuk semua pemain, skor lokal
- **Ensiklopedia Pola**: kartu pola yang terbuka setelah dikuasai

### Mekanik kunci
- **Alat gambar**: garis tren, horizontal, channel, Fibonacci retracement (dibuka bertahap)
- **Indikator**: MA 20/50, RSI, MACD, Volume (dibuka bertahap)
- **Meter Disiplin**: turun kalau masuk tanpa stop loss, overtrade, atau "balas dendam" setelah rugi
- **Mode Lambat**: tahan tombol untuk memperlambat candle muncul
- **Power-up otomatis (tanpa pop-up)**: Kaca Pembesar (zoom candle penting), Lampu Volume (sorot lonjakan volume), Jam Pasir (+5 detik)

### 20 Level Kampanye
| # | Nama level | Materi | Tujuan |
|---|---|---|---|
| 1 | Kenalan Candle | Bagian candle (open, close, high, low) | Tandai 5 candle naik/turun |
| 2 | Arah Pasar | Uptrend, downtrend, sideways | Tebak tren 6 chart |
| 3 | Lantai & Atap | Support & resistance | Gambar 2 level S/R yang benar |
| 4 | Jembatan Tren | Garis tren | Tarik garis tren yang disentuh ≥3 kali |
| 5 | Doji & Kawan | Doji, hammer, shooting star | Kenali 8 candle tunggal |
| 6 | Si Penelan | Bullish/bearish engulfing | Masuk posisi setelah engulfing |
| 7 | Stop Loss Pertama | Manajemen risiko dasar | Selesaikan 3 trade, semua pakai SL |
| 8 | Risk:Reward | Rasio minimal 1:2 | Atur 3 trade dengan RR ≥ 2 |
| 9 | Garis Rata-rata | MA 20 & MA 50, golden/death cross | Tandai 2 cross |
| 10 | **Bos: Pasar Gelisah** | Gabungan level 1–9 | Lewati chart volatil tanpa Disiplin jatuh |
| 11 | Pundak Dua | Head & shoulders + inverse | Tentukan neckline & target |
| 12 | Puncak Kembar | Double top / double bottom | Masuk saat neckline tembus |
| 13 | Segitiga | Ascending, descending, symmetrical | Tebak arah breakout |
| 14 | Bendera Berkibar | Flag & pennant | Ukur target dari tiang bendera |
| 15 | Cangkir Kopi | Cup & handle | Masuk di breakout handle |
| 16 | Tenaga Pasar | RSI overbought/oversold, divergence | Temukan 2 divergence |
| 17 | Gelombang MACD | Crossover & histogram | Konfirmasi 3 sinyal dengan MACD |
| 18 | Tangga Fibonacci | Retracement 38,2 / 50 / 61,8 | Pasang entry di area Fibo |
| 19 | Jebakan Palsu | Fakeout / false breakout + volume | Hindari 3 jebakan |
| 20 | **Bos Akhir: Badai Berita** | Semua materi, chart cepat | Profit + Disiplin ≥ 80% |
| 21–25 | Bonus Multi-Timeframe | Tren besar vs kecil | Selaraskan 2 timeframe |

Setiap level punya 3 bintang: (1) lulus, (2) RR rata-rata ≥ 2, (3) Disiplin 100%.

### Karakter (orisinal)
- **Pak Lilin** — mentor tua berbentuk mainan kotak dengan topi candle hijau
- **Tari Tren** — rekan yang membawa penggaris raksasa untuk garis tren
- **Si Gegabah** — rival yang selalu masuk tanpa stop loss (contoh buruk yang lucu)
- **Badai Berita** — bos akhir berupa awan koran yang menggoyang chart

### Hadiah buku
Setiap level memberi 1 kartu buku bersampul asli; kalah tetap dapat 1 kartu sinopsis. Kandidat buku populer:
Technical Analysis of the Financial Markets (John J. Murphy), Japanese Candlestick Charting Techniques (Steve Nison), Encyclopedia of Chart Patterns (Thomas Bulkowski), Trading in the Zone (Mark Douglas), The Disciplined Trader (Mark Douglas), How to Make Money in Stocks (William O'Neil), Reminiscences of a Stock Operator (Edwin Lefèvre), Market Wizards (Jack Schwager), A Random Walk Down Wall Street (Burton Malkiel), The Intelligent Investor (Benjamin Graham), Trade Like a Stock Market Wizard (Mark Minervini), Come Into My Trading Room (Alexander Elder).

### Catatan teknis (Three.js)
- Candle = `InstancedMesh` box; badan & sumbu dua instance, warna hijau/merah flat
- Data harga dibangkitkan prosedural dari "resep pola" (seed per level) supaya pola selalu valid
- Kamera orbit terbatas, pinch-zoom di HP; garis digambar dengan raycast ke bidang chart
- Simpan progres di localStorage `semuaide_pemburu_pola_v1`
- Wajib: robots.txt Disallow semua + meta noindex, nofollow; tanpa menyebut situs yang dilarang pada ATURAN-WAJIB.md; repo hanya di semuaide

### Disclaimer di game
"Semua chart adalah simulasi untuk belajar. Bukan saran investasi."

---

## PENDALAMAN KONSEP

### 1. Dunia & cerita
Kota **Grafika** dulu teratur: gedung-gedung candle tumbuh mengikuti pola yang bisa dibaca. Lalu datang **Badai Berita**, awan koran raksasa yang menyebarkan "noise" sehingga harga bergerak liar dan warga kota (para trader mainan) panik. Pak Lilin melatih pemain menjadi Pemburu Pola untuk memulihkan 4 distrik:

| Distrik | Level | Tema visual | Materi |
|---|---|---|---|
| Kampung Candle | 1–5 | Rumah kayu kecil, matahari pagi | Candle, tren, S/R, candle tunggal |
| Pasar Risiko | 6–10 | Pasar malam, lampion | Engulfing, SL, RR, MA, bos 1 |
| Menara Pola | 11–15 | Gedung kaca, senja ungu | Pola chart klasik |
| Lab Indikator | 16–20 | Laboratorium neon, hujan | RSI, MACD, Fibo, fakeout, bos akhir |
| Observatorium (bonus) | 21–25 | Kubah bintang | Multi-timeframe |

Setiap distrik dipulihkan → warna kota kembali cerah dan muncul NPC baru yang memberi misi sampingan.

### 2. Struktur satu level (detail)
1. **Briefing (15 dtk)**: Pak Lilin menjelaskan 1 konsep dengan animasi 3D singkat (contoh: neckline menyala).
2. **Fase Amati**: candle muncul bertahap (1 candle / 0,6 dtk, bisa dipercepat 2x/4x atau ditahan dengan Mode Lambat).
3. **Fase Tandai**: pemain menggambar / memilih pola. Benar = gedung terkait berkilau emas.
4. **Fase Keputusan**: Beli / Jual / Tunggu + geser bendera SL & TP. Ukuran posisi otomatis (risiko 1% saldo latihan) supaya fokus ke disiplin.
5. **Fase Putar Maju**: chart berlanjut 20–40 candle; kamera mengikuti harga seperti roller coaster.
6. **Rapor**: skor, bintang, penjelasan "kenapa" dengan replay 5 detik di titik kunci.

"Tunggu" sering jadi jawaban benar; game menghargai kesabaran (bonus +50 PA kalau tidak ada setup valid dan pemain memilih Tunggu).

### 3. Rumus penilaian
- **Skor Pola** (0–40): ketepatan menandai. Garis dinilai dari jarak ke titik ideal (toleransi 1,5% tinggi chart).
- **Skor Keputusan** (0–30): arah benar + entry di zona yang benar.
- **Skor Risiko** (0–20): RR ≥ 2 = penuh; RR 1–2 = setengah; tanpa SL = 0.
- **Skor Disiplin** (0–10): dari Meter Disiplin.
- Total ≥ 60 = lulus (1★), ≥ 80 = 2★, ≥ 95 dan Disiplin 100% = 3★.
- Hasil trade (untung/rugi) TIDAK menentukan lulus sendirian: trade bagus yang kena SL tetap bisa 3★. Ini pesan inti game: proses > hasil.

### 4. Meter Disiplin
| Perilaku | Efek |
|---|---|
| Masuk tanpa SL | −25 |
| Memindahkan SL menjauh saat rugi | −20 |
| Masuk lagi < 3 candle setelah kena SL ("balas dendam") | −15 |
| Lebih dari 3 trade dalam 1 chart | −10 per trade ekstra |
| Memilih Tunggu saat tidak ada setup | +10 |
| Ambil profit sesuai rencana TP | +5 |
Meter < 30% → layar sedikit bergoyang & musik jadi tegang (bukan pop-up).

### 5. Progresi & ekonomi
- **Poin Analis (PA)** dari level, harian, dan latihan. Dipakai untuk:
  - Kosmetik: topi, warna penggaris, skin candle (neon, kayu, permen, batu)
  - Dekor **Ruang Analis** (markas pemain, 3D, bisa ditata): meja, monitor, rak buku berisi kartu buku yang sudah didapat
- **Pangkat**: Murid Candle → Pembaca Tren → Pemburu Pola → Analis Senior → Master Grafika (berdasarkan total bintang: 0/15/35/55/75)
- **Alat terbuka bertahap**: garis tren (lv4), channel (lv13), MA (lv9), RSI (lv16), MACD (lv17), Fibo (lv18), multi-timeframe (lv21)
- Tidak ada pembelian uang asli, tidak ada iklan.

### 6. Ensiklopedia Pola (koleksi)
32 kartu pola: 12 candle (doji, hammer, inverted hammer, shooting star, hanging man, marubozu, engulfing ×2, harami ×2, morning star, evening star), 14 chart (H&S, inverse H&S, double top/bottom, triple top/bottom, 3 segitiga, flag, pennant, cup & handle, rising/falling wedge), 6 indikator (golden cross, death cross, RSI divergence ×2, MACD cross, Fibo bounce).
Tiap kartu: model 3D berputar, penjelasan singkat bahasa Indonesia, "tingkat keandalan" (bintang), dan tombol **Latih Pola Ini**. Kartu naik level (Perunggu → Perak → Emas) setelah dikenali benar 3/10/25 kali.

### 7. Mode tambahan (detail)
- **Latihan Pola**: 10 soal cepat, 8 detik per soal, pilihan ganda 3D. Combo ×2 setelah 5 benar beruntun.
- **Tantangan Harian**: 1 chart seed tanggal; skor pribadi & riwayat 30 hari (lokal).
- **Jurnal Trading**: setiap trade tercatat otomatis dengan alasan yang dipilih pemain ("pola", "indikator", "insting"). Grafik mingguan menunjukkan alasan mana yang paling sering benar. Mengajarkan kebiasaan jurnal.
- **Mode Tanpa Bantuan** (setelah tamat): indikator & label disembunyikan, skor ×1,5.

### 8. Bos (detail)
- **Bos 1 – Pasar Gelisah (lv10)**: chart sideways penuh wick panjang; 3 fakeout kecil. Menang kalau memilih Tunggu di 2 jebakan dan masuk di 1 breakout valid.
- **Bos 2 (mini) – Si Gegabah (lv15)**: balapan skor dengan rival di chart sama. Si Gegabah selalu masuk duluan tanpa SL; pemain menang dengan sabar.
- **Bos Akhir – Badai Berita (lv20)**: 3 fase. (1) Gap besar karena "berita"; (2) volatilitas tinggi, candle muncul 2x lebih cepat; (3) pola besar terbentuk (inverse H&S) di tengah noise. Awan koran menutupi sebagian layar; Lampu Volume otomatis membantu.

### 9. Kontrol mobile
- Tap candle = info OHLC; drag dua titik = garis; pinch = zoom; dua jari geser = putar kamera (terbatas 30°)
- Tombol besar di bawah (jempol), bendera SL/TP di sisi kanan
- Haptic ringan saat garis "nempel" ke titik penting (magnet snap 8 px)

### 10. Audio & feel
- Musik lo-fi ceria per distrik; tempo naik saat Fase Putar Maju
- SFX: "tok" kayu saat candle muncul, lonceng saat pola benar, lonceng pasar saat TP kena
- Tidak ada efek kasino/judi (tanpa koin berjatuhan, tanpa slot), supaya tidak terasa seperti berjudi.

### 11. Hadiah buku (mapping)
| Distrik | Buku |
|---|---|
| Kampung Candle | Japanese Candlestick Charting Techniques; Technical Analysis of the Financial Markets; A Random Walk Down Wall Street |
| Pasar Risiko | Trading in the Zone; The Disciplined Trader; Come Into My Trading Room |
| Menara Pola | Encyclopedia of Chart Patterns; How to Make Money in Stocks; Trade Like a Stock Market Wizard |
| Lab Indikator | Market Wizards; Reminiscences of a Stock Operator; The Intelligent Investor |
Menang = kartu buku bersampul asli; kalah = 1 kartu sinopsis.

### 12. Rencana build (Three.js)
1. Prototipe chart 3D InstancedMesh + generator pola prosedural (seed)
2. Alat gambar + magnet snap + penilai jarak
3. Alur level 5 fase + rapor + replay
4. Meter Disiplin, PA, bintang, localStorage `semuaide_pemburu_pola_v1`
5. 20+ level data JSON (resep pola, panjang chart, alat yang tersedia)
6. Ensiklopedia, mode Latihan & Harian, Jurnal
7. Ruang Analis + kosmetik
8. Polish mobile, audio, uji di HP; robots.txt + noindex, nofollow; preview HP ke user sebelum publish ke semuaide

---

## EKSPANSI: DUA PASAR — SAHAM & KRIPTO

Setelah tamat Kampanye Grafika, terbuka peta dunia dengan dua kota baru. Semua aset **fiktif** (nama & data karangan), simulasi belajar, bukan saran investasi.

### Kota Bursa (Saham) — 20 level
Tema: gedung bursa klasik low-poly, papan kode saham, bel pembukaan. NPC: **Bu Dividen** (mentor investor sabar) & **Om Gorengan** (rival yang suka saham "digoreng").
Saham fiktif: KOPI (kafe), BATA (properti), LAUT (perikanan), SINYAL (telko), TANI (agribisnis), dll.

| # | Level | Materi | Tujuan |
|---|---|---|---|
| 1 | Bel Pembukaan | Apa itu saham, kode saham, jam bursa | Kenali 5 kode & sektor |
| 2 | Satu Lot | Lot (100 lembar), fraksi harga | Hitung biaya beli 3 order |
| 3 | Antrean Order | Bid/offer, order book | Pasang order di harga yang tepat |
| 4 | Batas Harian | Auto reject atas/bawah (ARA/ARB) | Tebak batas 4 saham |
| 5 | Gap Pagi | Gap up / gap down | Putuskan masuk/tunggu |
| 6 | Laporan Keuangan | Pendapatan, laba bersih | Pilih 2 perusahaan sehat dari 4 |
| 7 | Murah atau Mahal | PER, PBV | Bandingkan 3 saham sektor sama |
| 8 | Hujan Dividen | Dividen, cum date, ex date | Hindari jebakan beli di cum lalu turun |
| 9 | Pecah Saham | Stock split & right issue | Jelaskan efek ke harga |
| 10 | **Bos: Om Gorengan** | Saham gorengan, volume tak wajar | Jangan ikut-ikutan; lewati 3 "pump" |
| 11 | Rotasi Sektor | Sektor defensif vs siklikal | Susun portofolio 3 sektor |
| 12 | Indeks Kota | Indeks komposit & saham unggulan | Bandingkan saham vs indeks |
| 13 | Berita Emiten | Aksi korporasi & reaksi harga | Baca 3 berita, tebak reaksi |
| 14 | Swing Mingguan | Timeframe harian vs mingguan | Swing trade 1 setup |
| 15 | Rata-rata Beli | Averaging up vs averaging down | Pilih strategi yang benar |
| 16 | Diversifikasi | Jangan semua telur di 1 keranjang | Portofolio 5 saham, maks 30% per saham |
| 17 | Musim Laporan | Earnings & volatilitas | Atur SL lebar/ukuran kecil |
| 18 | Investor vs Trader | Jangka panjang vs pendek | Pilih gaya sesuai tujuan NPC |
| 19 | Pasar Turun | Bear market, tetap tenang | Lewati 10% turun tanpa panik jual |
| 20 | **Bos Akhir: Crash Bursa** | Semua materi | Lindungi portofolio, Disiplin ≥ 80% |

Mekanik khusus: **Order Book 3D** (tumpukan balok bid hijau / offer merah), **Rapor Emiten** (kartu ringkas laporan keuangan), **Simulasi Dividen** (koin dividen masuk ke Ruang Analis).

### Pelabuhan Kripto — 20 level
Tema: pelabuhan futuristik neon 24 jam (pasar tidak pernah tutup — langit berganti siang/malam). NPC: **Kapten Blok** (mentor, ahli keamanan) & **Si FOMO** (rival yang beli setiap ada hype) & **Penipu Bertopeng** (bos penipuan).
Koin fiktif: KOIN-B (pemimpin pasar), ETHERA (platform), STABIL (stablecoin), KUCING (meme coin), dll.

| # | Level | Materi | Tujuan |
|---|---|---|---|
| 1 | Pasar 24 Jam | Kripto vs saham, buka terus | Kenali 4 perbedaan |
| 2 | Rantai Balok | Blockchain dasar (balok berantai 3D) | Susun 5 blok berurutan |
| 3 | Dompet & Kunci | Wallet, seed phrase, JANGAN dibagikan | Tolak 3 permintaan seed phrase |
| 4 | Bursa & Biaya | Exchange, fee, spread | Hitung biaya bersih trade |
| 5 | Koin Stabil | Stablecoin & fungsinya | Parkir dana saat pasar badai |
| 6 | Volatilitas | Kripto bergerak lebih liar | Atur SL lebih lebar, posisi lebih kecil |
| 7 | Market Cap | Kapitalisasi pasar vs harga koin | Urutkan 5 koin |
| 8 | Dominasi | Dominasi KOIN-B & musim altcoin | Baca grafik dominasi |
| 9 | Halving | Siklus suplai (fiktif) | Tebak dampak jangka panjang |
| 10 | **Bos: Si FOMO** | Hype & FOMO | Jangan beli di puncak; lewati 3 hype |
| 11 | Meme Coin | Risiko meme coin | Batasi alokasi ≤ 5% |
| 12 | Rug Pull | Tanda proyek bodong | Kenali 4 tanda bahaya |
| 13 | Funding & Leverage | Leverage, likuidasi | Lihat simulasi likuidasi, pilih leverage aman |
| 14 | Paus di Laut | Whale & order besar | Baca jejak volume besar |
| 15 | Sentimen | Indeks takut & serakah (fiktif) | Bertindak berlawanan dengan kepanikan |
| 16 | DCA Bulanan | Dollar cost averaging | Simulasi DCA 12 bulan |
| 17 | Akhir Pekan | Likuiditas tipis di akhir pekan | Hindari wick jebakan |
| 18 | Keamanan Akun | 2FA, phishing, link palsu | Tolak 5 link phishing |
| 19 | Pajak & Catatan | Pentingnya mencatat transaksi | Isi jurnal 10 trade |
| 20 | **Bos Akhir: Penipu Bertopeng** | Semua materi + penipuan | Selamatkan dompet & profit dengan Disiplin ≥ 80% |

Mekanik khusus: **Meter Leverage** (kapal makin goyang saat leverage naik; likuidasi = kapal tenggelam, tetap dapat kartu sinopsis), **Detektor Penipuan** (tandai pesan/link mencurigakan), **Siklus Siang-Malam** 24 jam.

### Perbandingan di game
Halaman **"Saham vs Kripto"** di Ensiklopedia: jam pasar, volatilitas, regulasi, risiko utama, cara melindungi diri. Kartu pola teknikal berlaku di ketiga kota, tapi skor risiko kripto lebih ketat.

### Tambahan koleksi
- +16 kartu: 8 konsep saham (PER, PBV, dividen, ARA/ARB, right issue, stock split, indeks, diversifikasi) & 8 konsep kripto (blockchain, wallet, stablecoin, halving, leverage, rug pull, DCA, phishing)
- Pangkat baru: **Investor Bursa** & **Kapten Pelabuhan**
- Ruang Analis: dekor papan bursa & model kapal kripto

### Hadiah buku tambahan
- Kota Bursa: One Up On Wall Street (Peter Lynch), Common Stocks and Uncommon Profits (Philip Fisher), The Little Book of Common Sense Investing (John Bogle), The Psychology of Money (Morgan Housel)
- Pelabuhan Kripto: The Bitcoin Standard (Saifedean Ammous), Digital Gold (Nathaniel Popper), The Internet of Money (Andreas Antonopoulos), Mastering Bitcoin (Andreas Antonopoulos)

### Total level
Grafika 20 + bonus 5 + Bursa 20 + Kripto 20 = **65 level**.

### Catatan teknis
- Satu engine chart dipakai ulang; tiap kota = data JSON + tema + aturan risiko berbeda
- Save key tetap `semuaide_pemburu_pola_v1` dengan field `kota`
- Disclaimer muncul di layar judul tiap kota

### Desain tombol aksi (revisi)
Tombol 3D gaya mainan arkade, tebal dengan sisi bawah gelap (terasa bisa ditekan), animasi "ditekan" + haptic:
- **BELI**: hijau zamrud, ikon kepala banteng low-poly + panah naik, kilau & bintang kecil
- **JUAL**: merah rubi, ikon kepala beruang low-poly + panah turun
- **TUNGGU**: ungu indigo, ikon jam pasir dengan cincin progres yang berputar saat menunggu
Acuan tombol terbaru: gambar-bos.jpg dan gambar.jpg dalam folder ini. Dipakai di semua kota (Grafika, Bursa, Kripto).

---

## PENDALAMAN TAHAP 3

### 13. Tutorial pertama (5 menit pertama)
1. Layar judul: kota Grafika gelap, Badai Berita lewat. Tombol besar **MULAI**.
2. Pak Lilin muncul: "Setiap gedung ini adalah satu candle." Pemain tap 1 candle → zoom, label Open/High/Low/Close muncul satu-satu.
3. Pemain menggeser jari dari candle ke candle → kota menyala hijau (naik) / merah (turun).
4. Keputusan pertama dipandu: tombol BELI berdenyut, bendera SL otomatis terpasang dan pemain hanya menggeser TP.
5. Putar Maju → TP kena, konfeti kertas chart, kartu buku pertama.
6. Tutorial kedua: trade yang kena SL tetapi tetap dapat 2★ → pesan inti "proses > hasil".
Tanpa teks panjang; maksimal 1 kalimat per layar.

### 14. Kurva kesulitan
| Rentang | Kecepatan candle | Noise | Bantuan | Waktu keputusan |
|---|---|---|---|---|
| Lv 1–5 | 0,8 dtk | rendah | label pola tampil | tanpa batas |
| Lv 6–10 | 0,6 dtk | sedang | petunjuk setelah 10 dtk | 30 dtk |
| Lv 11–15 | 0,5 dtk | sedang | petunjuk setelah 20 dtk | 25 dtk |
| Lv 16–20 | 0,4 dtk | tinggi | petunjuk berbayar PA | 20 dtk |
| Bonus/Bursa/Kripto | 0,35–0,5 dtk | tinggi | tanpa petunjuk otomatis | 20 dtk |
Gagal 3x di level sama → muncul tawaran **Mode Latihan level ini** (lebih lambat, tanpa penalti) — otomatis di layar rapor, bukan pop-up.

### 15. Generator pola prosedural
Setiap pola punya **resep**:
```
{ "pola": "double_bottom", "panjang": 60,
  "fase": [ {"tipe":"turun","candle":15,"kemiringan":-1.2},
            {"tipe":"dasar","harga":"L"},
            {"tipe":"naik","candle":8,"ke":"N"},
            {"tipe":"turun","candle":8,"ke":"L±1%"},
            {"tipe":"breakout","melewati":"N","volume":"x2"} ],
  "noise": 0.3, "seed": 1107 }
```
- Mesin membangun harga dari fase → menambah noise Perlin → memvalidasi ulang (pola harus tetap terdeteksi oleh detektor internal), kalau gagal seed +1.
- Hasil setelah keputusan ("masa depan") dibuat dari distribusi realistis: pola valid berhasil ±60–70%, supaya pemain belajar bahwa pola tidak selalu benar.

### 16. Format data level
```
{ "id": "grafika-11", "nama": "Pundak Dua", "kota": "grafika",
  "resep": ["head_shoulders"], "alat": ["tren","horizontal"],
  "indikator": [], "tujuan": {"tandai":"neckline","aksi":"jual"},
  "rr_min": 2, "buku": "encyclopedia-chart-patterns",
  "dialog": ["pak_lilin_11a","pak_lilin_11b"] }
```

### 17. Contoh dialog (orisinal, singkat)
- **Pak Lilin**: "Pasar tidak berutang apa-apa padamu. Pasang stop loss dulu, baru berharap."
- **Pak Lilin** (setelah kena SL tapi proses benar): "Rugi kecil yang terencana itu ongkos belajar, bukan kegagalan."
- **Tari Tren**: "Tiga sentuhan baru namanya tren. Dua sentuhan itu masih gosip."
- **Si Gegabah**: "Stop loss? Itu buat orang penakut!" (lalu tenggelam di candle merah, lucu)
- **Bu Dividen**: "Beli bisnisnya, bukan cuma grafiknya."
- **Om Gorengan**: "Volume naik sepuluh kali lipat! Ayo ikut!" (jebakan)
- **Kapten Blok**: "Siapa pun yang minta seed phrase-mu, itu bajak laut."
- **Si FOMO**: "Semua orang beli, aku juga harus!"

### 18. Misi harian & mingguan
Harian (3 acak): kenali 5 pola candle · selesaikan 2 trade dengan RR ≥ 2 · pilih Tunggu 1x dengan benar · isi jurnal 3 trade · selesaikan Tantangan Harian.
Mingguan: dapat 15★ · Meter Disiplin 100% di 5 level · kenali 10 pola chart berbeda · tolak 5 link phishing (Kripto).
Hadiah: PA, kosmetik, dan peluang kartu buku langka.

### 19. Pencapaian (contoh 15 dari 40)
Candle Pertama · Si Sabar (Tunggu benar 20x) · Tanpa Panik (lewati bear market tanpa jual) · Pemburu Neckline · Master Segitiga · Ahli Fibonacci · Penakluk Badai · Kebal Gorengan · Anti FOMO · Penjaga Seed Phrase · Penjurnal Rajin (100 entri) · RR Raja (rata-rata RR ≥ 3 di 10 trade) · Disiplin Besi (20 level Disiplin 100%) · Kolektor Pola (semua kartu Emas) · Master Grafika.

### 20. Kosmetik (semua dari PA, tanpa uang asli)
- Skin candle: Kayu, Permen, Neon, Batu Candi, Batik, Es, Emas (pangkat Master)
- Topi karakter: topi candle, helm bursa, topi kapten, blangkon, peci, bandana
- Penggaris: kayu, bambu, laser, pensil raksasa
- Tema chart: Siang, Senja, Malam, Hujan, Lebaran, Tahun Baru
- Efek TP kena: konfeti kertas, kembang api kecil, burung kertas

### 21. Aksesibilitas
- Mode buta warna: hijau/merah diganti biru/oranye + pola arsir (naik = garis, turun = titik)
- Ukuran teks 3 tingkat; semua instruksi bisa dibacakan (Web Speech API)
- Mode satu tangan: tombol aksi bisa dipindah ke kiri/kanan
- Mode Tenang: matikan getar layar & animasi cepat

### 22. Etika & keamanan konten
- Semua aset fiktif, tidak ada data pasar asli, tidak ada link ke broker/exchange, tidak ada rekomendasi aset nyata
- Tidak ada uang asli, loot box, atau mekanik judi; PA tidak bisa dibeli
- Disclaimer di layar judul & tiap kota; level Keamanan Akun mengajarkan anti-penipuan
- robots.txt Disallow semua + meta noindex, nofollow; tidak menyebut situs yang dilarang pada ATURAN-WAJIB.md

### 23. Kinerja & teknis lanjutan (mobile)
- Target 60 fps di HP menengah: maks 300 candle aktif, InstancedMesh, bayangan dipanggang (baked)
- Ukuran unduhan awal < 5 MB; model low-poly < 2k segitiga per objek; tekstur atlas 1024 px
- Kota lain dimuat bertahap (lazy load)
- Offline-ready (service worker) setelah pertama dibuka
- Simpan otomatis setiap selesai fase; ekspor/impor progres via kode teks

### 24. Rencana rilis bertahap
- **v1**: Kota Grafika 20 level + Ensiklopedia dasar + tombol baru
- **v1.1**: Latihan, Harian, Jurnal, Ruang Analis
- **v2**: Kota Bursa 20 level
- **v3**: Pelabuhan Kripto 20 level + halaman Saham vs Kripto
- **v3.1**: Bonus multi-timeframe, pencapaian lengkap, kosmetik musiman
Setiap rilis: preview screenshot HP ke user → tunggu persetujuan → publish di semuaide → tambah ke portal.
