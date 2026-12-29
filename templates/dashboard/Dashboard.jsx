import { useState, useSyncExternalStore } from 'react'
import { Alert, Button, Drawer, Skeleton, DatePicker, ButtonGroup } from '@idds/react'

import { AppShell } from '../shared/AppShell.jsx'
import { useDrawerDialog } from '../shared/idds-a11y.js'
import { MetricCard } from './MetricCard.jsx'
import { SubmissionTable } from './SubmissionTable.jsx'
import { ComparisonChart } from './ComparisonChart.jsx'
import { DashboardSidebar } from './DashboardSidebar.jsx'
import { sampleReport, PERIODS, ROWS } from './data.js'

const USER = { name: 'John Doe', role: 'Product Designer' }

// IDDS: a side drawer on desktop, a bottom sheet on mobile.
const MOBILE = '(max-width: 767px)'
const subscribe = (notify) => {
  const query = window.matchMedia(MOBILE)
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}
const useIsMobile = () => useSyncExternalStore(subscribe, () => window.matchMedia(MOBILE).matches, () => false)

export function Dashboard({ user = USER, rows = ROWS, report = sampleReport,
  logoSrc = new URL('./inagov.svg', import.meta.url).href,
  loading = false, error = false, onRetry = () => {} }) {
  const [period, setPeriod] = useState('30d')
  const [selected, setSelected] = useState(null)
  const [date, setDate] = useState('')
  const [range, setRange] = useState([])
  const { metrics, points } = report({ period, date, range })
  const mobile = useIsMobile()

  useDrawerDialog(selected !== null, 'detail-drawer', 'Detail instansi')

  return (
    <AppShell user={user} activePath="dashboard" sidebar={<DashboardSidebar user={user} logoSrc={logoSrc} />}>
      <div className="adoption-dashboard">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-h5 font-semibold">Dashboard</h1>
            <p className="mt-1 text-caption text-content-secondary">Ringkasan pertumbuhan penggunaan komponen di berbagai kategori antarmuka.</p>
          </div>
          <DatePicker id="report-range" mode="range" selected={range} onChange={setRange}
            triggerWidth={250} placeholder="Pilih Rentang Tanggal" popperPlacement="bottom-end" />
        </div>

        {error ? (
          <div className="mb-4 grid justify-items-start gap-3">
            <Alert variant="critical" title="Data belum bisa dimuat" message="Periksa koneksi Anda, lalu coba lagi." />
            <Button hierarchy="secondary" onClick={onRetry}>Coba lagi</Button>
          </div>
        ) : null}

        <section aria-label="Metrik utama" className="grid gap-4 lg:grid-cols-3">
          {loading
            ? metrics.map((m) => <Skeleton key={m.label} height="128px" width="100%" />)
            : metrics.map((m, index) => <MetricCard index={index} key={m.label} {...m} />)}
        </section>

        <section aria-labelledby="adoption" className="mt-6 rounded-lg border border-stroke-primary p-4 shadow-sm md:p-6">
          <h2 id="adoption" className="mb-6 text-body font-semibold">Tren Adopsi Komponen Per Kategori</h2>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <ButtonGroup options={PERIODS} value={period} onChange={value => setPeriod(String(value))} />
            <DatePicker id="chart-date" mode="single" selected={date} onChange={setDate}
              triggerWidth={200} placeholder="Pilih Tanggal" popperPlacement="bottom-end" />
          </div>
          <ComparisonChart points={points} />
        </section>

        <SubmissionTable rows={rows} loading={loading} onOpen={setSelected} />
      </div>
      <Drawer
        panelClassName="detail-drawer"
        isOpen={selected !== null}
        onClose={() => setSelected(null)}
        title="Detail instansi"
        position={mobile ? 'bottom' : 'right'}
        width={mobile ? 'full' : '480px'}
      >
        {selected ? (
          <dl className="grid gap-4 text-body-sm">
            {[['Nama', selected.name], ['Deskripsi', selected.description], ['Progress', selected.progress + '%'],
              ['Status', selected.status], ['Estimasi Efisiensi', 'Rp' + selected.amount.toLocaleString('id-ID')]].map(([term, value]) => (
              <div key={term}>
                <dt className="text-caption text-content-secondary">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Drawer>
    </AppShell>
  )
}
