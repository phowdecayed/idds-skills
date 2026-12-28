// Common components with the skill's fixes, for contrast checks in light and dark mode.
import React from 'react'
import { createRoot } from 'react-dom/client'
import * as I from '@idds/react'
import '@idds/react/index.css'
import '../app/live.css'
import '../tpl/shared/idds-fixes.css'

I.setBrandTheme(new URLSearchParams(location.search).get('brand') || 'inagov')
const items = [{ label: 'Ringkasan', value: 'a' }, { label: 'Riwayat', value: 'b' }]
const Field = (props) => <I.TextField id={props.id} label="Nama lengkap" required helperText="Sesuai KTP." {...props} />
const noop = () => {}

createRoot(document.getElementById('root')).render(
  <main className="grid max-w-[30rem] gap-4 p-4">
    <h1>Galeri</h1>
    {['neutral', 'info', 'success', 'caution', 'critical'].map((v) => <I.Alert key={v} variant={v} title={`Judul ${v}`} message="Pesan penjelas." />)}
    <div>{['brand', 'info', 'warning', 'success', 'error'].map((v) => <span key={v}><I.Badge variant={v}>{v}</I.Badge> <I.Badge variant={v} type="fill">{v}</I.Badge> </span>)}</div>
    <div>{['primary', 'secondary', 'tertiary', 'link'].map((h) => <I.Button key={h} hierarchy={h}>{h}</I.Button>)}</div>
    <I.Chip options={[{ label: 'Dipilih', value: '1' }, { label: 'Biasa', value: '2' }]} selected="1" onSelect={noop} />
    <I.Chip variant="filled" options={[{ label: 'Isi', value: '1' }, { label: 'Kosong', value: '2' }]} selected="1" onSelect={noop} />
    <Field id="f1" placeholder="Contoh" />
    <Field id="f2" status="error" statusMessage="Nama belum diisi." />
    <Field id="f5" value="Terisi" onChange={noop} />
    <I.TextArea id="f6" label="Catatan" value="Terisi" onChange={noop} />
    <I.InputSearch label="Cari" value="abc" onChange={noop} />
    <I.SelectDropdown label="Wilayah" multiple options={[{ label: 'Utara', value: 'u' }]} selected={['u']} onSelect={noop} />
    <I.TextArea id="f3" label="Uraian" helperText="Minimal 20 karakter." />
    <I.PasswordInput id="f4" label="Kata sandi" />
    <I.Checkbox label="Saya setuju" subtext="Wajib dicentang." checked onChange={noop} />
    <I.RadioInput label="Jenis" value="a" options={items} onChange={noop} />
    <I.Stepper steps={[{ label: 'Isi data' }, { label: 'Tinjau' }]} currentStep={0} />
    <I.TabHorizontal items={items} value="a" onChange={noop} />
    <I.Breadcrumb items={[{ label: 'Beranda', href: '#' }, { label: 'Layanan' }]} />
    <I.Pagination currentPage={1} totalPages={3} pageSize={10} pageSizeOptions={[10]} onPageChange={noop} onPageSizeChange={noop} />
    <I.CardPlain><h2>Judul kartu</h2><p>Isi kartu.</p></I.CardPlain>
    <I.Accordion title="Pertanyaan" defaultOpen>Jawaban singkat.</I.Accordion>
    <I.Table columns={[{ header: 'Nama', accessor: 'n' }]} data={[{ n: 'Baris data' }]} />
  </main>,
)
