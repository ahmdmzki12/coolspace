# Design System & Visual Guidelines — Coolspace

Dokumen ini mendefinisikan penerapan sistem desain dari referensi *layout* (Aventra Travel) yang ditransformasikan sepenuhnya menggunakan identitas visual, logo, dan *color palette* brand **Coolspace**.

---

## 1. Brand Color Palette

Palet warna diambil langsung dari aset logo resmi (`COOLSPACE Service & Perawatan AC`) dan materi promosi brand:

| Token | Nama Warna | Hex Code | Penggunaan Utama |
| :--- | :--- | :--- | :--- |
| `--color-navy-900` | **Deep Space Navy** | `#0B2249` | Warna teks utama pada logo, background Footer, teks heading utama di atas latar terang. |
| `--color-blue-700` | **Coolspace Royal Blue** | `#004AAD` | Warna dominan header pricelist, aksen gradien Hero, border tabel, dan ikon utama. |
| `--color-blue-500` | **Fresh Air Blue** | `#2563EB` | Aksen gelombang udara pada logo, tombol sekunder, dan badge kategori. |
| `--color-blue-100` | **Ice Frost Tint** | `#EEF4FF` | Latar belakang kartu informasi (*Surface Card*), baris selang-seling tabel pricelist, dan badge lembut. |
| `--color-yellow-400` | **Spark Accent Yellow** | `#FACC15` | Warna kontras tinggi untuk tombol CTA utama (*Booking Sekarang*), badge *Paling Populer*, dan highlight kata kunci. |
| `--color-yellow-500` | **Warm Gold Hover** | `#EAB308` | State `:hover` untuk tombol CTA kuning. |
| `--color-neutral-50` | **Pure Clean White** | `#F8FAFC` / `#FFFFFF` | Latar belakang utama halaman untuk menjaga kesan bersih, sejuk, dan luas. |
| `--color-slate-600` | **Muted Text Slate** | `#475569` | Teks deskripsi paragraf, catatan kaki, dan label sekunder. |

---

## 2. Typography

Menggunakan kombinasi huruf sans-serif geometris yang tegas dan modern agar selaras dengan tipografi pada logo Coolspace:

* **Font Family Utama (Headings & Logo):** `Plus Jakarta Sans` atau `Montserrat` (Bold / ExtraBold)
* **Font Family Sekunder (Body & Tabel Harga):** `Inter` atau `Plus Jakarta Sans` (Regular / Medium / SemiBold)
* **Skala Tipografi:**
  * **Hero Title (`H1`):** `48px` – `56px` (Desktop) / `32px` (Mobile), `font-weight: 800`, `line-height: 1.15`, `letter-spacing: -0.02em`.
  * **Section Title (`H2`):** `32px` – `36px` (Desktop) / `24px` (Mobile), `font-weight: 700`, warna `#0B2249`.
  * **Card & Package Title (`H3`):** `20px` – `22px`, `font-weight: 700`.
  * **Price Display:** `28px` – `32px`, `font-weight: 800`, `font-variant-numeric: tabular-nums` (agar angka sejajar rapi).
  * **Body Text:** `15px` – `16px`, `line-height: 1.6`, warna `#475569`.

---

## 3. Adaptasi Komponen UI dari Referensi

### A. Navbar & Hero Banner
* **Referensi:** Bilah navigasi transparan gelap di atas foto full-width dengan kolom pencarian putih melayang di bagian bawah teks hero.
* **Adaptasi Coolspace:**
  * Gunakan **Gradient Overlay** dari `#0B2249` (90% opacity di sisi kiri) menuju transparan di sisi kanan agar teks putih dan aksen kuning `#FACC15` terlihat tajam di atas foto teknisi AC berseragam biru Coolspace.
  * **Quick-Booking Bar** menggunakan kontainer putih (`#FFFFFF`) dengan `border-radius: 9999px` (desktop) atau `20px` (mobile), bayangan lembut (`0 20px 25px -5px rgba(11, 34, 73, 0.15)`), dan tombol submit berwarna kuning `#FACC15` dengan teks `#0B2249` tebal.

### B. Kartu Paket Layanan (3-Column Pricing Cards)
* **Referensi:** 3 kartu dengan sudut membulat (`rounded-2xl`), foto/header di bagian atas, rincian harga di tengah, dan badge hijau diskon.
* **Adaptasi Coolspace:**
  * **Kartu Standar (Basic & Premium):** Background `#FFFFFF`, border `1px solid #E2E8F0`, header label berwarna `#DBEAFE` dengan teks `#0B2249`.
  * **Kartu Unggulan (Full Maintenance):** Border `2px solid #FACC15`, header berwarna `#0B2249` dengan teks `#FFFFFF`, serta *floating pill badge* di tengah atas bertuliskan **"Paling Populer"** berwarna `#FACC15`.

### C. Bento Grid Layanan (2x2 Photo Cards)
* **Referensi:** Grid 2x2 dengan rasio aspek persegi panjang melebar (`16:10`), sudut membulat `20px`, dan gradien gelap di bagian bawah foto untuk judul kategori.
* **Adaptasi Coolspace:**
  * Menggunakan foto dokumentasi pengerjaan AC beresolusi tinggi dengan overlay gradien biru tua (`linear-gradient(to top, rgba(11, 34, 73, 0.88), transparent 60%)`).
  * Tambahkan ikon bulat kecil berwarna `#2563EB` dengan garis tepi putih di atas judul masing-masing layanan.

### D. Tabel Pricelist & Metode Pembayaran
* Mengadopsi gaya bersih dari dokumen *Pricelist Jasa Coolspace*:
  * Header tabel menggunakan latar `#004AAD` dengan teks putih (`#FFFFFF`) dan sudut atas membulat (`rounded-t-xl`).
  * Baris tabel menggunakan pola zebra lembut antara `#FFFFFF` dan `#EEF4FF` agar mudah dipindai mata di layar smartphone.
  * Bagian **Metode Pembayaran** & **Catatan** ditampilkan dalam dua kotak berdampingan berlatar `#EEF4FF` dengan sudut membulat `16px`, sementara kotak informasi pemesanan WhatsApp menggunakan blok solid `#004AAD` berteks putih kontras.

### E. Footer Brand Watermark
* Mengadaptasi gaya footer gelap pada bagian paling bawah referensi:
  * Latar belakang `#0B2249` dengan garis pemisah halus (`rgba(255, 255, 255, 0.1)`).
  * Di bagian paling dasar footer, tampilkan teks raksasa `COOLSPACE` membentang selebar layar dengan opacity rendah (`rgba(255, 255, 255, 0.06)`) sebagai identitas visual penutup yang modern.

---

## 4. Aturan Penggunaan Logo & Ikonografi
* **Logo:** Gunakan logo heksagon rumah-salju-angin di atas latar putih/terang; untuk latar gelap (Navbar & Footer), gunakan versi monogram putih dengan teks `COOL` (putih) dan `SPACE` (`#FACC15`).
* **Ikon:** Menggunakan set ikon garis bersih seperti **Lucide Icons** dengan ketebalan stroke `2px` agar konsisten dengan garis geometris pada logo Coolspace.