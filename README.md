# Loper Kampung: BMX Koran Pagi

Versi v1 (20 level) game browser 3D (Vite + TypeScript + Three.js). Status: **siap ditinjau**. Jangan dipublikasikan sebelum pemilik menyetujui.

## Menjalankan
```bash
npm install
npm run dev       # server pengembangan
npm run build     # cek TypeScript + build ke dist/
npm run preview   # pratinjau hasil build
npm test          # tes logika
npm run check     # pemeriksaan robots.txt, noindex, situs terlarang
npm run check:rilis  # pemeriksaan rilis penuh
```

## Kontrol
- Sentuh: seret untuk belok, usap atas lompat, usap bawah merunduk. Ketuk LEMPAR (pelanggan terdekat) atau seret LEMPAR ke kiri/kanan. Ketuk sisi kanan atas = lempar kanan, kanan bawah = lempar kiri. Tahan LEMPAR 0,4 detik lalu lepas untuk lemparan melambung.
- Keyboard: panah/WASD, Spasi lempar, J/L lempar kiri/kanan, E lempar melambung, B lonceng, P/Esc jeda.

Catatan progres ada di `docs/PROGRES.md`.
