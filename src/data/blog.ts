export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  category: string;
  readTime: string;
  publishedAt: string;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  sections: BlogSection[];
}

export const SITE_URL = (
  import.meta.env.PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  "https://coolspace.my.id"
).replace(/\/+$/, "");

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "cuci-ac-depok-rutin-agar-dingin-hemat-listrik",
    title:
      "Cuci AC Depok: Seberapa Sering AC Harus Dicuci agar Tetap Dingin & Hemat Listrik?",
    metaTitle:
      "Cuci AC Depok Rutin Mulai Rp 80rb — Jadwal & Manfaatnya | Coolspace",
    metaDescription:
      "Panduan jadwal cuci AC rutin di Depok agar udara tetap sejuk, bebas debu, anti bocor air, dan tagihan listrik lebih hemat. Tarif cuci AC transparan Rp 80.000/unit.",
    keywords: [
      "cuci ac",
      "cuci ac depok",
      "jasa cuci ac",
      "harga cuci ac depok",
      "perawatan ac rumah",
    ],
    category: "Cuci AC",
    readTime: "4 mnt baca",
    publishedAt: "2026-12-10",
    coverImage: "/images/service-cleaning.webp",
    coverAlt:
      "Teknisi Coolspace mencuci unit AC split dengan cover pelindung anti-bocor di Depok",
    excerpt:
      "Debu yang menumpuk di filter dan evaporator membuat kerja kompresor lebih berat. Ketahui jadwal cuci AC ideal untuk hunian maupun kantor di area Depok.",
    sections: [
      {
        heading: "Mengapa Cuci AC Rutin Sangat Penting?",
        paragraphs: [
          "Di wilayah tropis yang padat aktivitas seperti Depok, unit indoor AC menyaring debu halus, bulu hewan, dan kelembapan setiap hari. Ketika kisi-kisi evaporator tertutup kotoran, aliran udara terhambat sehingga ruangan terasa lama dingin meskipun suhu remote sudah diturunkan ke 16°C.",
          "Kondisi ini memaksa kompresor bekerja terus-menerus pada beban puncak. Akibatnya konsumsi daya listrik melonjak dan risiko penumpukan lendir pada talang pembuangan air semakin tinggi.",
        ],
      },
      {
        heading: "Jadwal Ideal Cuci AC Berdasarkan Pemakaian",
        paragraphs: [
          "Frekuensi cuci AC tidak harus sama untuk setiap ruangan. Gunakan patokan praktis berikut agar performa pendinginan selalu optimal:",
        ],
        bullets: [
          "Kamar tidur rumah atau apartemen (pemakaian malam): cuci rutin setiap 3 bulan sekali.",
          "Ruang keluarga atau ruang kerja WFH (pemakaian harian 8–12 jam): cuci rutin setiap 2–3 bulan sekali.",
          "Kantor, ruko, atau kamar pinggir jalan raya berdebu: disarankan setiap 1,5–2 bulan sekali.",
        ],
      },
      {
        heading: "Apa Saja yang Dikerjakan Saat Cuci AC Coolspace?",
        paragraphs: [
          "Dengan tarif Rp 80.000 per unit pada paket Basic Cleaning, teknisi Coolspace melakukan pembersihan menyeluruh menggunakan jet cleaner bertekanan terukur dan plastik cover pelindung agar dinding serta lantai ruangan tetap bersih:",
        ],
        bullets: [
          "Pembersihan filter udara, kisi swing, dan casing unit indoor.",
          "Penyemprotan evaporator dan blower indoor hingga bebas debu & lumut.",
          "Pembilasan saluran drainase agar air kondensasi lancar dan tidak menetes.",
          "Pencucian unit outdoor (kondensor) untuk menjaga pelepasan panas tetap maksimal.",
        ],
      },
    ],
  },
  {
    slug: "tips-memilih-service-ac-terdekat-terpercaya",
    title:
      "Cara Memilih Service AC Terdekat yang Terpercaya & Harga Transparan",
    metaTitle:
      "Tips Memilih Service AC Terdekat yang Rapi & Transparan | Coolspace",
    metaDescription:
      "Jangan asal pilih tukang AC! Simak 5 ciri jasa service AC terdekat yang profesional, transparan biaya di awal, lengkap alat ukur freon, dan bergaransi.",
    keywords: [
      "service ac terdekat",
      "jasa service ac terdekat",
      "tukang ac terdekat",
      "service ac terpercaya",
      "cuci ac terdekat",
    ],
    category: "Tips Perawatan",
    readTime: "4 mnt baca",
    publishedAt: "2026-12-08",
    coverImage: "/images/service-maintenance.webp",
    coverAlt:
      "Teknisi Coolspace mengecek arus listrik dan komponen mesin AC dengan clamp meter digital",
    excerpt:
      "Banyak pemilik rumah khawatir soal biaya tambahan mendadak saat memanggil teknisi. Ini 5 indikator penting memilih layanan service AC terdekat yang aman.",
    sections: [
      {
        heading: "1. Daftar Harga Jasa Jelas Sebelum Teknisi Datang",
        paragraphs: [
          "Penyedia jasa service AC terdekat yang profesional selalu mencantumkan tarif dasar secara terbuka—mulai dari cuci AC, bongkar pasang, hingga penambahan freon. Jika ada kebutuhan penggantian material atau sparepart di lapangan, teknisi wajib mengonfirmasi estimasi biaya terlebih dahulu sebelum mengerjakan.",
        ],
      },
      {
        heading: "2. Tidak Langsung Menawarkan Isi Freon Tanpa Pengukuran",
        paragraphs: [
          "Salah satu keluhan paling umum adalah anggapan bahwa setiap cuci AC harus sekalian tambah freon. Pada sistem AC yang sehat dan rapat, refrigerant bersirkulasi dalam jalur tertutup sehingga tidak habis hanya karena pemakaian normal.",
          "Teknisi terpercaya selalu memeriksa tekanan pipa menggunakan manifold gauge serta mengecek ampere kompresor dengan clamp meter sebelum menyimpulkan apakah unit kekurangan freon.",
        ],
      },
      {
        heading: "3. Menjaga Kebersihan Area Ruangan & Punya Garansi",
        paragraphs: [
          "Pastikan teknisi membawa peralatan lengkap, mulai dari cover pelindung anti-tumpah, terpal alas kerja, hingga vacuum/blower bila diperlukan. Selain itu, pilih layanan yang memberikan garansi pengerjaan serta metode pembayaran fleksibel setelah unit selesai diuji dingin (Tunai, Transfer Bank, atau QRIS).",
        ],
      },
    ],
  },
  {
    slug: "panduan-service-ac-di-depok-perawatan-dan-freon",
    title:
      "Panduan Lengkap Service AC di Depok: Cuci, Maintenance & Kapan Harus Isi Freon",
    metaTitle:
      "Service AC di Depok: Panduan Cuci, Maintenance & Isi Freon | Coolspace",
    metaDescription:
      "Cari service AC di Depok? Pahami perbedaan Cuci AC (Rp 80rb), Full Maintenance (Rp 350rb), Tambah Freon (Rp 275rb), dan Isi Ulang Freon (Rp 340rb).",
    keywords: [
      "service ac di depok",
      "service ac depok",
      "isi freon ac depok",
      "maintenance ac depok",
      "bongkar pasang ac depok",
    ],
    category: "Panduan Service",
    readTime: "5 mnt baca",
    publishedAt: "2026-12-05",
    coverImage: "/images/service-refrigerant.webp",
    coverAlt:
      "Teknisi Coolspace menghubungkan manifold gauge untuk pengecekan tekanan freon unit outdoor AC",
    excerpt:
      "Bingung memilih antara cuci AC biasa, paket Full Maintenance, atau isi ulang freon? Simak panduan lengkap layanan service AC di Depok untuk berbagai keluhan.",
    sections: [
      {
        heading: "Membedakan Kebutuhan Cuci AC vs Full Maintenance",
        paragraphs: [
          "Saat mencari jasa service AC di Depok—baik untuk area Cinere, Beji, Sawangan, Pancoran Mas, hingga Margonda—langkah pertama adalah mengenali kondisi unit Anda:",
        ],
        bullets: [
          "Basic Cleaning (Rp 80.000/unit): Cocok untuk perawatan berkala ketika AC masih dingin namun hembusan angin mulai melemah atau berdebu.",
          "Full Maintenance (Rp 350.000/unit): Cocok bila AC sudah lama tidak diservis, kurang dingin, atau butuh pemeriksaan kelistrikan sekaligus pengecekan & penambahan freon.",
          "Premium Care (Rp 485.000/unit): Solusi lengkap termasuk full maintenance, pengisian ulang refrigerant, dan jasa pemindahan atau bongkar pasang unit.",
        ],
      },
      {
        heading: "Perbedaan Penambahan Freon dan Pengisian Ulang Freon",
        paragraphs: [
          "Penambahan freon (Rp 275.000) dilakukan ketika tekanan refrigerant berkurang sebagian akibat rembesan ringan setelah sambungan diperiksa. Sementara pengisian ulang freon (Rp 340.000) dibutuhkan apabila tekanan benar-benar kosong atau setelah perbaikan kebocoran serta proses vakum pipa.",
        ],
      },
      {
        heading: "Cakupan Area Layanan Coolspace di Depok & Sekitarnya",
        paragraphs: [
          "Tim teknisi Coolspace melayani panggilan rumah tinggal, kos, apartemen, ruko, dan perkantoran di Cinere, Meruyung, Gandul, Sawangan, Pancoran Mas, Beji, Kukusan, Margonda, Bojongsari, Sukmajaya, Cipayung, Pondok Labu, dan Cirendeu dengan sistem penjadwalan cepat via WhatsApp.",
        ],
      },
    ],
  },
  {
    slug: "penyebab-ac-tidak-dingin-dan-bocor-air",
    title:
      "5 Penyebab AC Tidak Dingin & Bocor Air di Rumah (Plus Cara Mengatasinya)",
    metaTitle:
      "5 Penyebab AC Tidak Dingin & Bocor Air + Solusinya | Coolspace",
    metaDescription:
      "AC di rumah menetes air atau hanya keluar angin biasa? Kenali 5 penyebab utama AC tidak dingin dan bocor air sebelum memanggil teknisi service AC.",
    keywords: [
      "ac tidak dingin",
      "ac bocor air",
      "perbaikan ac depok",
      "ac menetes air",
      "service ac depok",
    ],
    category: "Troubleshooting",
    readTime: "4 mnt baca",
    publishedAt: "2026-12-01",
    coverImage: "/images/service-repair.webp",
    coverAlt:
      "Teknisi Coolspace memperbaiki saluran drainase dan modul PCB unit AC indoor",
    excerpt:
      "AC meneteskan air ke lantai atau tiba-tiba tidak dingin? Sebelum komponen kompresor rusak lebih parah, kenali lima penyebab yang paling sering terjadi.",
    sections: [
      {
        heading: "1. Saluran Pembuangan Air Tersumbat Lendir",
        paragraphs: [
          "Penyebab paling sering dari AC indoor bocor air adalah penumpukan debu yang bercampur embun hingga membentuk lendir di selang drainase. Penyemprotan saluran drainase saat cuci AC rutin umumnya langsung mengatasi masalah ini.",
        ],
      },
      {
        heading: "2. Evaporator Membeku Akibat Kotor atau Kurang Freon",
        paragraphs: [
          "Jika bunga es muncul di kisi-kisi evaporator, aliran udara dingin terblokir dan saat es mencair air akan meluber ke luar talang. Hal ini bisa dipicu evaporator yang sangat kotor, putaran fan blower melemah, atau tekanan freon turun akibat kebocoran pipa.",
        ],
      },
      {
        heading: "3. Kapasitor Outdoor Lemah atau Unit Outdoor Terhalang",
        paragraphs: [
          "Ketika kipas atau kompresor di unit outdoor gagal berputar normal, unit indoor hanya meniupkan angin ruangan tanpa rasa sejuk. Pemeriksaan arus listrik dan kapasitor dengan alat ukur memastikan komponen yang bermasalah diganti tepat sasaran tanpa tebak-tebakan.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
