import { useEffect, useRef, useState } from 'react'
import { Badge, Button, CircleProgressBar, Table, TextField } from '@idds/react'
import { IconSearch } from '@tabler/icons-react'
import { usePaginationLabels } from '../shared/idds-a11y.js'

const STATUS = { 'Sangat Baik': 'success', Baik: 'neutral', Cukup: 'warning', Kurang: 'error' }
const FILLS = ['bg-red-600', 'bg-blue-500', 'bg-orange-600', 'bg-warning-600', 'bg-green-600',
  'bg-violet-600', 'bg-pink-600', 'bg-cyan-700', 'bg-orange-600', 'bg-indigo-600']

function Progress({ value }) {
  const [variant, color] = value >= 80 ? ['positive', 'text-positive-700 dark:text-positive-300']
    : value >= 50 ? ['primary', 'text-primary-700 dark:text-primary-300']
    : value >= 30 ? ['warning', 'text-orange-600 dark:text-warning-300']
    : ['negative', 'text-negative-600 dark:text-negative-300']
  return (
    <span className={`flex items-center gap-2 ${color}`}>
      <CircleProgressBar diameter={20} strokeWidth={3} progress={value} variant={variant} />{value}%
    </span>
  )
}

function Filter({ label, options, value, onChange }) {
  return (
    <select aria-label={label} value={value} onChange={event => onChange(event.target.value)}
      className={`h-10 min-w-0 rounded-lg border border-stroke-primary bg-background-primary px-3 text-caption text-content-secondary ${label === 'Instansi' ? 'sm:col-span-2 xl:col-span-1' : ''}`}>
      <option value="">{label}</option>
      {options.map(option => <option key={option}>{option}</option>)}
    </select>
  )
}

const bands = ['0–24%', '25–49%', '50–74%', '75–100%']
const initial = { page: 1, pageSize: 10, sortField: null, sortOrder: null }

export function SubmissionTable({ rows, loading, onOpen }) {
  const [filters, setFilters] = useState({ query: '', status: '', band: '', agency: '' })
  const [params, setParams] = useState(initial)
  const ref = useRef(null)
  usePaginationLabels(ref)
  // Table emits role=button on divs without a tab stop.
  useEffect(() => {
    const controls = ref.current.querySelectorAll('.ina-table__sort-button')
    const activate = event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        event.currentTarget.click()
      }
    }
    controls.forEach(control => {
      control.tabIndex = 0
      control.addEventListener('keydown', activate)
    })
    return () => controls.forEach(control => control.removeEventListener('keydown', activate))
  })
  const { query, status, band, agency } = filters
  const change = key => value => {
    setFilters(current => ({ ...current, [key]: value }))
    setParams(initial)
  }
  const filtered = rows.filter(row =>
    (!status || row.status === status) && (!agency || row.name === agency) &&
    (!band || bands[Math.min(3, Math.floor(row.progress / 25))] === band) &&
    [row.name, row.code, row.description].some(text => text.toLowerCase().includes(query.trim().toLowerCase())))
  const { page, pageSize, sortField, sortOrder } = params
  if (sortField) filtered.sort((a, b) => {
    const x = a[sortField], y = b[sortField]
    const result = typeof x === 'number' ? x - y : x.localeCompare(y, 'id')
    return sortOrder === 'desc' ? -result : result
  })

  const columns = [
    { header: 'Nama', accessor: 'name', sortable: true, render: row => (
      <div className="flex items-center gap-3">
        <span aria-hidden className={`agency-avatar grid size-9 shrink-0 place-items-center rounded-full text-caption-sm font-semibold ${FILLS[(row.id - 1) % 10]}`}>{row.code}</span>
        <div className="w-36 xl:w-40">
          <p className="truncate font-medium" title={row.name}>{row.name}</p>
          <p className="truncate text-caption-sm text-content-secondary" title={row.description}>{row.description}</p>
        </div>
      </div>
    ) },
    { header: 'Progress', accessor: 'progress', sortable: true, render: row => <Progress value={row.progress} /> },
    { header: 'Status', accessor: 'status', sortable: true, render: row =>
      <Badge variant={STATUS[row.status]} rounded="full">{row.status}</Badge> },
    { header: 'Estimasi Efisiensi', accessor: 'amount', sortable: true, render: row =>
      <span className="text-caption font-medium">Rp{row.amount.toLocaleString('id-ID')}</span> },
    { header: 'Aksi', accessor: 'action', render: row =>
      <Button hierarchy="secondary" size="sm" onClick={() => onOpen(row)} aria-label={`Lihat detail ${row.name}`}>Lihat Detail</Button> },
  ]

  return (
    <section ref={ref} aria-label="Adopsi per instansi" className="mt-6 rounded-lg border border-stroke-primary p-4 shadow-sm md:p-6">
      <div className="mb-4 grid items-center gap-4 lg:grid-cols-[2fr_3fr]">
        <TextField id="agency-search" aria-label="Cari instansi" size="md" placeholder="Cari instansi"
          prefixIcon={<IconSearch size={20} aria-hidden />} value={query} onChange={change('query')} />
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          <Filter label="Status" options={Object.keys(STATUS)} value={status} onChange={change('status')} />
          <Filter label="Progress" options={bands} value={band} onChange={change('band')} />
          <Filter label="Instansi" options={[...new Set(rows.map(row => row.name))]} value={agency} onChange={change('agency')} />
        </div>
      </div>
      <div className="overflow-x-auto">
        <Table key={JSON.stringify(filters)} columns={columns} rowKey="id" selectable showSearch={false}
          data={filtered.slice((page - 1) * pageSize, page * pageSize)} total={filtered.length}
          initialPageSize={10} onFetchParamsChange={setParams} loading={loading}
          emptyState="Tidak ada instansi yang cocok. Ubah pencarian atau filter." />
      </div>
    </section>
  )
}
