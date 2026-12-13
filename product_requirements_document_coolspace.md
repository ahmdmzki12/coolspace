# Product Requirements Document (PRD) — Coolspace Website

## 1. Informasi Proyek
* **Nama Brand:** Coolspace
* **Tagline:** *Keep It Cool, Live Better* / *Cool Better Life*
* **Bidang Usaha:** Jasa Cuci, Perawatan (Maintenance), Bongkar Pasang, dan Perbaikan AC
* **Alamat & Area Operasi:** Jl. Telaga Golf belakang (Limo, Depok & sekitarnya)
* **Kontak Resmi:**
  * **WhatsApp:** `+62 898-5044-167` / `0858-8845-1894` (Technician: Hagil Prasetya)
  * **Instagram:** `@coolspace_id`
* **Arsitektur Halaman:** Single-Page Landing Page (SEO-Friendly dengan struktur semantic HTML & Local Business JSON-LD)
* **Rekomendasi Tech Stack:** Astro atau Next.js (Static/SSR) + Tailwind CSS (untuk performa maksimal dan kecepatan muat tinggi).

---

## 2. Tujuan Produk & Target Audiens
* **Tujuan Bisnis:** Mempermudah calon pelanggan menemukan daftar harga transparan, memilih paket maintenance AC, dan langsung melakukan pemesanan terformat ke WhatsApp dalam satu halaman.
* **Target Audiens:** Pemilik rumah tinggal, penghuni apartemen/kost, ruko, dan kantor skala kecil-menengah di area Depok dan sekitarnya.

---

## 3. Struktur & Kebutuhan Fungsional Halaman (Berdasarkan Referensi Layout)

Mengadaptasi aliran *section* dari referensi desain (Aventra Travel) ke dalam konteks layanan AC Coolspace:

### Section 1: Floating Glass Navbar
* **Struktur:** Bilah navigasi melayang (*floating pill*) dengan efek *backdrop-blur* di atas Hero Section.
* **Elemen:**
  * **Kiri:** Logo Coolspace (ikon heksagon rumah-salju-angin + teks `COOLSPACE`).
  * **Tengah:** Tautan navigasi *smooth-scroll* (`Paket Layanan`, `Pricelist`, `Jenis Layanan`, `Cara Bayar`, `FAQ`).
  * **Kanan:** Tombol CTA pill berwarna kuning cerah bertuliskan **"Booking WA"**.

### Section 2: Hero Section & Interactive Quick-Booking Bar
* **Struktur:** Full-bleed banner dengan latar foto teknisi AC profesional berseragam biru Coolspace, dipadukan gradien biru tua (`#0A2540` / `#004AAD`) untuk keterbacaan teks.
* **Elemen:**
  * **Badge Atas:** Pill transparan bertuliskan `• Siap Panggil Hari Ini • Bergaransi`.
  * **Headline (`<h1>`):** *"AC Bersih, Udara Sejuk, Hidup Lebih Nyaman"* (dengan aksen warna kuning pada frasa kunci).
  * **Sub-headline:** *"Solusi perawatan, cuci AC, dan maintenance profesional untuk rumah, kantor, dan berbagai kebutuhan dengan harga transparan."*
  * **Floating Quick-Order Bar (Adaptasi Search Bar Referensi):**
    * **Input 1 (Pilih Layanan):** Dropdown (`Cuci AC`, `Paket Full Maintenance`, `Isi/Tambah Freon`, `Bongkar Pasang`).
    * **Input 2 (Jumlah Unit):** Pilihan `1 Unit`, `2 Unit`, `3+ Unit (Hemat)`.
    * **Input 3 (Lokasi/Kecamatan):** Input teks singkat area pelanggan.
    * **Tombol Aksi:** **"Pesan Sekarang"** $\rightarrow$ Otomatis membuka WhatsApp dengan pesan terisi format pilihan pelanggan.

### Section 3: Paket Layanan Utama (Adaptasi 3-Card Grid Referensi)
* **Judul Section:** *"Paket Harga Maintenance AC"*
* **Sub-judul:** *"Pilihan paket perawatan lengkap dengan harga transparan tanpa biaya tersembunyi"*
* **Layout:** 3 Kartu sejajar (Card tengah memiliki highlight bingkai kuning & badge **"Paling Populer"**):
  1. **Basic Cleaning — Rp 80.000 / unit**
     * Pembersihan filter & casing indoor
     * Pembersihan evaporator & unit outdoor
     * Pengecekan saluran pembuangan air
     * Tombol: *Pilih Paket*
  2. **Full Maintenance (Paling Populer) — Rp 350.000 / unit**
     * Cleaning lengkap (indoor & outdoor)
     * Pemeriksaan sistem kelistrikan
     * Cek tekanan freon
     * Pengisian/penambahan freon
     * Tombol: *Pilih Paket (Highlight)*
  3. **Premium Care — Rp 485.000 / unit**
     * Full maintenance lengkap
     * Pengisian refrigerant (isi ulang)
     * Jasa pemindahan / bongkar pasang AC
     * Tombol: *Pilih Paket*

### Section 4: Kategori Layanan (Adaptasi 2x2 Bento Grid Referensi)
* **Judul Section:** *"Layanan Lengkap Coolspace"*
* **Layout:** Grid 2x2 kartu visual dengan foto dokumentasi pengerjaan asli & overlay judul di pojok bawah kartu:
  1. **Cleaning AC Split** — Cuci rutin agar udara kembali dingin dan bebas debu.
  2. **Maintenance AC** — Pengecekan menyeluruh komponen mesin dan kelistrikan.
  3. **Pengisian Refrigerant** — Tambah maupun isi ulang freon sesuai standar tekanan.
  4. **Repair & Troubleshooting** — Penanganan AC bocor air, tidak dingin, atau mati total.

### Section 5: Pricelist Transparan (Jasa & Material)
* **Struktur:** Tabel harga interaktif berbasis Tab (**Tab 1: Pricelist Jasa**, **Tab 2: Material & Sparepart Standar**).
* **Data Tab 1 — Pricelist Jasa:**
  | No | Nama Jasa | Satuan | Harga (Rp) |
  | :--- | :--- | :--- | :--- |
  | 1 | Cuci AC | Per Unit | 80.000 |
  | 2 | Jasa Bongkar AC | Per Unit | 150.000 |
  | 3 | Penambahan Freon | 1 Unit | 275.000 |
  | 4 | Jasa Pasang AC | Per Unit | 300.000 |
  | 5 | Pengisian Ulang Freon | 1 Unit | 340.000 |
* **Data Tab 2 — Pricelist Material Instalasi (Estimasi):**
  | Nama Barang | Spesifikasi / Merk | Satuan | Harga (Rp) |
  | :--- | :--- | :--- | :--- |
  | Pipa Standar Minimal 3M | Hoda (0,8mm) / Denpo (0,8mm) | Per 1M | 85.000 – 150.000 |
  | Bracket Outdoor | Hoda / Standar | Sepasang | 40.000 – 60.000 |
  | Steker + Stop Kontak | Broco / BrightG | Sepasang | 50.000 – 70.000 |
  | Kabel Instalasi | Eterna / Standar | Per 1M | 10.000 – 20.000 |
* **Catatan Resmi (Disclaimer):** *"Harga di atas adalah harga jasa. Harga material mengikuti toko offline dengan kualitas yang sesuai merk dan tidak mengurangi kualitas jasa kami; harga dapat berubah sewaktu-waktu mengikuti standar minimal pasar pendingin."*

### Section 6: Keunggulan & Alur Pemesanan (Adaptasi 6-Grid Value Proposition Referensi)
* **Judul Section:** *"Mengapa Memilih Coolspace?"*
* **6 Poin Keunggulan (Grid 3x2):**
  1. **100% Teknisi Profesional:** Dikerjakan oleh teknisi berpengalaman dengan standar SOP rapi.
  2. **Cepat & Tepat Waktu:** Penjadwalan fleksibel dan respons cepat ke lokasi Anda.
  3. **Harga Transparan:** Sesuai pricelist resmi, dikonfirmasi sebelum pengerjaan dimulai.
  4. **Pelayanan Berkualitas:** Menjaga kebersihan area ruangan selama dan sesudah pencucian.
  5. **Peralatan Lengkap & Modern:** Menggunakan jet cleaner bertekanan terukur dan alat ukur freon akurat.
  6. **Garansi Pengerjaan:** Jaminan kepuasan jika terjadi kendala pasca-servis.
* **Alur Pemesanan 4 Langkah (Horizontal Stepper):**
  `1. Hubungi Kami (WA)` $\rightarrow$ `2. Atur Jadwal` $\rightarrow$ `3. Tim Kami Datang` $\rightarrow$ `4. AC Siap & Pembayaran`

### Section 7: Metode Pembayaran & FAQ
* **Metode Pembayaran:** Menampilkan kartu/badge metode pembayaran yang diterima setelah pekerjaan selesai: **Tunai (Cash)**, **Transfer Bank**, dan **QRIS**.
* **FAQ (Accordion):**
  * *Berapa lama durasi pengerjaan cuci 1 unit AC?*
  * *Apakah setiap cuci AC harus sekalian tambah freon?*
  * *Apakah harga material sudah termasuk dalam jasa pasang?*
  * *Bagaimana cara klaim garansi jika AC kembali menetes air?*

### Section 8: Footer, Kontak & Floating WhatsApp
* **Layout:** Background Dark Navy (`#0A192F`) mengadaptasi footer referensi dengan watermark teks besar `COOLSPACE` di bagian paling bawah.
* **Konten:** Logo Coolspace, alamat operasional (`Jl. Telaga Golf belakang`), tombol klik langsung ke **WhatsApp (`+62 898-5044-167`)** dan **Instagram (`@coolspace_id`)**, serta daftar area layanan untuk optimasi SEO lokal.
* **Floating Widget:** Tombol WhatsApp melayang di pojok kanan bawah layar.