# Deskripsi Karya — SURUH (Prototype Website)

## 1. Judul
**SURUH** — Platform Micro-Task yang Menghubungkan Requester dengan Helper (Prototype Website)

## 2. Latar belakang
Dalam keseharian, banyak aktivitas kecil seperti membeli barang, mengambil paket, mengantar dokumen, atau mengurus keperluan ringan membutuhkan waktu, tenaga, atau kehadiran langsung. Tidak semua orang memiliki waktu atau kemampuan untuk menyelesaikannya sendiri, sementara ada orang lain yang memiliki waktu luang dan bersedia membantu.

## 3. Permasalahan
- Urusan kecil menyita waktu dan tenaga pengguna.
- Belum ada alur yang jelas dan terpercaya untuk mendelegasikan tugas kecil kepada orang lain, lengkap dengan kejelasan biaya, bukti pengerjaan, dan konfirmasi penyelesaian.
- Orang yang memiliki waktu luang belum memiliki wadah yang rapi untuk membantu sekaligus memperoleh penghasilan.

## 4. Tujuan
1. Menunjukkan konsep SURUH sebagai platform yang menghubungkan kebutuhan pengguna dengan Helper.
2. Mendemonstrasikan pengalaman inti: membuat permintaan (Buat SURUH) dan memantau hingga selesai (Tracking, bukti, konfirmasi, rating).
3. Menjadi prototype awal yang dapat dicoba langsung melalui browser.

## 5. Target pengguna
- **Requester**: mahasiswa, pekerja, dan masyarakat umum yang sibuk dan butuh bantuan untuk urusan kecil.
- **Helper (Mitra)**: orang yang memiliki waktu luang dan ingin memperoleh penghasilan tambahan.

## 6. Konsep SURUH
SURUH adalah platform peer-to-peer micro-task. Requester menulis kebutuhan, menetapkan budget barang dan fee untuk Helper, lalu membayar ke SURUH. Dana ditahan dan diteruskan ke Helper setelah tugas selesai dan dikonfirmasi Requester. Satu akun dapat berperan sebagai Requester maupun Helper (*one user, two roles*). Kategori layanan yang dirancang: **Beli, Ambil, Antar, Urus, Bantu**; prototype ini mengaktifkan kategori **Beli**.

## 7. Fitur pada prototype
**Aktif (interaktif)**
1. *Buat SURUH (Beli)* — memilih jenis bantuan, mengisi detail barang (nama, foto referensi, jumlah, alternatif), budget maksimal, lokasi & waktu, fee Helper, melihat ringkasan dan rincian biaya, memilih metode pembayaran (simulasi), dan mendapatkan status pesanan.
2. *Tracking & Konfirmasi* — melihat Helper, progres 10 tahap, persetujuan harga bila berbeda dari budget, bukti pembelian (foto barang dan struk), konfirmasi barang diterima, pelaporan kendala, rating & review, serta riwayat pesanan. Tersedia pembatalan pesanan dan simulasi pembatalan oleh Helper.

**Preview / terkunci**: SURUH Nanti, kategori Ambil/Antar/Urus/Bantu, chat, profil, notifikasi, aktivitas, daftar Helper, dan tampilan Mitra/Helper.

## 8. Cara kerja prototype
Website dibangun dengan React, Vite, dan Tailwind CSS, berjalan sepenuhnya di browser tanpa backend. Data berasal dari berkas data contoh (`src/data/mock.js`). Riwayat pesanan disimpan pada `localStorage` peramban. Tampilan aplikasi mengikuti desain prototype SURUH dalam frame smartphone (layar penuh di HP). Pembayaran, pencocokan Helper, dan progres pengerjaan **disimulasikan** menggunakan timer lokal.

## 9. Manfaat
- Bagi Requester: lebih praktis, hemat waktu dan tenaga, biaya transparan, dan ada bukti serta konfirmasi sebelum dana diteruskan.
- Bagi Helper: memanfaatkan waktu luang untuk memperoleh penghasilan.
- Bagi pengembangan produk: media validasi alur dan tampilan sebelum pengembangan sistem penuh.

## 10. Batasan prototype
- Bukan sistem produksi; tidak ada backend, basis data, autentikasi, atau akun pengguna sungguhan.
- Tidak ada pembayaran nyata, chat real-time, GPS/pelacakan real-time, maupun sistem pencocokan Helper; semuanya simulasi dengan data contoh.
- Hanya kategori **Beli** dan peran **Requester** yang interaktif; fitur lain berstatus preview/terkunci.
- Riwayat hanya tersimpan di peramban yang sama dan hilang bila data peramban dihapus atau demo di-reset.

*Dibuat oleh: SURUH Team · Kontak: [placeholder]*
