import { useRef, useState } from 'react'
import { Button, Pagination, TabHorizontal, TextField } from '@idds/react'
import { IconSearch } from '@tabler/icons-react'

import { AppShell } from '../shared/AppShell.jsx'
import { usePaginationLabels } from '../shared/idds-a11y.js'
import { ArticleCard } from './ArticleCard.jsx'
import { articles, CATEGORIES } from './data.js'

const USER = { name: 'Petugas Contoh', role: 'Editor' }

export function KatalogArtikel({ user = USER }) {
  const [category, setCategory] = useState('semua')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(9)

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
    <AppShell user={user} activePath="artikel">
      <header className="mb-6">
        <h1 className="text-h4 font-semibold md:text-h3">Artikel</h1>
        <p className="mt-1 text-body-sm text-content-secondary">Informasi dan panduan layanan.</p>
      </header>

      <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="overflow-x-auto">
          <TabHorizontal items={CATEGORIES} value={category} onChange={from(setCategory)} size="sm" />
        </div>
        <div className="xl:w-80">
          {/* TextField, not InputSearch: that one drops typed characters in Safari. */}
          <TextField
            id="cari-artikel"
            label="Cari artikel"
            placeholder="Cari judul artikel"
            prefixIcon={<IconSearch size={20} aria-hidden />}
            value={query}
            onChange={from(setQuery)}
          />
        </div>
      </div>

      <p className="sr-only" role="status">{filtered.length} artikel ditemukan</p>

      {items.length === 0 ? (
        <div className="grid justify-items-center gap-3 rounded-xl border border-dashed border-stroke-primary px-4 py-12 text-center">
          <h2 className="text-body-lg font-semibold">Artikel tidak ditemukan</h2>
          <p className="text-body-sm text-content-secondary">Coba kata kunci lain atau pilih kategori Semua.</p>
          <Button hierarchy="secondary" onClick={() => { from(setQuery)(''); setCategory('semua') }}>
            Hapus filter
          </Button>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((article) => (
            <li key={article.id}>
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      )}

      {paginated ? (
        <div className="mt-6" ref={paginationRef}>
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            pageSize={pageSize}
            pageSizeOptions={[9, 18]}
            onPageChange={setPage}
            onPageSizeChange={from(setPageSize)}
          />
        </div>
      ) : null}
    </AppShell>
  )
}
