export type ServiceCategory = 'semua' | 'web' | 'kreatif' | 'video-iklan';

export interface ServicePillar {
  id: string;
  number: string;
  category: Exclude<ServiceCategory, 'semua'>;
  categoryLabel: string;
  title: string;
  summary: string;
  deliverables: string[];
  turnaround: string;
}

export type PricingCategory = 'web' | 'poster' | 'konten' | 'paket';

export interface PricingCategoryMeta {
  id: PricingCategory;
  label: string;
  shortLabel: string;
  heading: string;
  subtitle: string;
}

export interface PricingPackage {
  id: string;
  category: PricingCategory;
  name: string;
  price: string;
  priceAmount: number;
  billingCycle: string;
  highlighted?: boolean;
  highlightLabel?: string;
  description: string;
  features: string[];
  ctaLabel: string;
  defaultServices: string[];
  defaultBudget: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PortalDeliverable {
  id: string;
  day: string;
  title: string;
  channel: string;
  status: 'selesai' | 'menunggu-persetujuan' | 'dijadwalkan';
  assetType: 'Desain Poster' | 'Video Pendek' | 'Situs Web' | 'Laporan Iklan';
  assetRef: string;
  previewNote: string;
  approvedAt?: string;
}

export const WHATSAPP_NUMBER = '6287749040407';
export const WHATSAPP_DISPLAY = '+62 877-4904-0407';

export const HERO_METRICS = [
  {
    value: '42+',
    label: 'UMKM Aktif',
    detail: 'Kami mendampingi usaha kuliner, fesyen, dan kecantikan.',
  },
  {
    value: '3 Hari',
    label: 'Evaluasi Iklan',
    detail: 'Tim kami meninjau performa iklan setiap tiga hari kerja.',
  },
  {
    value: '4 Pilar',
    label: 'Layanan Terpadu',
    detail: 'Satu tim menangani seluruh kebutuhan promosi digital Anda.',
  },
  {
    value: 'Rp 1,2 Jt',
    label: 'Paket Situs Web',
    detail: 'Harga sudah mencakup pendaftaran domain dan hosting aman.',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'web-hosting',
    number: '01.',
    category: 'web',
    categoryLabel: 'Situs Web dan Infrastruktur',
    title: 'Pembuatan Situs Web dan Hosting',
    summary:
      'Tim kami membangun halaman penjualan dan profil perusahaan yang cepat serta aman agar setiap pengunjung lebih yakin membeli produk Anda.',
    deliverables: [
      'Kami merancang tampilan situs yang nyaman dibuka melalui ponsel.',
      'Kami mendaftarkan domain resmi dan memasang sertifikat keamanan SSL.',
      'Kami menghubungkan tombol pemesanan langsung ke nomor WhatsApp usaha Anda.',
    ],
    turnaround: 'Selesai dalam 7 hingga 10 hari kerja',
  },
  {
    id: 'visual-branding',
    number: '02.',
    category: 'kreatif',
    categoryLabel: 'Kreatif dan Identitas Visual',
    title: 'Desain Poster dan Identitas Visual',
    summary:
      'Desainer kami menciptakan materi promosi yang rapi, segar, dan seragam agar merek lokal Anda langsung terlihat tepercaya di mata calon pembeli.',
    deliverables: [
      'Kami menyusun poster promosi kampanye serta katalog produk unggulan.',
      'Kami menata tampilan beranda Instagram agar selaras dan mudah dikenali.',
      'Kami menetapkan panduan warna dan tipografi khusus bagi usaha Anda.',
    ],
    turnaround: 'Draf pertama siap dalam 48 jam kerja',
  },
  {
    id: 'video-promosi',
    number: '03.',
    category: 'video-iklan',
    categoryLabel: 'Video dan Iklan Digital',
    title: 'Video Promosi Reels dan TikTok',
    summary:
      'Tim produksi kami mengolah video pendek berdurasi 15 hingga 45 detik yang mengikuti selera penonton masa kini agar produk Anda mudah diingat.',
    deliverables: [
      'Kami menulis naskah pembuka yang langsung menarik perhatian pada detik awal.',
      'Kami menyunting video dengan takarir jelas serta penyelarasan warna yang rapi.',
      'Kami menyiapkan format video vertikal yang siap tayang di Reels dan TikTok.',
    ],
    turnaround: 'Produksi selesai dalam 3 hingga 4 hari kerja',
  },
  {
    id: 'medsos-iklan',
    number: '04.',
    category: 'video-iklan',
    categoryLabel: 'Video dan Iklan Digital',
    title: 'Pengelolaan Media Sosial dan Iklan Digital',
    summary:
      'Tim kami mengelola jadwal unggahan harian sekaligus mengoptimalkan iklan Meta Ads dan TikTok Ads berdasarkan data nyata agar biaya promosi tetap hemat.',
    deliverables: [
      'Kami menyusun jadwal konten serta memetakan karakter calon pembeli Anda.',
      'Kami mengevaluasi hasil iklan setiap tiga hari kerja secara konsisten.',
      'Kami menyajikan laporan hasil investasi iklan beserta saran perbaikan bulan berikutnya.',
    ],
    turnaround: 'Evaluasi rutin setiap 3 hari kerja',
  },
];

export const HERO_SHOWCASE_IMAGE = {
  src: '/src/assets/images/apple_hero_workspace_1797686589989.jpg',
  alt: 'Laptop aluminium hitam ruang dan ponsel pintar modern di atas latar studio gelap HABER MEDIA',
};

export const STUDIO_DESK_IMAGE = {
  src: '/src/assets/images/apple_studio_camera_desk_1797686589903.jpg',
  alt: 'Meja penyuntingan video dan layar produksi kreatif HABER MEDIA bernuansa gelap minimalis',
};

export const STUDIO_PRODUCTION_IMAGE = {
  src: '/src/assets/images/studio_production_reel_1797584937319.jpg',
  alt: 'Tim produksi kreatif HABER MEDIA sedang menyiapkan perekaman video komersial untuk produk UMKM',
};

export function formatRupiah(amount: number): string {
  return `Rp ${new Intl.NumberFormat('id-ID').format(amount)}`;
}

export const PRICING_CATEGORIES: PricingCategoryMeta[] = [
  {
    id: 'web',
    label: 'Website',
    shortLabel: 'Web',
    heading: 'Harga Pembuatan Website',
    subtitle:
      'Satu kali pembayaran tanpa biaya bulanan agensi. Seluruh opsi sudah mencakup tampilan responsif di ponsel dan tombol pesan WhatsApp.',
  },
  {
    id: 'poster',
    label: 'Desain Poster',
    shortLabel: 'Poster',
    heading: 'Harga Desain Poster dan Grafis',
    subtitle:
      'Anda dapat memesan desain satuan untuk promo cepat atau memilih paket hemat agar tampilan media sosial usaha selalu seragam.',
  },
  {
    id: 'konten',
    label: 'Konten',
    shortLabel: 'Konten',
    heading: 'Harga Konten Video dan Media Sosial',
    subtitle:
      'Mulai dari satu video pendek untuk mencoba reaksi audiens hingga pengelolaan konten bulanan yang konsisten.',
  },
  {
    id: 'paket',
    label: 'Paket Bundling',
    shortLabel: 'Paket',
    heading: 'Paket Hemat Gabungan',
    subtitle:
      'Pilihan paling praktis apabila Anda ingin menggabungkan desain poster, video pendek, dan pengelolaan iklan dalam satu biaya bulanan.',
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  // Kategori: Website
  {
    id: 'web-landing',
    category: 'web',
    name: 'Landing Page Usaha',
    price: 'Rp 1.200.000',
    priceAmount: 1200000,
    billingCycle: 'satu kali pembayaran',
    description:
      'Halaman penjualan tunggal yang ringkas dan fokus mengubah pengunjung menjadi pembeli melalui WhatsApp.',
    features: [
      'Satu halaman promosi panjang yang rapi dan nyaman dibuka di ponsel.',
      'Pendaftaran domain resmi serta pemasangan sertifikat keamanan SSL.',
      'Tombol pemesanan yang terhubung langsung ke WhatsApp usaha Anda.',
      'Maksimal dua kali revisi tampilan hingga halaman siap tayang.',
    ],
    ctaLabel: 'Pesan Landing Page Ini',
    defaultServices: ['Pembuatan Situs Web dan Hosting'],
    defaultBudget: 'Rp 1.200.000 (Landing Page Usaha)',
  },
  {
    id: 'web-profil',
    category: 'web',
    name: 'Website Profil Usaha',
    price: 'Rp 2.500.000',
    priceAmount: 2500000,
    billingCycle: 'satu kali pembayaran',
    highlighted: true,
    highlightLabel: 'Paling Diminati',
    description:
      'Situs resmi multi halaman agar perusahaan atau toko lokal Anda tampil tepercaya di mata pelanggan baru.',
    features: [
      'Hingga lima halaman lengkap meliputi Beranda, Tentang, Layanan, Galeri, dan Kontak.',
      'Domain resmi, hosting cepat selama satu tahun, dan sertifikat SSL aman.',
      'Penataan struktur pencarian dasar agar usaha mudah ditemukan di Google.',
      'Formulir pertanyaan serta tombol WhatsApp aktif di setiap halaman.',
    ],
    ctaLabel: 'Pesan Website Profil Ini',
    defaultServices: ['Pembuatan Situs Web dan Hosting'],
    defaultBudget: 'Rp 2.500.000 (Website Profil Usaha)',
  },
  {
    id: 'web-katalog',
    category: 'web',
    name: 'Website Katalog Online',
    price: 'Rp 4.200.000',
    priceAmount: 4200000,
    billingCycle: 'satu kali pembayaran',
    description:
      'Katalog produk rapi dengan fitur pilihan keranjang agar pelanggan dapat merinci pesanan sebelum menghubungi admin.',
    features: [
      'Halaman daftar produk dengan pembagian kategori serta pencarian cepat.',
      'Ringkasan pesanan keranjang otomatis dikirim langsung ke WhatsApp admin.',
      'Panduan singkat bagi tim Anda untuk memperbarui harga dan stok produk.',
      'Dukungan teknis dan perbaikan ringan selama 30 hari setelah tayang.',
    ],
    ctaLabel: 'Pesan Website Katalog Ini',
    defaultServices: ['Pembuatan Situs Web dan Hosting'],
    defaultBudget: 'Rp 4.200.000 (Website Katalog Online)',
  },

  // Kategori: Desain Poster
  {
    id: 'poster-satuan',
    category: 'poster',
    name: 'Poster Satuan',
    price: 'Rp 120.000',
    priceAmount: 120000,
    billingCycle: 'per desain',
    description:
      'Cocok untuk kebutuhan promo cepat, pengumuman acara, diskon akhir pekan, atau peluncuran satu menu baru.',
    features: [
      'Satu desain poster promosi dengan arahan visual sesuai warna merek Anda.',
      'Tersedia ukuran feed 4:5 serta ukuran story 9:16 siap unggah.',
      'Berkas resolusi tinggi format PNG dan JPG yang tajam di layar ponsel.',
      'Draf pertama selesai dalam 48 jam kerja termasuk dua kali revisi.',
    ],
    ctaLabel: 'Pesan Poster Satuan',
    defaultServices: ['Desain Poster dan Visual'],
    defaultBudget: 'Rp 120.000 (Poster Satuan)',
  },
  {
    id: 'poster-6',
    category: 'poster',
    name: 'Paket 6 Poster',
    price: 'Rp 600.000',
    priceAmount: 600000,
    billingCycle: 'hemat Rp 120.000 dari harga satuan',
    highlighted: true,
    highlightLabel: 'Paling Hemat',
    description:
      'Pilihan tepat bagi UMKM yang membutuhkan materi promosi rutin selama dua hingga tiga minggu ke depan.',
    features: [
      'Enam desain poster promosi produk dengan tampilan yang selaras.',
      'Penyesuaian rasio untuk unggahan Instagram Feed, Story, dan status WhatsApp.',
      'Gratis bantuan penyusunan kalimat penawaran singkat pada setiap desain.',
      'Prioritas pengerjaan bertahap agar Anda bisa langsung menayangkan materi.',
    ],
    ctaLabel: 'Pesan Paket 6 Poster',
    defaultServices: ['Desain Poster dan Visual'],
    defaultBudget: 'Rp 600.000 (Paket 6 Poster)',
  },
  {
    id: 'poster-12',
    category: 'poster',
    name: 'Paket 12 Poster',
    price: 'Rp 1.050.000',
    priceAmount: 1050000,
    billingCycle: 'hemat Rp 390.000 dari harga satuan',
    description:
      'Stok materi visual lengkap untuk mengisi kebutuhan kampanye satu bulan penuh tanpa repot mencari desainer berulang kali.',
    features: [
      'Dua belas desain poster meliputi katalog produk, promo, dan edukasi merek.',
      'Panduan penataan tampilan beranda Instagram agar terlihat rapi dan seragam.',
      'Maksimal tiga kali revisi untuk setiap desain sesuai masukan Anda.',
      'Tersedia berkas siap cetak ukuran A3 atau X-Banner apabila diperlukan.',
    ],
    ctaLabel: 'Pesan Paket 12 Poster',
    defaultServices: ['Desain Poster dan Visual'],
    defaultBudget: 'Rp 1.050.000 (Paket 12 Poster)',
  },

  // Kategori: Konten
  {
    id: 'konten-video-1',
    category: 'konten',
    name: 'Video Pendek Satuan',
    price: 'Rp 250.000',
    priceAmount: 250000,
    billingCycle: 'per video',
    description:
      'Satu video vertikal siap tayang untuk Reels atau TikTok agar produk Anda tampil dinamis dan menarik perhatian.',
    features: [
      'Durasi 15 hingga 45 detik hasil suntingan tajam dengan alur cepat.',
      'Naskah pembuka singkat agar penonton berhenti menggulir layar.',
      'Takarir teks jelas, penyesuaian warna, serta musik latar relevan.',
      'Selesai dalam tiga hari kerja termasuk dua kali revisi ringan.',
    ],
    ctaLabel: 'Pesan Video Satuan',
    defaultServices: ['Video Promosi Reels dan TikTok'],
    defaultBudget: 'Rp 250.000 (Video Pendek Satuan)',
  },
  {
    id: 'konten-video-4',
    category: 'konten',
    name: 'Paket 4 Video Konten',
    price: 'Rp 900.000',
    priceAmount: 900000,
    billingCycle: 'hemat Rp 100.000 dari harga satuan',
    highlighted: true,
    highlightLabel: 'Favorit UMKM',
    description:
      'Kombinasi empat video promosi bulanan agar akun Instagram dan TikTok usaha Anda selalu hidup setiap minggu.',
    features: [
      'Empat video pendek Reels dan TikTok dengan variasi sudut cerita.',
      'Panduan rekaman mandiri sederhana untuk mitra usaha di luar kota.',
      'Penulisan naskah pembuka serta rekomendasi waktu unggah terbaik.',
      'Dua kali revisi pada masing-masing video sebelum jadwal tayang.',
    ],
    ctaLabel: 'Pesan Paket 4 Video',
    defaultServices: ['Video Promosi Reels dan TikTok'],
    defaultBudget: 'Rp 900.000 (Paket 4 Video Konten)',
  },
  {
    id: 'konten-kelola',
    category: 'konten',
    name: 'Kelola Konten Bulanan',
    price: 'Rp 1.500.000',
    priceAmount: 1500000,
    billingCycle: 'setiap bulan',
    description:
      'Pendampingan konten harian penuh agar Anda cukup berfokus melayani pesanan tanpa memikirkan ide unggahan.',
    features: [
      'Delapan desain feed grafis dan empat video pendek setiap bulan.',
      'Penyusunan kalender konten, penulisan takarir, dan pilihan tagar.',
      'Persetujuan seluruh materi melalui Portal Klien sebelum ditayangkan.',
      'Laporan ringkasan jangkauan dan interaksi di setiap akhir bulan.',
    ],
    ctaLabel: 'Pesan Kelola Konten',
    defaultServices: ['Desain Poster dan Visual', 'Video Promosi Reels dan TikTok'],
    defaultBudget: 'Rp 1.500.000 setiap bulan',
  },

  // Kategori: Paket Bundling
  {
    id: 'paket-starter',
    category: 'paket',
    name: 'Paket Starter',
    price: 'Rp 1.500.000',
    priceAmount: 1500000,
    billingCycle: 'setiap bulan',
    description:
      'Paket awal untuk UMKM yang ingin merapikan tampilan konten desain dan video pendek dalam satu tagihan praktis.',
    features: [
      'Anda menerima 12 desain poster dan konten feed media sosial.',
      'Tim kami memproduksi 4 video promosi pendek untuk Reels dan TikTok.',
      'Kami menyusun kalender konten beserta naskah promosi yang memikat.',
      'Anda memperoleh laporan ringkasan performa setiap akhir bulan.',
    ],
    ctaLabel: 'Pilih Paket Starter',
    defaultServices: ['Desain Poster dan Visual', 'Video Promosi Reels dan TikTok'],
    defaultBudget: 'Rp 1.500.000 setiap bulan',
  },
  {
    id: 'paket-growth',
    category: 'paket',
    name: 'Paket Growth',
    price: 'Rp 2.500.000',
    priceAmount: 2500000,
    billingCycle: 'setiap bulan',
    highlighted: true,
    highlightLabel: 'Paling Diminati',
    description:
      'Paket lengkap untuk mendorong peningkatan penjualan melalui kombinasi konten rutin dan iklan berbayar yang terarah.',
    features: [
      'Anda menerima 20 desain poster dan materi kampanye visual.',
      'Tim kami memproduksi 8 video promosi Reels dan TikTok sesuai tren audiens.',
      'Kami mengatur dan mengoptimalkan iklan Meta Ads serta TikTok Ads.',
      'Tim melakukan riset audiens dan evaluasi iklan setiap tiga hari kerja.',
    ],
    ctaLabel: 'Pilih Paket Growth',
    defaultServices: [
      'Desain Poster dan Visual',
      'Video Promosi Reels dan TikTok',
      'Pengelolaan Media Sosial dan Iklan',
    ],
    defaultBudget: 'Rp 2.500.000 setiap bulan',
  },
  {
    id: 'paket-web-konten',
    category: 'paket',
    name: 'Paket Web dan Konten',
    price: 'Rp 3.200.000',
    priceAmount: 3200000,
    billingCycle: 'bundling awal bulan pertama',
    description:
      'Gabungan pembuatan website profil usaha sekaligus amunisi konten poster dan video untuk langsung berjualan.',
    features: [
      'Satu halaman website penjualan responsif lengkap dengan domain dan SSL.',
      'Dua belas desain poster promosi dan empat video pendek siap tayang.',
      'Seluruh materi mengarah ke halaman website dan WhatsApp usaha Anda.',
      'Hemat biaya dibandingkan memesan seluruh layanan secara terpisah.',
    ],
    ctaLabel: 'Pilih Paket Web dan Konten',
    defaultServices: [
      'Pembuatan Situs Web dan Hosting',
      'Desain Poster dan Visual',
      'Video Promosi Reels dan TikTok',
    ],
    defaultBudget: 'Rp 3.200.000 (Paket Web dan Konten)',
  },
];

export const INITIAL_PORTAL_DELIVERABLES: PortalDeliverable[] = [
  {
    id: 'deliv-1',
    day: 'Senin, 21 Desember',
    title: 'Poster Peluncuran Paket Bundling Akhir Tahun',
    channel: 'Instagram Feed dan Story',
    status: 'menunggu-persetujuan',
    assetType: 'Desain Poster',
    assetRef: 'Berkas HM204 dengan rasio 4:5 dan 9:16',
    previewNote:
      'Tim desain menonjolkan nuansa gelap hangat dengan penawaran hemat 20 persen serta ajakan pemesanan melalui tautan profil.',
  },
  {
    id: 'deliv-2',
    day: 'Rabu, 23 Desember',
    title: 'Video Pendek Proses Racik dan Pengemasan Higienis',
    channel: 'Instagram Reels dan TikTok',
    status: 'menunggu-persetujuan',
    assetType: 'Video Pendek',
    assetRef: 'Berkas HM089 berdurasi 28 detik format MP4',
    previewNote:
      'Tiga detik pertama menampilkan tekstur produk dari jarak dekat bersama teks penjelas yang ringkas dan irama musik dinamis.',
  },
  {
    id: 'deliv-3',
    day: 'Jumat, 25 Desember',
    title: 'Evaluasi Performa Meta Ads dan Penyesuaian Audiens Hari Ketiga',
    channel: 'Meta Ads Manager',
    status: 'selesai',
    assetType: 'Laporan Iklan',
    assetRef: 'Berkas HM312 dengan tingkat klik 2,84 persen',
    previewNote:
      'Biaya per percakapan WhatsApp turun 18 persen setelah tim menghentikan materi iklan yang kurang diminati audiens.',
  },
  {
    id: 'deliv-4',
    day: 'Senin, 28 Desember',
    title: 'Pembaruan Halaman Promo dan Formulir Pesanan Cepat',
    channel: 'Situs Web Bisnis',
    status: 'dijadwalkan',
    assetType: 'Situs Web',
    assetRef: 'Berkas HM014 siap ditinjau di tautan pratinjau',
    previewNote:
      'Tim menambahkan bagian testimoni pembeli asli dan tombol konfirmasi cepat untuk memudahkan pesanan dalam jumlah besar.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apakah biaya paket sudah mencakup saldo iklan Meta Ads dan TikTok Ads?',
    answer:
      'Biaya paket belum mencakup saldo iklan yang Anda bayarkan langsung ke platform Meta atau TikTok. Harga Paket Growth mencakup jasa riset audiens, pembuatan desain dan video iklan, pengaturan kampanye, serta evaluasi setiap tiga hari kerja. Anda memegang kendali penuh atas saldo iklan pada akun bisnis pribadi sehingga seluruh pengeluaran tetap transparan.',
  },
  {
    id: 'faq-2',
    question: 'Berapa lama tim menyelesaikan pembuatan situs web hingga siap digunakan?',
    answer:
      'Tim kami menyelesaikan halaman penjualan satu halaman atau profil usaha standar dalam 7 hingga 10 hari kerja setelah Anda mengirimkan materi produk. Selain itu, kami mendampingi proses pendaftaran domain resmi dan pengaturan hosting hingga situs web Anda dapat diakses pelanggan.',
  },
  {
    id: 'faq-3',
    question: 'Bagaimana usaha di luar kota dapat memesan layanan produksi video promosi?',
    answer:
      'Sebagian besar mitra UMKM kami menjalankan usaha di luar Jabodetabek. Anda dapat mengirimkan contoh produk ke studio kami, atau merekam video mentah mengikuti panduan sudut pengambilan gambar sederhana dari tim pengarah kreatif kami. Setelah itu, tim kami menyunting seluruh rekaman hingga layak tayang.',
  },
  {
    id: 'faq-4',
    question: 'Apakah kerja sama ini mengharuskan kontrak jangka panjang?',
    answer:
      'Kami tidak menerapkan ikatan kontrak tahunan yang memberatkan Anda. Layanan bulanan berjalan setiap siklus 30 hari sehingga Anda bebas mengevaluasi hasil, memperpanjang kerja sama, atau menyesuaikan pilihan paket sesuai perkembangan penjualan.',
  },
  {
    id: 'faq-5',
    question: 'Bagaimana cara saya memantau hasil kerja tim HABER MEDIA setiap minggu?',
    answer:
      'Setiap mitra memperoleh akses ke Portal Klien HABER MEDIA yang simulasinya dapat Anda coba pada halaman ini. Melalui portal tersebut, Anda dapat memeriksa jadwal konten, meninjau tautan desain serta video, memberikan persetujuan tayang, dan membaca laporan evaluasi iklan secara praktis.',
  },
];
