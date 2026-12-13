export interface PackageItem {
  id: string;
  name: string;
  price: string;
  unit: string;
  durationBadge: string;
  highlightBadge?: string;
  isPopular?: boolean;
  description: string;
  features: string[];
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  iconName: "droplets" | "wrench" | "gauge" | "shield-check";
}

export interface ServicePriceRow {
  no: number;
  name: string;
  unit: string;
  price: string;
}

export interface MaterialPriceRow {
  name: string;
  spec: string;
  unit: string;
  price: string;
}

export interface ValuePropItem {
  title: string;
  description: string;
  iconName:
    | "award"
    | "clock"
    | "receipt"
    | "sparkles"
    | "wrench"
    | "shield-check";
}

export interface BookingStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BRAND_INFO = {
  name: "Coolspace",
  tagline: "Keep It Cool, Live Better",
  secondaryTagline: "Cool Better Life",
  address: "Jl. Telaga Golf belakang, Depok & sekitarnya",
  whatsappPrimaryDisplay: "+62 898-5044-167",
  whatsappPrimaryNumber: "628985044167",
  whatsappSecondaryDisplay: "+62 858-8845-1894",
  whatsappSecondaryNumber: "6285888451894",
  instagramHandle: "@coolspace_id",
  instagramUrl: "https://instagram.com/coolspace_id",
  operatingHours: "Senin – Minggu, 08.00 – 20.00 WIB",
};

export const SERVICE_AREAS = [
  "Cinere",
  "Meruyung",
  "Gandul",
  "Sawangan",
  "Pancoran Mas",
  "Beji",
  "Kukusan",
  "Margonda",
  "Bojongsari",
  "Sukmajaya",
  "Pondok Labu",
  "Cirendeu",
];

export const PACKAGES: PackageItem[] = [
  {
    id: "basic-cleaning",
    name: "Basic Cleaning",
    price: "Rp 80.000",
    unit: "/ unit",
    durationBadge: "45 – 60 Menit",
    description: "Pembersihan rutin agar AC kembali sejuk, bersih, dan hemat listrik.",
    features: [
      "Pembersihan filter & casing indoor",
      "Pembersihan evaporator & unit outdoor",
      "Pengecekan saluran pembuangan air",
    ],
  },
  {
    id: "full-maintenance",
    name: "Full Maintenance",
    price: "Rp 350.000",
    unit: "/ unit",
    durationBadge: "All-In Service",
    highlightBadge: "Paling Populer",
    isPopular: true,
    description: "Perawatan menyeluruh + cek kelistrikan dan pengisian/penambahan freon.",
    features: [
      "Cleaning lengkap (indoor & outdoor)",
      "Pemeriksaan sistem kelistrikan",
      "Cek tekanan freon",
      "Pengisian/penambahan freon",
    ],
  },
  {
    id: "premium-care",
    name: "Premium Care",
    price: "Rp 485.000",
    unit: "/ unit",
    durationBadge: "Paket Lengkap",
    description: "Solusi total termasuk bongkar pasang/pemindahan unit dan isi ulang freon.",
    features: [
      "Full maintenance lengkap",
      "Pengisian refrigerant (isi ulang)",
      "Jasa pemindahan / bongkar pasang AC",
    ],
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "cleaning-ac",
    title: "Cleaning AC Split",
    description: "Cuci rutin agar udara kembali dingin dan bebas debu.",
    image: "/images/service-cleaning.webp",
    imageAlt: "Teknisi Coolspace melakukan pencucian AC split indoor dengan jet cleaner dan cover pelindung",
    iconName: "droplets",
  },
  {
    id: "maintenance-ac",
    title: "Maintenance AC",
    description: "Pengecekan menyeluruh komponen mesin dan kelistrikan.",
    image: "/images/service-maintenance.webp",
    imageAlt: "Teknisi Coolspace memeriksa komponen kelistrikan dan mesin AC menggunakan alat ukur digital",
    iconName: "wrench",
  },
  {
    id: "pengisian-refrigerant",
    title: "Pengisian Refrigerant",
    description: "Tambah maupun isi ulang freon sesuai standar tekanan.",
    image: "/images/service-refrigerant.webp",
    imageAlt: "Teknisi Coolspace mengukur dan mengisi tekanan freon unit outdoor AC dengan manifold gauge",
    iconName: "gauge",
  },
  {
    id: "repair-troubleshooting",
    title: "Repair & Troubleshooting",
    description: "Penanganan AC bocor air, tidak dingin, atau mati total.",
    image: "/images/service-repair.webp",
    imageAlt: "Teknisi Coolspace menangani perbaikan AC bocor air, modul kelistrikan, dan troubleshooting",
    iconName: "shield-check",
  },
];

export const SERVICE_PRICELIST: ServicePriceRow[] = [
  { no: 1, name: "Cuci AC", unit: "Per Unit", price: "Rp 80.000" },
  { no: 2, name: "Jasa Bongkar AC", unit: "Per Unit", price: "Rp 150.000" },
  { no: 3, name: "Penambahan Freon", unit: "1 Unit", price: "Rp 275.000" },
  { no: 4, name: "Jasa Pasang AC", unit: "Per Unit", price: "Rp 300.000" },
  { no: 5, name: "Pengisian Ulang Freon", unit: "1 Unit", price: "Rp 340.000" },
];

export const MATERIAL_PRICELIST: MaterialPriceRow[] = [
  {
    name: "Pipa Standar Minimal 3M",
    spec: "Hoda (0,8mm) / Denpo (0,8mm)",
    unit: "Per 1M",
    price: "Rp 85.000 – 150.000",
  },
  {
    name: "Bracket Outdoor",
    spec: "Hoda / Standar",
    unit: "Sepasang",
    price: "Rp 40.000 – 60.000",
  },
  {
    name: "Steker + Stop Kontak",
    spec: "Broco / BrightG",
    unit: "Sepasang",
    price: "Rp 50.000 – 70.000",
  },
  {
    name: "Kabel Instalasi",
    spec: "Eterna / Standar",
    unit: "Per 1M",
    price: "Rp 10.000 – 20.000",
  },
];

export const PRICELIST_DISCLAIMER =
  "Harga di atas adalah harga jasa. Harga material mengikuti toko offline dengan kualitas yang sesuai merk dan tidak mengurangi kualitas jasa kami; harga dapat berubah sewaktu-waktu mengikuti standar minimal pasar pendingin.";

export const VALUE_PROPS: ValuePropItem[] = [
  {
    title: "100% Teknisi Profesional",
    description: "Dikerjakan oleh teknisi berpengalaman dengan standar SOP rapi.",
    iconName: "award",
  },
  {
    title: "Cepat & Tepat Waktu",
    description: "Penjadwalan fleksibel dan respons cepat ke lokasi Anda.",
    iconName: "clock",
  },
  {
    title: "Harga Transparan",
    description: "Sesuai pricelist resmi, dikonfirmasi sebelum pengerjaan dimulai.",
    iconName: "receipt",
  },
  {
    title: "Pelayanan Berkualitas",
    description: "Menjaga kebersihan area ruangan selama dan sesudah pencucian.",
    iconName: "sparkles",
  },
  {
    title: "Peralatan Lengkap & Modern",
    description: "Menggunakan jet cleaner bertekanan terukur dan alat ukur freon akurat.",
    iconName: "wrench",
  },
  {
    title: "Garansi Pengerjaan",
    description: "Jaminan kepuasan jika terjadi kendala pasca-servis.",
    iconName: "shield-check",
  },
];

export const BOOKING_STEPS: BookingStep[] = [
  {
    step: "01",
    title: "Hubungi Kami (WA)",
    description: "Pilih layanan atau isi form singkat untuk terhubung langsung via WhatsApp.",
  },
  {
    step: "02",
    title: "Atur Jadwal",
    description: "Tentukan hari, jam kedatangan, dan konfirmasi estimasi biaya secara transparan.",
  },
  {
    step: "03",
    title: "Tim Kami Datang",
    description: "Teknisi tiba tepat waktu dengan peralatan lengkap dan menjaga kebersihan ruangan.",
  },
  {
    step: "04",
    title: "AC Siap & Pembayaran",
    description: "Cek hasil dingin & kerapian bersama, lalu bayar via Cash, Transfer, atau QRIS.",
  },
];

export const PAYMENT_METHODS = [
  {
    name: "Tunai (Cash)",
    detail: "Bayar langsung di tempat setelah AC selesai dicek dan dingin optimal.",
  },
  {
    name: "Transfer Bank",
    detail: "Transfer mudah ke rekening resmi setelah pekerjaan tuntas.",
  },
  {
    name: "QRIS",
    detail: "Scan praktis dari berbagai e-wallet & mobile banking.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Berapa lama durasi pengerjaan cuci 1 unit AC?",
    answer:
      "Rata-rata pengerjaan cuci 1 unit AC split memakan waktu sekitar 45–60 menit, mencakup pembersihan filter, evaporator, blower indoor, unit outdoor, serta pembersihan saluran pembuangan air.",
  },
  {
    question: "Apakah setiap cuci AC harus sekalian tambah freon?",
    answer:
      "Tidak selalu. Pada sistem AC yang normal dan tidak ada kebocoran pipa, freon tidak habis hanya karena pemakaian. Teknisi Coolspace akan mengukur tekanan terlebih dahulu menggunakan manifold gauge dan hanya menyarankan penambahan/isi ulang jika tekanan memang di bawah standar.",
  },
  {
    question: "Apakah harga material sudah termasuk dalam jasa pasang?",
    answer:
      "Harga Rp 300.000 pada pricelist adalah tarif jasa pemasangan unit AC. Kebutuhan material seperti pipa refrigerant, bracket outdoor, kabel instalasi, maupun stop kontak dihitung sesuai pemakaian aktual di lapangan dan dikonfirmasi sebelum pemasangan dilakukan.",
  },
  {
    question: "Bagaimana cara klaim garansi jika AC kembali menetes air?",
    answer:
      "Cukup hubungi tim kami lewat WhatsApp di +62 898-5044-167 atau +62 858-8845-1894 dengan menyertakan informasi lokasi dan waktu pengerjaan sebelumnya. Teknisi kami akan menjadwalkan pengecekan ulang sesuai garansi pengerjaan.",
  },
];
