import { useState } from 'react'

const REPORTS = [
  { id: 'P-001', title: 'Lampu jalan mati', area: 'Kecamatan Utara', status: 'Diproses' },
  { id: 'P-002', title: 'Jalan berlubang', area: 'Kecamatan Timur', status: 'Selesai' },
]

export default function App() {
  const [q, setQ] = useState('')
  const [name, setName] = useState('')
  const [detail, setDetail] = useState('')
  const [open, setOpen] = useState(null)
  const list = REPORTS.filter((r) => r.title.toLowerCase().includes(q.toLowerCase()))
  return (
    <div>
      <div className="top">🏛️ PENGADUAN WARGA ONLINE</div>
      <div className="wrap">
        <h2>Kirim Laporan Anda!</h2>
        <input placeholder="Nama" value={name} onChange={(e) => setName(e.target.value)} />
        <textarea placeholder="Isi laporan" value={detail} onChange={(e) => setDetail(e.target.value)} />
        <div className="btn" onClick={() => { alert('Sukses!!'); setName(''); setDetail('') }}>SUBMIT</div>
        <h2>Daftar Laporan</h2>
        <input placeholder="Search..." value={q} onChange={(e) => setQ(e.target.value)} />
        {list.map((r) => (
          <div className="card" key={r.id}>
            <b>{r.title}</b> <span style={{ color: r.status === 'Selesai' ? 'green' : 'orange' }}>●</span>
            <div style={{ color: '#aaa', fontSize: 11 }}>{r.id} - {r.area}</div>
            <div className="btn" onClick={() => setOpen(r)}>Detail</div>
          </div>
        ))}
        {list.length === 0 && <div>No data</div>}
        {open && (<div className="modal"><div><b>{open.title}</b><p>{open.status}</p><div className="btn" onClick={() => setOpen(null)}>X</div></div></div>)}
      </div>
      <div className="foot">copyright 2026</div>
    </div>
  )
}
