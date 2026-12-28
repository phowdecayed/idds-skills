// Public service catalogue. IDDS has no landing-page pattern: the hero is this skill's own
// composition. Header, footer, search, chips, cards and empty state follow the IDDS guides.
// Data, links and names are samples.
import { useRef, useState } from 'react'
import { Alert, Button, CardPlain, Chip, Skeleton, TextField } from '@idds/react'
import { IconSearch } from '@tabler/icons-react'
import { useChipPressed } from '../shared/idds-a11y.js'
import { PublicFooter } from './PublicFooter.jsx'
import { PublicHeader } from './PublicHeader.jsx'
import { CATEGORIES, SERVICES } from './data.js'
import '../shared/idds-fixes.css'

export function LayananPublik({ state = 'ready', onRetry = () => window.location.reload() }) {
  const searchRef = useRef(null)
  const chipsRef = useRef(null)
  useChipPressed(chipsRef)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState([])
  const needle = query.trim().toLowerCase()
  const shown = SERVICES.filter(
    (s) => (!selected.length || selected.includes(s.category)) && s.title.toLowerCase().includes(needle),
  )
  const reset = () => {
    setQuery('')
    setSelected([])
    searchRef.current?.querySelector('input')?.focus() // the reset button disappears
  }

  return (
    <div className="min-h-screen bg-background-primary text-content-primary">
      <a href="#konten" className="sr-only focus:not-sr-only focus:block focus:p-4">
        Lewati ke konten
      </a>
      <PublicHeader />
      <main id="konten" className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:px-6">
        <div className="grid gap-2">
          <h1 className="text-h2 font-bold">Layanan Publik</h1>
          <p className="text-content-secondary">Cari layanan, lihat persyaratan, lalu ajukan.</p>
        </div>
        <div ref={searchRef}>
          {/* TextField, not InputSearch: that one drops typed characters in Safari. */}
          <TextField
            id="cari-layanan"
            label="Cari layanan"
            placeholder="Cari nama layanan"
            prefixIcon={<IconSearch size={20} aria-hidden />}
            value={query}
            onChange={setQuery}
          />
        </div>
        <div className="chips-row" ref={chipsRef}>
          <Chip
            multiple
            options={CATEGORIES}
            selected={selected}
            onSelect={(value) => setSelected([value].flat())} // multiple: the whole selection
          />
        </div>
        <p className="sr-only" role="status">
          {state === 'ready' ? `${shown.length} layanan ditampilkan` : ''}
        </p>
        {state === 'loading' ? (
          <div className="grid justify-items-center gap-4 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Memuat layanan">
            {[0, 1, 2].map((key) => (
              <Skeleton key={key} width="100%" height="160px" />
            ))}
          </div>
        ) : state === 'error' ? (
          <div className="grid justify-items-start gap-4">
            <Alert variant="critical" title="Layanan gagal dimuat" message="Periksa koneksi Anda, lalu coba lagi." />
            <Button type="button" hierarchy="secondary" onClick={onRetry}>
              Coba lagi
            </Button>
          </div>
        ) : shown.length ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((service) => (
              <li key={service.id} className="w-full max-w-[400px]">
                <CardPlain className="h-full gap-3">
                  <h2 className="text-body font-semibold">{service.title}</h2>
                  <p className="text-content-secondary">{service.description}</p>
                  <a className="text-guide-600 underline dark:text-guide-300" href={`#/layanan/${service.id}`}>
                    Lihat persyaratan {service.title.toLowerCase()}
                  </a>
                </CardPlain>
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid justify-items-center gap-4 p-6 text-center">
            <div className="grid h-[210px] w-[280px] place-items-center rounded-lg border border-dashed border-stroke-secondary text-caption">
              Ilustrasi
            </div>
            <h2 className="text-body font-semibold">Layanan tidak ditemukan</h2>
            <p className="text-content-secondary">Ubah kata kunci atau kategori.</p>
            <Button type="button" hierarchy="secondary" onClick={reset}>
              Hapus filter
            </Button>
          </div>
        )}
      </main>
      <PublicFooter />
    </div>
  )
}
