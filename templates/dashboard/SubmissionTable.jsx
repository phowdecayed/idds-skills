import { Badge, Button, Table } from '@idds/react'

const STATUS = {
  menunggu: { variant: 'warning', label: 'Menunggu Verifikasi' },
  disetujui: { variant: 'success', label: 'Disetujui' },
  perbaikan: { variant: 'warning', label: 'Perlu Perbaikan' },
}

export function SubmissionTable({ rows, loading, onOpen }) {
  const columns = [
    { header: 'Nomor tiket', accessor: 'id' },
    { header: 'Pemohon', accessor: 'applicant' },
    { header: 'Jenis layanan', accessor: 'service' },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => <Badge variant={STATUS[row.status].variant}>{STATUS[row.status].label}</Badge>,
    },
    {
      header: 'Aksi',
      accessor: 'action',
      render: (row) => (
        <Button hierarchy="secondary" size="sm" onClick={() => onOpen(row)} aria-label={`Lihat detail ${row.id}`}>
          Lihat detail
        </Button>
      ),
    },
  ]

  return (
    <div className="overflow-x-auto">
      <Table
        columns={columns}
        data={rows}
        total={rows.length}
        loading={loading}
        rowKey="id"
        showSearch={false}
        showPagination={false}
        emptyState="Belum ada pengajuan pada periode ini. Ubah periode atau tunggu pengajuan baru masuk."
      />
    </div>
  )
}
