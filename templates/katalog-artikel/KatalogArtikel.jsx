import { useRef, useState } from 'react'
import { Button, Pagination, Chip, TextField } from '@idds/react'
import { IconSearch, IconSearchOff } from '@tabler/icons-react'

import { AppShell } from '../shared/AppShell.jsx'
import { InagovSidebar } from '../shared/InagovSidebar.jsx'
import { useChipPressed, usePaginationLabels } from '../shared/idds-a11y.js'
import { ArticleCard } from './ArticleCard.jsx'
import { articles, CATEGORIES } from './data.js'

const USER = { name: 'John Doe', role: 'Product Designer' }

const sampleImage = n => new URL(`./images/${n}.png`, import.meta.url).href

export function KatalogArtikel({ user = USER, logoSrc = undefined, imageSrc = sampleImage, searchable = false }) {
  const chips = useRef(null)
  useChipPressed(chips)
  const [category, setCategory] = useState('semua')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(12)

  const filtered = articles.filter(
    (a) => (category === 'semua' || a.category === category) && a.title.toLowerCase().includes(query.trim().toLowerCase()),
  )
  // IDDS: paginate only past 20 items.
  const paginated = filtered.length > 20
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const items = paginated ? filtered.slice((page - 1) * pageSize, page * pageSize) : filtered
  const from = (setter) => (value) => {
    setter(value)
    setPage(1)
  }

  const paginationRef = useRef(null)
  usePaginationLabels(paginationRef)

  return (
    <AppShell user={user} activePath="artikel" sidebar={<InagovSidebar activePath="/artikel" user={user} logoSrc={logoSrc} />}>
      <h1 className="text-h5 font-semibold">Artikel</h1>
      <p className="mt-1 text-body-sm text-content-secondary">Kelola dan jelajahi artikel sebagai sumber informasi resmi INAgov.</p>

      <div ref={chips} className="chips-row mt-4 mb-6" role="group" aria-label="Kategori artikel">
        <Chip options={CATEGORIES} selected={category} variant="outline"
          onSelect={value => { if (typeof value === 'string' && value) from(setCategory)(value) }} />
      </div>
      {searchable && (
        <div className="mb-6">
          <TextField id="cari-artikel" label="Cari artikel" placeholder="Cari judul artikel"
            prefixIcon={<IconSearch size={20} aria-hidden />} value={query} onChange={from(setQuery)} />
        </div>
      )}

      <p className="sr-only" role="status">{filtered.length} artikel ditemukan</p>

      {items.length === 0 ? (
        <div className="grid justify-items-center gap-3 rounded-xl border border-dashed border-stroke-primary px-4 py-12 text-center">
          <IconSearchOff size={48} aria-hidden />
          <h2 className="text-body-lg font-semibold">Artikel tidak ditemukan</h2>
          <p className="text-body-sm text-content-secondary">Coba kata kunci lain atau pilih kategori Semua.</p>
          <Button hierarchy="secondary" onClick={() => { from(setQuery)(''); setCategory('semua') }}>
            Hapus filter
          </Button>
        </div>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 min-[70rem]:grid-cols-3">
          {items.map((article) => (
            <li key={article.id} className="mx-auto w-full min-w-0 max-w-[400px]">
              <ArticleCard article={article} src={imageSrc(article.image)} />
            </li>
          ))}
        </ul>
      )}

      {paginated ? (
        <div className="mt-8" ref={paginationRef}>
          <Pagination
            fullWidth
            currentPage={page}
            totalPages={totalPages}
            pageSize={pageSize}
            pageSizeOptions={[12, 24, 36]}
            onPageChange={setPage}
            onPageSizeChange={from(setPageSize)}
          />
        </div>
      ) : null}
    </AppShell>
  )
}
