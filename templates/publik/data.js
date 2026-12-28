// Sample data: replace with the institution's real services and links.
export const MENU = [
  { label: 'Layanan', href: '#/layanan' },
  { label: 'Cek status', href: '#/status' },
  { label: 'Berita', href: '#/berita' },
  { label: 'Bantuan', href: '#/bantuan' },
]

export const CATEGORIES = [
  { label: 'Kependudukan', value: 'kependudukan' },
  { label: 'Perizinan', value: 'perizinan' },
  { label: 'Kesehatan', value: 'kesehatan' },
  { label: 'Pendidikan', value: 'pendidikan' },
  { label: 'Sosial', value: 'sosial' },
  { label: 'Pengaduan', value: 'pengaduan' },
]

export const SERVICES = [
  { id: 'domisili', category: 'kependudukan', title: 'Surat keterangan domisili', description: 'Keterangan tempat tinggal untuk keperluan administrasi.' },
  { id: 'usaha', category: 'perizinan', title: 'Izin usaha mikro', description: 'Pendaftaran usaha skala mikro dan kecil.' },
  { id: 'antrean', category: 'kesehatan', title: 'Antrean puskesmas', description: 'Ambil nomor antrean sebelum datang.' },
  { id: 'beasiswa', category: 'pendidikan', title: 'Beasiswa daerah', description: 'Bantuan biaya pendidikan bagi pelajar.' },
]

export const FOOTER_COLUMNS = [
  { title: 'Layanan', links: [{ label: 'Daftar layanan', href: '#/layanan' }, { label: 'Cek status', href: '#/status' }] },
  { title: 'Informasi', links: [{ label: 'Berita', href: '#/berita' }, { label: 'Pertanyaan umum', href: '#/faq' }] },
  { title: 'Kontak', links: [{ label: 'Pengaduan', href: '#/pengaduan' }, { label: 'Hubungi kami', href: '#/kontak' }] },
]

export const SOCIAL = [
  { label: 'Instagram', href: '#/instagram' },
  { label: 'YouTube', href: '#/youtube' },
  { label: 'X', href: '#/x' },
]
