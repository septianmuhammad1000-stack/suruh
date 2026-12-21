# Manual Book — Prototype Website SURUH

## 1. Membuka website
- **Online**: buka alamat hasil deploy (lihat README), atau jalankan lokal: `npm install` lalu `npm run dev` dan buka `http://localhost:5173`.
- Halaman awal (`/`) adalah landing page. Tekan **Coba SURUH** untuk membuka demo (`/demo`).
- Di **desktop/tablet** aplikasi tampil dalam frame smartphone. Di **smartphone** aplikasi tampil layar penuh.

## 2. Mengenal tampilan demo
- Layar pembuka SURUH (splash) tampil ±2 detik; ketuk untuk langsung masuk.
- Panel kiri (desktop) berisi panduan dan tombol **Reset demo** (menghapus riwayat pesanan dan mengulang dari awal). Di HP, tombol **Reset** ada di bar atas.
- Navigasi bawah: **Beranda**, **Pesanan** (aktif); **Chat, Aktivitas, Profil** (terkunci).
- Tombol panah ← di kiri atas untuk kembali.

## 3. Fitur 1 — Buat SURUH (Beli)
1. Di **Beranda** tekan **Buat SURUH** (atau ikon **Beli**).
2. **Buat SURUH**: *SURUH Sekarang* sudah terpilih, jenis bantuan **Beli**. Ubah deskripsi bila perlu (maks. 200 karakter) → **Lanjutkan**.
3. **Detail Barang**: isi nama barang, (opsional) unggah foto referensi JPG/PNG maks. 5 MB, jumlah, dan pilih apakah boleh dicarikan alternatif → **Lanjutkan**.
4. **Budget Barang**: isi batas maksimal harga (Rp10.000 – Rp5.000.000) → **Lanjutkan**.
5. **Lokasi & Waktu**: ketuk baris lokasi atau waktu untuk memilih → **Lanjutkan**.
6. **Fee Helper**: tekan **−** / **+** (rentang Rp10.000 – Rp100.000, kelipatan Rp5.000) → **Lanjutkan**.
7. **Konfirmasi Pesanan**: periksa rincian dan total dana. Ketuk **E-Wallet** untuk memilih metode (simulasi) → **Konfirmasi & Bayar**.
8. Pembayaran **disimulasikan** (±1,5 detik) → **Pembayaran Berhasil!** → **Lihat Status Pesanan**.
9. **Mencari Helper…** (simulasi ±3 detik) → **Helper Ditemukan!** (profil Helper, detail pesanan).

## 4. Fitur 2 — Tracking & Konfirmasi
1. Dari **Helper Ditemukan** tekan **Lacak Pengerjaan** (atau buka dari **Tugas Berjalan** di Beranda / tab **Pesanan**).
2. **Tracking Pengerjaan** menampilkan Helper dan 10 tahap. Tahap *Menuju lokasi*, *Mencari barang*, *Membeli*, *Mengantar* maju otomatis (simulasi).
3. **Menunggu persetujuan harga**: tekan **Lihat Harga Barang** → bandingkan budget dan harga toko → **Setujui Harga** (atau **Tolak & Batalkan Pesanan**).
4. **Mengirim bukti**: tekan **Lihat Bukti Pembelian** → lihat foto barang, foto struk, dan detail pembelian → **Lanjutkan**.
5. **Menunggu penerimaan**: tekan **Konfirmasi Barang Diterima** → **Ya, Barang Sudah Diterima**. Tombol **Ada Kendala** membuka daftar kendala dan mengirim laporan (simulasi).
6. **Pesanan Selesai!** → beri bintang 1–5 dan review (opsional) → **Kirim Review** → **Kembali ke Beranda**.
7. Pesanan selesai tersimpan di tab **Pesanan → Riwayat** (tetap ada setelah halaman dimuat ulang, selama data browser tidak dihapus).

Opsi tambahan di Tracking:
- **Batalkan pesanan** (sebelum tahap Membeli) → konfirmasi → pesanan dibatalkan.
- **Demo: Helper membatalkan** → mensimulasikan Helper mundur; sistem mencari Helper pengganti (Dimas P.).

## 5. Fitur terkunci
Elemen berikut hanya preview dan menampilkan pesan *“Fitur ini akan tersedia pada pengembangan SURUH selanjutnya”*: **SURUH Nanti**, kategori **Ambil/Antar/Urus/Bantu**, pencarian, notifikasi, **Chat dengan Helper**, **Ajak** Helper, profil, **Aktivitas**, daftar Helper, dan seluruh isi tampilan **Mitra/Helper** (dibuka lewat *Peran* di Beranda).

## 6. Catatan penting
- Semua data (nama Hildan, Helper Rafi A., toko, harga) adalah **data contoh**.
- Pembayaran, pencocokan Helper, dan progres adalah **simulasi**; tidak ada transaksi nyata dan tidak ada pelacakan real-time.
- Untuk mengulang dari awal, tekan **Reset demo**.
