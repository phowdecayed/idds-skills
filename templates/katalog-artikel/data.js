// Sample data for layout only. Replace with real content.
export const CATEGORIES = [
  { value: 'semua', label: 'Semua' },
  { value: 'layanan-publik', label: 'Layanan Publik' },
  { value: 'kebijakan-regulasi', label: 'Kebijakan & Regulasi' },
  { value: 'panduan-pengguna', label: 'Panduan Pengguna' },
]

// Illustrative stories for the image grid. Replace them with published content.
const featured = [
  ['Pemerintah Perkuat Layanan Digital ASN Melalui Integrasi INAgov', 'Integrasi layanan ke dalam INAgov diharapkan meningkatkan efisiensi dan memudahkan ASN mencari informasi.', 'layanan-publik'],
  ['PANRB Resmikan Pembaruan Pusat Bantuan INAgov', 'Pembaruan ini mencakup peningkatan konten FAQ, artikel kebijakan, dan panduan layanan.', 'layanan-publik'],
  ['Mulai 2025, Informasi Layanan ASN Tersedia di INAgov', 'Pemerintah menargetkan INAgov sebagai kanal utama penyampaian informasi layanan ASN.', 'kebijakan-regulasi'],
  ['INAgov Dorong Akses Informasi bagi ASN', 'Langkah ini dilakukan untuk memastikan ASN memperoleh informasi layanan yang tepat waktu.', 'layanan-publik'],
  ['Pemerintah Tingkatkan Kualitas Konten Layanan', 'Optimalisasi konten artikel dan pusat bantuan menjadi bagian dari perbaikan layanan.', 'layanan-publik'],
  ['PANRB Tekankan Pentingnya Informasi Terpadu', 'Pengelolaan artikel dan pusat informasi dinilai krusial dalam mendukung pelayanan publik.', 'kebijakan-regulasi'],
  ['Panduan Mengakses Layanan INAgov', 'Langkah-langkah mudah untuk mengakses berbagai layanan digital melalui INAgov.', 'panduan-pengguna'],
  ['Kementerian Luncurkan Fitur Layanan Baru', 'Fitur terbaru ini dirancang untuk memudahkan pengguna dalam mencari layanan yang sesuai.', 'layanan-publik'],
  ['Regulasi Baru Terkait Layanan Digital', 'Pemerintah mengeluarkan regulasi terbaru untuk memperkuat kerangka layanan digital.', 'kebijakan-regulasi'],
  ['Cara Menggunakan Fitur Pencarian', 'Tutorial lengkap untuk memaksimalkan penggunaan fitur pencarian di portal.', 'panduan-pengguna'],
  ['Transformasi Digital Pemerintahan', 'Program transformasi digital pemerintah menunjukkan kemajuan dalam integrasi layanan.', 'kebijakan-regulasi'],
  ['Panduan Lengkap Registrasi Akun INAgov', 'Ikuti panduan untuk membuat dan mengaktifkan akun INAgov Anda dengan mudah dan cepat.', 'panduan-pengguna'],
]

const stories = [
  ...featured.map(([title, summary, category], i) => ({
    id: 100 + i, title, summary, category, slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  })),
  {
    id: 1,
    slug: 'cara-mengajukan-surat-keterangan',
    title: 'Cara Mengajukan Surat Keterangan Secara Daring',
    summary: 'Langkah mengisi permohonan, berkas yang perlu disiapkan, dan cara memeriksa status.',
    category: 'panduan-pengguna',
    author: 'Tim Layanan',
    publishedAt: '14 Desember 2025',
  },
  {
    id: 2,
    slug: 'jam-layanan-akhir-tahun',
    title: 'Penyesuaian Jam Layanan pada Akhir Tahun',
    summary: 'Contoh pengumuman perubahan jam buka loket dan kanal bantuan.',
    category: 'layanan-publik',
    author: 'Humas Instansi',
    publishedAt: '12 Desember 2025',
  },
  {
    id: 3,
    slug: 'pembaruan-ketentuan-berkas',
    title: 'Pembaruan Ketentuan Berkas Persyaratan',
    summary: 'Contoh ringkasan perubahan format dan ukuran berkas yang diterima.',
    category: 'kebijakan-regulasi',
    author: 'Bagian Hukum',
    publishedAt: '9 Desember 2025',
  },
  {
    id: 4,
    slug: 'melacak-status-permohonan',
    title: 'Melacak Status Permohonan dengan Nomor Tiket',
    summary: 'Simpan nomor tiket Anda. Panduan ini menjelaskan arti setiap status.',
    category: 'panduan-pengguna',
    author: 'Tim Layanan',
    publishedAt: '6 Desember 2025',
  },
  {
    id: 5,
    slug: 'layanan-keliling-kecamatan',
    title: 'Jadwal Layanan Keliling di Kecamatan',
    summary: 'Contoh jadwal layanan tatap muka bagi warga yang jauh dari kantor.',
    category: 'layanan-publik',
    author: 'Humas Instansi',
    publishedAt: '3 Desember 2025',
  },
  {
    id: 6,
    slug: 'pelindungan-data-pemohon',
    title: 'Bagaimana Data Pemohon Digunakan',
    summary: 'Contoh penjelasan tujuan pengumpulan data dan hak pemohon.',
    category: 'kebijakan-regulasi',
    author: 'Bagian Hukum',
    publishedAt: '28 November 2025',
  },
  {
    id: 7,
    slug: 'menyiapkan-foto-dokumen',
    title: 'Menyiapkan Foto Dokumen agar Mudah Dibaca',
    summary: 'Pencahayaan, posisi, dan ukuran berkas yang membantu proses pemeriksaan.',
    category: 'panduan-pengguna',
    author: 'Tim Konten',
    publishedAt: '25 November 2025',
  },
  {
    id: 8,
    slug: 'kanal-pengaduan-warga',
    title: 'Kanal Pengaduan untuk Warga',
    summary: 'Contoh informasi tentang cara menyampaikan keluhan dan menerima jawaban.',
    category: 'layanan-publik',
    author: 'Humas Instansi',
    publishedAt: '21 November 2025',
  },
  {
    id: 9,
    slug: 'akses-bagi-penyandang-disabilitas',
    title: 'Akses Layanan bagi Penyandang Disabilitas',
    summary: 'Contoh daftar dukungan yang tersedia di loket dan di situs.',
    category: 'kebijakan-regulasi',
    author: 'Tim Konten',
    publishedAt: '18 November 2025',
  },
  {
    id: 10,
    slug: 'mengganti-kata-sandi',
    title: 'Mengganti Kata Sandi Akun Anda',
    summary: 'Gunakan kata sandi yang berbeda dari layanan lain.',
    category: 'panduan-pengguna',
    author: 'Tim Layanan',
    publishedAt: '14 November 2025',
  },
  {
    id: 11,
    slug: 'pendampingan-lansia',
    title: 'Pendampingan untuk Pemohon Lanjut Usia',
    summary: 'Contoh layanan bantuan pengisian formulir di kantor.',
    category: 'layanan-publik',
    author: 'Humas Instansi',
    publishedAt: '10 November 2025',
  },
  {
    id: 12,
    slug: 'standar-waktu-layanan',
    title: 'Memahami Standar Waktu Layanan',
    summary: 'Contoh penjelasan kapan hitungan waktu dimulai dan kapan dijeda.',
    category: 'kebijakan-regulasi',
    author: 'Bagian Hukum',
    publishedAt: '6 November 2025',
  },
]

// More sample rows so the list passes 20 items and pagination is justified.
const TOPICS = ['akun', 'verifikasi berkas', 'status pengajuan', 'unggah dokumen', 'jadwal layanan', 'data diri', 'kata sandi', 'notifikasi', 'tanda terima', 'perbaikan data', 'bantuan']
stories.push(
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

export const articles = stories.map((story, index) => ({ ...story, image: index % 6 + 1 }))
