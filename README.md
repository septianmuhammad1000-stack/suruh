# SURUH — Website Prototype

> **Ada urusan kecil? SURUH aja.**

SURUH adalah prototype platform peer-to-peer micro-task yang mempertemukan **Requester** (yang butuh bantuan) dengan **Helper** (yang membantu menyelesaikan tugas). Website ini adalah **demonstrasi awal produk**, bukan sistem final.

Tampilan aplikasi dibuat mengikuti screenshot prototype SURUH (Plus Jakarta Sans, biru `#2563EB`, layout mobile-app dalam frame smartphone).

## Isi website

| Route | Isi |
|---|---|
| `/` | Landing page: apa itu SURUH, manfaat, cara kerja, jenis bantuan, CTA **Coba SURUH** |
| `/demo` | Demo aplikasi SURUH interaktif (dalam frame smartphone; full-screen di HP) |

### Dua fitur interaktif
1. **Buat SURUH (kategori Beli)** — Beranda → Buat SURUH → Detail Barang → Budget → Lokasi & Waktu → Fee Helper → Konfirmasi Pesanan → Pembayaran → Mencari Helper → Helper Ditemukan.
2. **Tracking & Konfirmasi** — Tracking 10 tahap → Persetujuan Harga → Bukti Pembelian → Konfirmasi Barang Diterima → Rating & Review. Tersedia juga *Batalkan pesanan*, *Demo: Helper membatalkan*, dan tab **Pesanan** (riwayat).

### Fitur terkunci (preview)
SURUH Nanti, kategori Ambil/Antar/Urus/Bantu, pencarian, notifikasi, chat, profil, aktivitas, daftar Helper, dan tampilan Mitra/Helper. Semua menampilkan pesan **“Fitur ini akan tersedia pada pengembangan SURUH selanjutnya.”**

> Yang **disimulasikan** (bukan real): pembayaran, pencocokan Helper, dan progres pesanan (maju otomatis oleh timer). Tidak ada backend, AI, GPS, atau chat real-time.

## Teknologi
React 18 · Vite 5 · Tailwind CSS 4 · React Router 6 · lucide-react · `@fontsource` (Plus Jakarta Sans, Poppins). State lokal (React context) + `localStorage` untuk riwayat pesanan. Tanpa backend.

## Instalasi & menjalankan
Butuh Node.js 18+.
```bash
npm install
npm run dev          # http://localhost:5173  (landing)  /demo (aplikasi)
```
Build & preview production:
```bash
npm run build        # hasil di dist/
npm run preview      # http://localhost:4173
```
Test end-to-end (Playwright, butuh `npm run build` dulu dan paket `playwright` terpasang):
```bash
npm run build && npm run test:e2e
```

## Deployment (hosting statis gratis)
`dist/` adalah situs statis. Karena memakai route `/demo`, host harus mengarahkan semua path ke `index.html` (sudah disiapkan).

- **Vercel**: import repo → Framework *Vite* → deploy. (`vercel.json` sudah berisi rewrite.)
- **Netlify**: build `npm run build`, publish `dist`. (`public/_redirects` sudah ada.)
- **GitHub Pages**: `VITE_BASE=/nama-repo/ npm run build`, lalu publish isi `dist/` (build menyalin `index.html` → `404.html` agar `/demo` tetap bisa dibuka).

## Struktur folder
```
suruh/
├── index.html
├── package.json · vite.config.js · vercel.json
├── public/            assets (logo SURUH, hero bg, favicon), _redirects
├── scripts/           postbuild.mjs (404.html), e2e.mjs (test)
└── src/
    ├── main.jsx · App.jsx        routing "/" dan "/demo"
    ├── pages/                    Landing.jsx, Demo.jsx
    ├── screens/                  Splash, Home, HelperHome, Request (5 langkah + konfirmasi),
    │                             Flow (bayar, cari Helper, Helper ditemukan), Tracking (tracking, harga,
    │                             bukti, konfirmasi, rating, pesanan, batal)
    ├── components/               ui/ (Kit, BottomNav, Icons, Illustrations), phone/PhoneFrame
    ├── data/mock.js              SEMUA data dummy (nama, Helper, lokasi, fee, biaya, tahap tracking)
    ├── state/DemoContext.jsx     state demo + navigasi + localStorage
    ├── lib/format.js             format Rupiah & tanggal
    └── styles/index.css          tema (warna, font) & animasi
```

## Mengganti data dummy
Edit `src/data/mock.js`: nama pengguna (`USER`), `HELPERS`, `LOCATIONS`, `TIMES`, rentang `FEE`, biaya `COSTS`, nilai awal `DEFAULT_DRAFT`, dan tahap `STEPS`/`STEP_MS` (kecepatan simulasi tracking).

Aturan simulasi: harga di toko = budget × 1,25 (dibulatkan seribu) sehingga selalu memicu langkah **Persetujuan Harga**. Total dana = budget + fee + Rp5.000 (estimasi perjalanan) + Rp2.500 (service fee).

## Identitas
Brand utama: **SURUH**. Created by SURUH Team · Contact: `[placeholder]` (ganti di `src/pages/Landing.jsx`, bagian footer).
