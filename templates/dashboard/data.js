// Sample data. Replace with API calls; never ship these numbers.
export const PERIODS = [
  { value: '7d', label: '7 hari' },
  { value: '30d', label: '30 hari' },
  { value: '1y', label: '1 tahun' },
]

export const METRICS = [
  { label: 'Total pengajuan', value: '1.248', note: 'Data contoh' },
  { label: 'Menunggu verifikasi', value: '37', note: 'Data contoh' },
  { label: 'Rata-rata waktu proses', value: '2,4 hari', note: 'Data contoh' },
]

// Submissions per service type in the selected period (a category comparison).
export const BY_SERVICE = {
  '7d': [['Domisili', 48], ['Usaha', 31], ['Kelahiran', 22], ['Lainnya', 18]],
  '30d': [['Domisili', 236], ['Usaha', 141], ['Kelahiran', 98], ['Lainnya', 74]],
  '1y': [['Domisili', 2710], ['Usaha', 1630], ['Kelahiran', 1180], ['Lainnya', 902]],
}

export const ROWS = [
  { id: 'DS-2026-000123', applicant: 'Pemohon Contoh A', service: 'Surat keterangan domisili', status: 'menunggu' },
  { id: 'DS-2026-000122', applicant: 'Pemohon Contoh B', service: 'Surat keterangan usaha', status: 'disetujui' },
  { id: 'DS-2026-000121', applicant: 'Pemohon Contoh C', service: 'Surat keterangan domisili', status: 'perbaikan' },
]
