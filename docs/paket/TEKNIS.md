# Panduan Teknis

## 1. Stack yang disarankan
- **Utama: Three.js + TypeScript + Vite.** Satu halaman aplikasi (`index.html`), semua layar game berupa panel di halaman yang sama.
- HUD memakai HTML/CSS di atas satu canvas WebGL. Tidak perlu framework UI; React boleh dipakai hanya jika memang membantu.
- Hosting statis di **GitHub Pages**, satu repo per game di akun `semuaide`. Tidak perlu backend, login, atau database.
- Bundel Three.js melalui npm dan kunci versinya di `package-lock.json`. Dengan begitu game tidak bergantung pada CDN.
- Alternatif jika harus satu file HTML: muat Three.js versi tetap melalui import map dari CDN, misalnya `https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js`. Tetap gunakan versi yang dikunci.
- Fisika: gunakan pengontrol kinematik dan kolisi sederhana. Tambahkan pustaka fisika hanya jika diperlukan.
- Audio: Web Audio API. Aktifkan audio setelah sentuhan pertama pengguna. Gunakan suara buatan sendiri atau aset berlisensi bebas.
- Tes: Vitest untuk logika dan Playwright untuk pengujian browser mobile.

Perintah standar:
```bash
npm install
npm run dev
npm run build
npm run preview
npm test
```

Buat skrip `package.json` untuk `dev`, `build`, `preview`, dan `test`. `build` menjalankan pemeriksaan TypeScript lalu `vite build`.

## 2. Pengaturan Vite dan hosting
```ts
import { defineConfig } from "vite";

export default defineConfig({
  // Relatif, sehingga bisa dibuka di https://semuaide.github.io/<nama-repo>/
  base: "./",
  build: { outDir: "dist" },
});
```
- Salin `robots.txt` ke `public/robots.txt` agar ikut ke hasil build.
- Game berada di subfolder `https://semuaide.github.io/<repo>/`. Mesin pencari membaca `robots.txt` terutama dari akar domain `https://semuaide.github.io/robots.txt`. Karena itu, pastikan **portal** juga memiliki `robots.txt` yang sama. Tetap sertakan `robots.txt` di setiap repo game dan meta noindex di setiap halaman.
- Tambahkan `public/.nojekyll` bila diperlukan.
- Jangan memakai path absolut seperti `/assets/...` untuk aset game.
- Jika terjadi error WebGL atau WebGL context hilang, tampilkan pesan bahasa Indonesia dan tombol untuk memuat ulang.
- Repo konsep `semuaide/konsep-game` jangan diterbitkan.

## 3. Struktur folder setiap repo game
```text
<slug>/
├── index.html                 # berisi meta noindex, nofollow
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
├── README.md
├── docs/
│   ├── KONSEP.md              # salinan dari paket ini
│   ├── TUGAS-BUILD.md
│   ├── PROGRES.md             # catatan pekerjaan untuk melanjutkan
│   └── referensi/             # gambar konsep
├── public/
│   ├── robots.txt
│   └── assets/
│       ├── models/
│       ├── covers/            # sampul buku asli
│       └── audio/
├── src/
│   ├── main.ts
│   ├── core/
│   │   ├── loop.ts
│   │   ├── input.ts
│   │   ├── state.ts
│   │   ├── save.ts
│   │   ├── audio.ts
│   │   └── rewards.ts
│   ├── game/                  # logika khusus game
│   ├── render/                # adegan, model, kamera, efek
│   ├── ui/                    # menu, HUD, hasil, koleksi
│   └── data/
│       ├── levels.json
│       └── books.json
├── scripts/
│   └── check-release.mjs
└── tests/
```

Modul pertama yang dibuat sebaiknya dipakai ulang untuk game berikutnya: loop, input sentuh, penyimpanan, audio, hadiah buku, menu, dan pengaturan kualitas.

## 4. Layar dan input
- Gunakan viewport `width=device-width, initial-scale=1, viewport-fit=cover`. Canvas dan kontainer berukuran `100dvh`; sediakan cadangan `100vh`.
- Orientasi utama **potret** untuk semua game dalam paket.
- Gunakan `touch-action: none` pada area permainan dan cegah halaman ikut bergulir saat bermain.
- Gunakan Pointer Events dengan `setPointerCapture`. Simpan setiap jari berdasarkan `pointerId` agar gerak dan aksi bisa dilakukan bersamaan.
- Ukuran tombol minimal **48 × 48 piksel CSS**; tombol utama sebaiknya 56 px atau lebih.
- Tambahkan `padding` dengan `env(safe-area-inset-*)`.
- Sediakan kontrol keyboard sederhana untuk pengujian di desktop, tanpa mengurangi kualitas kontrol sentuh.
- Jeda otomatis saat `visibilitychange` atau halaman kehilangan fokus. Sediakan tombol jeda.
- Mode kidal menukar sisi kontrol.

## 5. Kunci localStorage
| Game | Kunci |
|---|---|
| Kancil Cilik dan Candi Rimba | `semuaide_kancil_rimba_v1` |
| Benteng Mainan: Tank Kecil | `semuaide_benteng_mainan_v1` |
| Gas Puncak: Rival Lereng Nusantara | `semuaide_gas_puncak_v1` |
| Jagoan Malam Jakarta | `semuaide_jagoan_malam_v1` |
| Pasukan Rimba: Tirta dan Arka | `semuaide_pasukan_rimba_v1` |
| Loper Kampung: BMX Koran Pagi | `semuaide_loper_koran_v1` |
| Detektif Pustaka | `semuaide_detective_v1` |
| Tower Defense Hutan | `semuaide_tower_defense_v1` |
| Pemburu Pola | `semuaide_pemburu_pola_v1` |
| Mancing Nusantara | `semuaide_mancing_nusantara_v1` |
| Candi Hilang | `semuaide_candi_hilang_v1` |
| Sayap Nusantara (nama lama: Galaksi Tembak) | `semuaide_shmup_v1` |

Semua game bernama sudah memiliki kunci simpanan dari dokumen lama; **pertahankan**. Jika nanti ada game baru tanpa kunci, gunakan `semuaide_<slug>_v1` dengan garis bawah, misalnya `semuaide_game_baru_v1`. Sebagai arsip, Kopi Tycoon yang tidak termasuk dalam paket ini memakai `semuaide_kafe_idle_v1`.

Semua halaman `https://semuaide.github.io/...` berbagi origin yang sama. **Jangan pernah memanggil `localStorage.clear()`**, karena akan menghapus data game lain. Reset hanya kunci milik game sendiri.

Contoh data simpanan:
```json
{
  "version": 1,
  "lastSaved": 0,
  "unlockedLevels": [1],
  "levels": {
    "1": { "stars": 3, "bestScore": 2450 }
  },
  "currency": { "coins": 100 },
  "upgrades": {},
  "unlockedBookIds": ["book-001"],
  "synopsisCards": { "book-002": 1 },
  "portalBookIds": ["book-001", "book-002"],
  "daily": {},
  "settings": { "music": true, "sfx": true, "vibration": true, "leftHanded": false, "quality": "auto" },
  "rewardedRunIds": []
}
```
- `unlockedBookIds`: buku lengkap. `synopsisCards`: jumlah kartu sinopsis per buku. `portalBookIds`: semua buku yang sudah pernah diterima, baik lengkap maupun kartu sinopsis, untuk dibaca portal.
- Simpan setelah menang, kalah, membeli, melewati pos pemeriksaan, dan saat `pagehide`.
- Beri setiap percobaan `runId` unik. Hadiah hanya diberikan sekali untuk setiap `runId`, termasuk jika halaman dimuat ulang.
- Bungkus pembacaan dan penulisan dengan try/catch. Jika data rusak, simpan salinan ke kunci cadangan dan beri pemberitahuan kecil. Jika penyimpanan tidak tersedia, game tetap berjalan dengan data di memori.
- Saat mengubah format, naikkan `version` dan migrasikan data lama.

## 6. Format data level JSON
Simpan semua level sebagai data. Contoh umum di bawah; tambahkan bidang khusus game di dalam `layout`, `entities`, dan `rules`. Tersedia juga di `templates/level-contoh.json`.

```json
{
  "schemaVersion": 1,
  "game": "kancil-rimba",
  "levels": [
    {
      "id": 1,
      "name": "Gerbang Lumut",
      "theme": "candi-lumut",
      "difficulty": "mudah",
      "camera": "behind",
      "seed": 1001,
      "timeLimitSec": null,
      "objectives": [
        { "type": "reach_goal", "target": 1 }
      ],
      "stars": [
        { "type": "complete" },
        { "type": "break_crates_percent", "value": 80 },
        { "type": "collect", "item": "kristal", "value": 3 }
      ],
      "spawn": [0, 0, 0],
      "checkpoints": [[0, 0, -40]],
      "layout": {
        "segments": [
          { "type": "jalur_lurus", "length": 10 },
          { "type": "jurang", "length": 3 }
        ]
      },
      "entities": [
        { "type": "peti_buah", "position": [0, 0, -8] },
        { "type": "kumbang_lumut", "position": [1, 0, -15] }
      ],
      "waves": [],
      "boss": null,
      "powerups": ["magnet_kacang"],
      "rewards": { "coins": 170, "bookId": null },
      "rules": {}
    }
  ]
}
```

Penyesuaian per genre:
- **Grid** (tank, tower defense): `layout.grid` berupa array string, dengan legenda karakter untuk lantai, dinding, air, jalur, dan titik bangun. Tower defense juga memiliki `layout.path` dan `waves` berisi `{ "enemy": "...", "count": 5, "intervalSec": 1.2 }`.
- **Detektif**: `rules.clues`, `rules.suspects`, `rules.deductions`, `rules.solution`, dan dialog.
- **Mancing**: `rules.location`, `rules.fishTable`, `rules.maxCasts`.
- **Pemburu Pola**: pertahankan format khusus di dokumennya (`id`, `nama`, `kota`, `resep`, `alat`, `indikator`, `tujuan`). Bungkus dalam objek yang sama atau simpan sebagai array; tambahkan `schemaVersion`.
- **Shooter**: `waves` berisi pola musuh dan `boss` berisi fase.

Buat validator yang memeriksa: ID unik, minimal 20 level, referensi musuh dan buku valid, serta setiap level memiliki syarat menang dan kalah.

## 7. Target performa
| Hal | Target |
|---|---|
| Frame rate | 60 fps di HP menengah; minimal 30 fps stabil di HP lama |
| Draw call | ≤ 100 |
| Segitiga | ≤ 150.000 per adegan |
| Pixel ratio | Mulai 1,5; maksimal 2; turun otomatis ke 1 jika lambat |
| Unduhan awal | < 5 MB untuk layar menu dan level pertama jika memungkinkan |
| Tekstur | Atlas 1024 px; sampul buku WebP/JPEG yang dimuat saat diperlukan |
| Muat | Level pertama dapat dimainkan dalam beberapa detik pada jaringan seluler |

- Gunakan InstancedMesh untuk pohon, peti, dinding, dan koin; gunakan object pool untuk peluru dan partikel.
- Batasi satu directional light dengan bayangan dan satu hemisphere light. Gunakan material emissive untuk neon.
- Muat dunia atau level berikutnya secara bertahap. Buang geometry dan material yang tidak dipakai saat pindah level.
- Pisahkan simulasi (langkah tetap, misalnya 60 Hz) dari rendering. Batasi delta time setelah tab kembali aktif.
- Sediakan pengaturan kualitas grafis dan kurangi gerakan.

## 8. Hadiah buku
- Data buku disimpan dalam JSON: `id`, `title`, `author`, `cover`, `synopsis`, `summary`.
- Ambil sampul asli dari sumber yang sah, misalnya penerbit atau katalog perpustakaan Open Library, dan simpan lokal. Periksa bahwa sampul sesuai judul dan penulis.
- Selama pengembangan, jika sampul belum tersedia, boleh memakai placeholder sementara. **Jangan rilis** sebelum sampul asli terpasang.
- Umumnya 3 kartu sinopsis buku yang sama menjadi 1 buku lengkap; Pemburu Pola memberi kartu buku saat menang sesuai dokumennya. Ikuti aturan masing-masing game.
- Prioritaskan buku yang belum dimiliki pemain.

## 9. Integrasi ke portal
Portal: **`semuaide/semuaide.github.io`**, dibuat dengan React + TypeScript + Vite. Struktur di bawah berdasarkan salinan lokal 30 Desember 2026; periksa repo terbaru sebelum mengubahnya.
1. Tambahkan satu entri ke `GAMES` di `src/data/games.ts` dengan bidang: `id`, `name`, `shortName`, `category` (`Aksi & Arkade`, `Santai & Puzzle`, atau `Horor 3D`), `bookTotal`, `url`, `storageKey`, `image`, `imageWebp`, `imageAlt`, `hook`, `pills`, `accent`, `accentDeep`, `tint`.
2. Tambahkan adapter di `ADAPTERS` pada `src/progress.ts`. Contoh: `objectAdapter("semuaide_kancil_rimba_v1", "portalBookIds")`.
3. Petakan ID buku game ke ID buku portal di `src/data/gameBooks.ts` (`GAME_BOOK_MAP`). Tambahkan buku baru ke `src/data/books.json` beserta sampul di `public/covers/` bila diperlukan.
4. Perbarui jumlah game dan buku, termasuk deskripsi halaman jika ditulis manual.
5. Tambahkan tombol **Kembali ke Portal** di menu utama game.
6. Build dan uji portal secara lokal, kirim preview HP, lalu tunggu persetujuan sebelum publikasi.
- Kategori yang tersedia saat ini hanya tiga. Untuk mancing, detektif, tower defense, dan Pemburu Pola, gunakan **Santai & Puzzle** kecuali pemilik meminta kategori baru.

## 10. Daftar uji mobile
Uji sekurang-kurangnya pada **360 × 640**, **390 × 844**, dan **430 × 932** piksel CSS, serta satu HP Android dan satu iPhone jika tersedia.
- [ ] Menu, tutorial, permainan, jeda, menang, kalah, toko, koleksi buku, dan pengaturan tampil tanpa terpotong.
- [ ] Tidak ada gulir halaman atau zoom yang tidak disengaja saat bermain.
- [ ] Semua kontrol sentuh dan multitouch berfungsi; mode kidal berfungsi.
- [ ] HUD tidak tertutup poni atau bilah gestur.
- [ ] Level pertama dapat dipahami tanpa membaca dokumen.
- [ ] Semua level minimal 20 dapat dibuka berurutan dan diselesaikan; tidak ada jalan buntu.
- [ ] Menang memberi hadiah yang benar; kalah memberi tepat 1 kartu sinopsis.
- [ ] Power-up aktif otomatis tanpa menghentikan permainan.
- [ ] Muat ulang halaman mempertahankan progres.
- [ ] Pindah tab menjeda game; audio berhenti dan kembali dengan benar.
- [ ] Main 10 menit untuk memeriksa penurunan fps dan kebocoran memori.
- [ ] Konsol browser tidak menampilkan error.
- [ ] Build produksi dapat dibuka dari subfolder seperti `/nama-repo/`.
- [ ] `robots.txt` dan meta noindex, nofollow ada di semua halaman.
- [ ] Screenshot preview HP sudah dikirim dan pemilik menyetujui publikasi.
