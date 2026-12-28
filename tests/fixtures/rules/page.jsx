// Breaks each IDDS page rule the audit can detect, using the packages without workarounds.
import React from 'react'
import { createRoot } from 'react-dom/client'
import { Card, Chip, Drawer, TextField } from '@idds/react'
import '@idds/react/index.css'

const options = ['Kependudukan', 'Perizinan', 'Kesehatan', 'Pendidikan'].map((l) => ({ label: l, value: l }))

createRoot(document.getElementById('root')).render(
  <>
    <header>Nama Instansi</header>
    <main>
      <h1>Layanan</h1>
      <button type="button" style={{ color: '#ddd', background: '#fff', border: 0 }}>
        <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>Tutup</span>
        <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      <div style={{ width: 220 }}><Chip options={options} onSelect={() => {}} /></div>
      <form><TextField label="Nama" value="abc" onChange={() => {}} /></form>
      <div style={{ width: 600 }}><Card title="Tanpa gambar" description="Area gambar kosong" /></div>
      <style>{'.hide-media .ina-card__media { display: none }'}</style>
      <div className="hide-media" style={{ width: 300 }}><Card title="Disembunyikan" description="Lewat CSS" /></div>
    </main>
    <footer><span data-placeholder>Kolom tautan</span></footer>
    <Drawer isOpen onClose={() => {}} title="Detail">Isi</Drawer>
  </>,
)
