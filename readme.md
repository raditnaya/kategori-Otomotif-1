# 🚗 AutoPrime Dealer

Website **multi-page** untuk dealer jual beli mobil & motor baru/bekas, dibangun dengan **HTML5 semantik, CSS3 modern (Flexbox/Grid), dan Vanilla JavaScript** — tanpa framework, tanpa library eksternal.

![Status](https://img.shields.io/badge/status-active-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## 📖 Deskripsi

**AutoPrime Dealer** adalah template website dealer kendaraan yang mencakup seluruh alur pelanggan:

- Menelusuri katalog unit baru & bekas
- Menghitung simulasi kredit secara instan
- Mengajukan jadwal test drive
- Menemukan diler terdekat & mengirim pesan

Website **fully responsive** (mobile-friendly), menggunakan **skema warna Navy Blue–Charcoal–Crimson**, dengan notifikasi toast interaktif di setiap halaman.

---

## ✨ Fitur Utama

### 🏠 Beranda (`index.html`)

- **Hero section** promo dengan kartu unit unggulan
- **Quick filter** (jenis, kondisi, rentang harga) → redirect ke katalog
- **Grid 4 unit unggulan** dengan foto, harga OTR, dan badge
- **4 kartu keunggulan dealer** (garansi, kredit cepat, transaksi aman, service gratis)
- **CTA band** + footer lengkap

### 📋 Katalog (`katalog.html`)

- **Sidebar filter**: kategori, kondisi, merek, transmisi, rentang harga
- **Grid kartu** dengan foto & tombol "Detail Unit" / "Simulasi Kredit"
- **Sorting** (harga, tahun) & **pagination**
- Filter dari Beranda otomatis diterapkan via query string
- Data unit di-render dinamis dari JavaScript

### 💰 Simulasi Kredit (`kredit.html`)

- **Kalkulator interaktif** (harga, DP %, tenor, suku bunga)
- **Kartu hasil**: angsuran/bulan, DP, pokok, bunga, total pembayaran
- Syarat dokumen pengajuan (KTP, NPWP, slip gaji)
- **Form pengajuan cepat** dengan validasi

### 🗓️ Test Drive (`test-drive.html`)

- Form pemesanan (nama, WA, email, unit, diler, tanggal, waktu, catatan)
- Validasi input real-time
- Tanggal minimum = hari ini (otomatis)
- Info syarat & ketentuan

### 📞 Kontak & Dealer (`kontak.html`)

- **Dealer locator** dengan pencarian real-time
- 6 kartu cabang (alamat, telepon, jam buka, tombol "Petunjuk Arah" ke Google Maps)
- Form kontak dengan validasi
- **FAQ akordeon**

### 🔔 Fitur Global

- **Notifikasi toast** otomatis di setiap halaman (pesan berbeda per halaman)
- **Mobile navbar toggle** (hamburger menu)
- **Fallback gambar**: jika foto gagal dimuat, nama unit muncul di placeholder
- **Format rupiah** otomatis (Intl.NumberFormat id-ID)

---

## 📁 Struktur File

```text
autoprime-dealer/
│
├── index.html              # Beranda
├── katalog.html            # Katalog kendaraan
├── kredit.html             # Simulasi kredit
├── test-drive.html         # Jadwal test drive
├── kontak.html             # Kontak & dealer
│
├── css/
│   └── style.css           # Stylesheet utama
│
├── js/
│   └── main.js             # Logika utama
│
└── README.md               # Dokumentasi ini
```
