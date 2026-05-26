# 🍽️ Food Recipe Mini Dashboard - Proyek Mandiri PjBL

Aplikasi React Mini Dashboard interaktif yang terintegrasi dengan API publik **The Meal DB**. Proyek ini dibangun untuk memenuhi kriteria Tugas Mandiri (PjBL) Pemrograman Web / Algoritma dengan implementasi komponen modular, responsive grid layout, dan manajemen state modern.

## 👥 Anggota Kelompok / Kontributor
* **Nibras Alghifary** - Integrasi API Utama, Arsitektur Dasar, & CSS Modules
* **[Nama Temanmu]** - [Kontribusi Fitur Tambahan / Dokumentasi Proyek]

---

## 🌟 Fitur Utama (Kesesuaian Kriteria Tugas)

Sesuai dengan ketentuan tugas pada modul praktikum, berikut fitur yang telah berhasil diimplementasikan:
1. **Multi-Endpoint Integration (Kriteria 1):** Menggunakan endpoint `categories.php` untuk daftar kategori menu dan `search.php?s=` / `filter.php?c=` untuk daftar makanan.
2. **Layout Card Grid Modern (Kriteria 2):** Menampilkan resep dalam bentuk kartu informatif (`MealCard`), bukan dalam format tabel konvensional.
3. **Fitur Pencarian Dinamis (Kriteria 3):** Kolom input pencarian resep masakan secara realtime dengan optimasi performa.
4. **Fitur Filter Kategori (Kriteria 4):** Penyaringan menu kuliner secara instan berdasarkan tombol kategori dinamis yang diklik pengguna.
5. **Conditional Rendering State (Kriteria 5):** Terdapat penanganan indikator memuat data (*Loading State*) dan pesan penanganan kesalahan jika koneksi terputus (*Error Handling*).
6. **Desain Responsif (Kriteria 6):** Layout adaptif menggunakan CSS Grid *auto-fit* yang menjamin tampilan tetap rapi di layar Mobile Phone, Tablet, maupun PC Desktop.
7. **Scoped Styling (Kriteria 7):** Menggunakan metode **CSS Modules** (`Dashboard.module.css`) untuk mencegah kebocoran class style global.
8. **⭐ Fitur Nilai Tambah (Rubrik Skor 90-100):** Penambahan fitur **Client-Side Pagination (Load More Button)** untuk menghemat memori browser dan membatasi render kartu masakan secara bertahap.

---

## 🛠️ Teknologi yang Digunakan
* **Library Utama:** ReactJS (Vite Template)
* **HTTP Client:** Axios (untuk mengonsumsi data API)
* **Styling:** CSS Modules & Clean Inline Styles

---

## 🚀 Cara Menjalankan Proyek secara Lokal

Jika Anda ingin menguji proyek ini di komputer lokal, ikuti instruksi command line berikut:

```bash
# 1. Clone repositori ini
git clone [https://github.com/nibrasalghifary/mini-dashboard.git](https://github.com/nibrasalghifary/mini-dashboard.git)

# 2. Masuk ke dalam direktori proyek
cd mini-dashboard

# 3. Instal semua dependensi proyek (React, Axios, Vite)
npm install

# 4. Jalankan server lokal untuk pengembangan
npm run dev