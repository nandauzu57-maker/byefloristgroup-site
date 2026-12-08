# Landing Page Toko Karangan Bunga Papan — Luxury Floral Boutique

Website landing page profesional untuk bisnis florist yang menjual karangan bunga papan, dibangun menggunakan **HTML5, CSS3, dan JavaScript modern** yang ringan, responsif, SEO-friendly, dan langsung terhubung ke WhatsApp.

---

## 1. Struktur Folder Proyek

```text
byefloristgroup2/
├── index.html                  # Halaman utama landing page (HTML5 semantik + SEO + Schema Florist)
├── depok/                      # Landing page cabang Depok: byefloristgroup.store/depok/
│   ├── index.html
│   ├── config/siteConfig.js    # Kontak, alamat, jam buka, dan Maps khusus Depok
│   └── data/                   # Data kategori, katalog, dan FAQ
├── jogja/                      # Landing page cabang Jogja: byefloristgroup.store/jogja/
│   ├── index.html
│   ├── config/siteConfig.js    # Kontak, alamat, jam buka, dan Maps khusus Jogja
│   └── data/                   # Data kategori, katalog, dan FAQ
├── README.md                   # Dokumentasi & panduan lengkap penggunaan
├── assets/
│   └── images/                 # Koleksi foto karangan bunga papan berkualitas tinggi
│       ├── hero-floral-board.jpg
│       ├── board-wedding.jpg
│       ├── board-grand-opening.jpg
│       ├── board-congratulations.jpg
│       ├── board-graduation.jpg
│       └── board-condolence.jpg
├── config/
│   └── siteConfig.js           # Konfigurasi nama toko, nomor WhatsApp, alamat, jam buka, IG, Maps, SEO
├── data/
│   ├── categories.js           # Data 5 kategori bunga papan
│   ├── products.js             # Data katalog produk (contoh/placeholder yang mudah diedit)
│   └── faqs.js                 # Data pertanyaan & jawaban FAQ (template kebijakan toko)
├── css/
│   ├── variables.css           # Variabel warna (Putih, Ivory, Sage Green, Gold) & tipografi
│   ├── base.css                # Reset, tombol, container, dan animasi fade-in/slide-up
│   └── sections.css            # Styling seluruh section dan responsive tablet/mobile
└── js/
    ├── whatsapp.js             # Generator link WhatsApp otomatis
    ├── renderers.js            # Renderer komponen Kategori, Katalog, dan FAQ
    ├── animations.js           # Sticky navbar, animasi scroll reveal, dan navigasi aktif
    └── main.js                 # Inisialisasi aplikasi, filter/search, dan Schema
```

Folder `depok/` dan `jogja/` menggunakan CSS, JavaScript, dan foto bersama dari folder induk, tetapi masing-masing memiliki konfigurasi lokasi sendiri. Unggah kedua folder tersebut sejajar di document root hosting agar URL `/depok/` dan `/jogja/` berfungsi.

---

## 2. Panduan Menjalankan Website di VS Code

1. **Buka Folder Proyek di VS Code**:
   - Buka **Visual Studio Code**.
   - Pilih menu **File → Open Folder...** lalu pilih folder proyek ini (`byefloristgroup2`).
2. **Instal Ekstensi Live Server** (disarankan):
   - Buka menu **Extensions** (`Ctrl+Shift+X`).
   - Cari **Live Server** (oleh *Ritwick Dey*) lalu klik **Install**.
3. **Jalankan Website**:
   - Klik kanan file `index.html` di Explorer VS Code, lalu pilih **Open with Live Server** (atau klik tombol **Go Live** di pojok kanan bawah VS Code).
   - Browser akan otomatis terbuka pada alamat lokal seperti `http://127.0.0.1:5500`.
4. **Alternatif Tanpa Ekstensi**:
   - Anda juga dapat langsung mengklik dua kali file `index.html` dari File Explorer untuk membukanya di browser (semua script dirancang agar tetap berfungsi normal tanpa CORS error).

---

## 3. Panduan Mengedit Konten Bisnis & Produk

### A. Mengganti Nama Toko, Nomor WhatsApp, Alamat, Jam Buka, Instagram & Google Maps
Buka file `config/siteConfig.js`, lalu ubah nilainya:
- `brandName`: Ganti `"[Nama Toko Bunga]"` dengan nama toko asli Anda.
- `whatsappNumber`: Masukkan nomor WhatsApp aktif diawali kode negara tanpa `+` atau spasi (contoh: `"6281298765432"`).
- `whatsappDisplay`: Format nomor yang tampil di website (contoh: `"+62 812-9876-5432"`).
- `address`, `operatingHours`, `instagramHandle`, `instagramUrl`: Isi sesuai data toko Anda.
- `googleMapsLink`: Tempel link lokasi Google Maps Anda (untuk tombol arah).
- `googleMapsEmbedUrl`:
  1. Buka Google Maps dan cari lokasi toko Anda.
  2. Klik **Bagikan (Share)** → **Sematkan Peta (Embed a map)**.
  3. Salin nilai URL di dalam atribut `src="..."` lalu tempel ke `googleMapsEmbedUrl`.

### B. Mengganti Foto
1. Siapkan foto karangan bunga papan asli (disarankan format `.jpg` atau `.webp`, lebar `800px–1400px`, ukuran file di bawah `300 KB` agar cepat dibuka).
2. Simpan foto ke dalam folder `assets/images/`.
3. Perbarui path `image: "assets/images/nama-foto-baru.jpg"` di `data/categories.js` atau `data/products.js`.
4. Untuk foto hero utama, ganti file `assets/images/hero-floral-board.jpg` atau ubah atribut `src` gambar hero di `index.html`.

### C. Menambah atau Mengubah Produk Katalog
Buka file `data/products.js`:
- Edit properti `name`, `size`, `description`, `badge`, dan `image`.
- Untuk menambah produk baru, salin salah satu blok objek `{ ... }` di dalam `window.FLORIST_PRODUCTS`, berikan `id` yang unik (misalnya `"prod-09"`), dan pastikan `categoryId` sesuai dengan salah satu kategori di `data/categories.js`:
  - `"pernikahan"`
  - `"grand-opening"`
  - `"ucapan-selamat"`
  - `"wisuda"`
  - `"duka-cita"`

### D. Mengubah Kebijakan FAQ
- **FAQ**: Buka `data/faqs.js`, sesuaikan jawaban terkait waktu pengerjaan, area pengiriman, dan pemesanan hari yang sama sesuai kebijakan toko Anda.

### E. Mengubah Warna atau Font
Buka `css/variables.css` dan sesuaikan variabel `--color-ivory`, `--color-sage`, `--color-gold`, atau font di bagian `:root`.

---

## 4. Panduan Deploy Website ke Hosting Online

Karena proyek ini menggunakan HTML5, CSS3, dan JavaScript statis tanpa build tool yang rumit, proses deploy sangat mudah dan gratis di berbagai platform:

### Opsi 1: Netlify Drop (Paling Mudah, Tanpa Coding/Terminal)
1. Kunjungi [https://app.netlify.com/drop](https://app.netlify.com/drop) dan buat akun gratis.
2. Tarik dan lepaskan (*drag & drop*) seluruh folder proyek `byefloristgroup2` ke area upload.
3. Dalam beberapa detik, website langsung online dengan URL HTTPS (bisa disambungkan ke domain `.com` / `.id` Anda di pengaturan Domain Management).

### Opsi 2: Vercel
1. Simpan proyek ke repositori GitHub, atau instal Vercel CLI (`npm i -g vercel`).
2. Jalankan perintah `vercel` di folder proyek melalui terminal VS Code, lalu ikuti instruksi di layar.

### Opsi 3: GitHub Pages (Gratis)
1. Upload seluruh isi folder proyek ke repositori GitHub.
2. Masuk ke **Settings → Pages** pada repositori tersebut.
3. Pada bagian **Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.

### Opsi 4: Shared Hosting / cPanel (Niagahoster, Hostinger, Rumahweb, dll.)
1. Kompres seluruh isi di dalam folder proyek (pastikan `index.html` berada di tingkat teratas ZIP, bukan di dalam sub-folder) menjadi file `.zip`.
2. Login ke **cPanel** hosting Anda → buka **File Manager** → masuk ke folder `public_html`.
3. Klik **Upload**, pilih file `.zip` tersebut, lalu klik **Extract**.
4. Website Anda langsung dapat diakses melalui domain utama Anda.
