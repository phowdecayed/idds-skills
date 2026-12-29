// Demonstration data only. Replace the report and agency list with real sources.
export const PERIODS = [
  { value: '1y', label: '1 Tahun' },
  { value: '30d', label: '1 Bulan' },
  { value: '7d', label: '7 Hari' },
]

export const CATEGORIES = ['Navigation', 'Form', 'Button', 'Feedback', 'Data Display', 'Charts']
const SERIES = {
  '1y': [16, 21, 29, 12, 18, 10],
  '30d': [4.2, 3, 5.2, 3.3, 4.2, 1.8],
  '7d': [1, 0.8, 2, 1.3, 1.5, 0.6],
}

export function sampleReport({ period, date, range }) {
  // Deterministic sample snapshots for the date controls, not live statistics.
  const day = (value) => Number(value?.split('/')[0] || 0)
  const change = day(range[0]) + day(range[1])
  return {
    metrics: [
      { label: 'Komponen Digunakan', value: 128 + change, note: '12 komponen ditambahkan bulan ini' },
      { label: 'Halaman Teradopsi', value: 342 + change, note: '45 halaman diperbarui' },
      { label: 'Konsistensi Desain', value: '92%', note: '3% dibanding periode sebelumnya' },
    ],
    points: SERIES[period].map((n, i) => +(n + ((day(date) + change) * (i + 1) % 10) / 10).toFixed(1)),
  }
}

/** @type {Array<[string, string, number, string, number]>} */
const AGENCIES = [
  ['BKN', 'Badan Kepegawaian Negara', 85, 'Sangat Baik', 1500],
  ['KEU', 'Kementerian Keuangan', 75, 'Baik', 1500],
  ['PUPR', 'Kementerian Pekerjaan Umum dan Perumahan Rakyat', 45, 'Cukup', 2000],
  ['DNR', 'Kementerian Dalam Negeri', 19, 'Kurang', 3500],
  ['KLHK', 'Kementerian Lingkungan Hidup dan Kehutanan', 80, 'Sangat Baik', 5500],
  ['DIK', 'Kementerian Pendidikan dan Kebudayaan', 60, 'Baik', 2200],
  ['KES', 'Kementerian Kesehatan', 35, 'Cukup', 1800],
  ['HUB', 'Kementerian Perhubungan', 90, 'Kurang', 4000],
  ['RIN', 'Kementerian Perindustrian', 55, 'Sangat Baik', 2500],
  ['DAG', 'Kementerian Perdagangan', 25, 'Baik', 1200],
]

export const ROWS = Array.from({ length: 100 }, (_, index) => {
  const [code, name, progress, status, millions] = AGENCIES[index % AGENCIES.length]
  const unit = Math.floor(index / AGENCIES.length)
  return {
    id: index + 1, code, name, status, progress, amount: millions * 1_000_000,
    description: unit ? `Unit layanan ${unit} · ${name}` : index % 3 ? `Ini adalah deskripsi dari instansi ${name}` : 'Deskripsi data',
  }
})
