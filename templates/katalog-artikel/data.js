// Sample data for layout only. Replace with real content.
export const CATEGORIES = [
  { value: 'semua', label: 'Semua' },
  { value: 'layanan-publik', label: 'Layanan Publik' },
  { value: 'kebijakan-regulasi', label: 'Kebijakan & Regulasi' },
  { value: 'panduan-pengguna', label: 'Panduan Pengguna' },
]

export const articles = [
  {
    id: 1,
    slug: 'pemerintah-perkuat-layanan-digital-asn',
    title: 'Pemerintah Perkuat Layanan Digital ASN Melalui Integrasi INAgov',
    summary:
      'Integrasi layanan ke dalam INAgov diharapkan meningkatkan efisiensi dan akses informasi bagi Aparatur Sipil Negara di seluruh Indonesia.',
    category: 'layanan-publik',
    author: 'PANRB',
    publishedAt: '12 Januari 2026',
  },
  {
    id: 2,
    slug: 'panrb-resmikan-pembaruan-sistem-digital',
    title: 'PANRB Resmikan Pembaruan Sistem Digital Terpadu',
    summary:
      'Pembaruan ini mencakup peningkatan konten FAQ, artikel kebijakan, dan integrasi lintas kementerian.',
    category: 'kebijakan-regulasi',
    author: 'PANRB',
    publishedAt: '8 Januari 2026',
  },
  {
    id: 3,
    slug: 'informasi-layanan-publik-terpusat-inagov',
    title: 'Contoh: Informasi Layanan Publik dalam Satu Kanal',
    summary:
      'Pemerintah menargetkan INAgov sebagai kanal utama penyampaian informasi layanan publik kepada masyarakat.',
    category: 'layanan-publik',
    author: 'Kementerian PANRB',
    publishedAt: '5 Januari 2026',
  },
  {
    id: 4,
    slug: 'inagov-dorong-transparansi-informasi',
    title: 'INAgov Dorong Transparansi Informasi Pemerintahan',
    summary:
      'Langkah ini dilakukan untuk memastikan ASN memperoleh informasi yang akurat dan terkini mengenai kebijakan pemerintah.',
    category: 'kebijakan-regulasi',
    author: 'Humas INAgov',
    publishedAt: '2 Januari 2026',
  },
  {
    id: 5,
    slug: 'pemerintah-tingkatkan-kualitas-konten',
    title: 'Pemerintah Tingkatkan Kualitas Konten Informasi Digital',
    summary:
      'Optimalisasi konten artikel dan pusat bantuan menjadi bagian dari strategi transformasi digital pemerintah.',
    category: 'panduan-pengguna',
    author: 'Tim Konten',
    publishedAt: '28 Desember 2025',
  },
  {
    id: 6,
    slug: 'panduan-mengakses-layanan-publik',
    title: 'Panduan Mengakses Layanan Publik Melalui INAgov',
    summary:
      'Pelajari langkah untuk mengakses berbagai layanan publik yang tersedia di platform INAgov.',
    category: 'panduan-pengguna',
    author: 'Tim Konten',
    publishedAt: '20 Desember 2025',
  },
  {
    id: 7,
    slug: 'kementerian-luncurkan-fitur-baru',
    title: 'Kementerian Luncurkan Fitur Baru Portal INAgov',
    summary:
      'Fitur baru ini dirancang untuk memudahkan pengguna dalam menemukan informasi dan layanan yang dibutuhkan.',
    category: 'layanan-publik',
    author: 'Kementerian PANRB',
    publishedAt: '15 Desember 2025',
  },
  {
    id: 8,
    slug: 'regulasi-baru-digitalisasi-pelayanan-publik',
    title: 'Regulasi Baru Terkait Digitalisasi Pelayanan Publik',
    summary:
      'Pemerintah mengeluarkan regulasi terbaru untuk memperkuat kerangka hukum digitalisasi pelayanan publik.',
    category: 'kebijakan-regulasi',
    author: 'Humas INAgov',
    publishedAt: '10 Desember 2025',
  },
  {
    id: 9,
    slug: 'cara-menggunakan-fitur-pencarian',
    title: 'Cara Menggunakan Fitur Pencarian di INAgov',
    summary:
      'Tutorial lengkap untuk memaksimalkan penggunaan fitur pencarian dalam menemukan artikel dan informasi yang relevan.',
    category: 'panduan-pengguna',
    author: 'Tim Konten',
    publishedAt: '5 Desember 2025',
  },
  {
    id: 10,
    slug: 'transformasi-digital-pemerintahan',
    title: 'Transformasi Digital Pemerintahan Capai Milestone Baru',
    summary:
      'Program transformasi digital pemerintah menunjukkan kemajuan signifikan dengan integrasi berbagai layanan ke dalam satu platform.',
    category: 'layanan-publik',
    author: 'PANRB',
    publishedAt: '1 Desember 2025',
  },
  {
    id: 11,
    slug: 'panduan-registrasi-akun-inagov',
    title: 'Panduan Lengkap Registrasi Akun INAgov',
    summary:
      'Ikuti panduan step-by-step untuk membuat dan mengaktifkan akun INAgov Anda dengan benar.',
    category: 'panduan-pengguna',
    author: 'Tim Konten',
    publishedAt: '25 November 2025',
  },
  {
    id: 12,
    slug: 'integrasi-sistem-informasi',
    title: 'PANRB Tekankan Pentingnya Integrasi Sistem Informasi',
    summary:
      'Pengelolaan artikel dan pusat informasi dinilai krusial dalam mendukung efisiensi kerja ASN.',
    category: 'kebijakan-regulasi',
    author: 'PANRB',
    publishedAt: '20 November 2025',
  },
]

// More sample rows so the list passes 20 items and pagination is justified.
const TOPICS = ['akun', 'verifikasi berkas', 'status pengajuan', 'unggah dokumen', 'jadwal layanan', 'data diri', 'kata sandi', 'notifikasi', 'tanda terima', 'perbaikan data', 'bantuan']
articles.push(
  ...TOPICS.map((topic, i) => ({
    id: 13 + i,
    slug: `contoh-panduan-${i + 1}`,
    title: `Contoh: Panduan ${topic}`,
    summary: 'Ringkasan contoh untuk menguji tata letak daftar.',
    category: CATEGORIES[1 + (i % 3)].value,
    author: 'Tim Konten',
    publishedAt: '1 November 2025',
  })),
)
