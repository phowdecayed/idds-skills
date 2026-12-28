import { useState, useSyncExternalStore } from 'react'
import { Alert, Button, Drawer, Skeleton, TabHorizontal } from '@idds/react'

import { AppShell } from '../shared/AppShell.jsx'
import { useDrawerDialog } from '../shared/idds-a11y.js'
import { MetricCard } from './MetricCard.jsx'
import { SubmissionTable } from './SubmissionTable.jsx'
import { ComparisonChart } from './ComparisonChart.jsx'
import { BY_SERVICE, METRICS, PERIODS, ROWS } from './data.js'

const USER = { name: 'Petugas Contoh', role: 'Operator' }

// IDDS: a side drawer on desktop, a bottom sheet on mobile.
const MOBILE = '(max-width: 767px)'
const subscribe = (notify) => {
  const query = window.matchMedia(MOBILE)
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}
const useIsMobile = () => useSyncExternalStore(subscribe, () => window.matchMedia(MOBILE).matches, () => false)

export function Dashboard({ user = USER, loading = false, error = false, onRetry = () => {} }) {
  const [period, setPeriod] = useState('30d')
  const [selected, setSelected] = useState(null)
  const mobile = useIsMobile()

  useDrawerDialog(selected !== null, 'detail-drawer', 'Detail pengajuan')

  return (
    <AppShell user={user} activePath="dashboard">
      <header className="mb-6">
        <h1 className="text-h4 font-semibold md:text-h3">Dasbor Layanan</h1>
        <p className="mt-1 text-body-sm text-content-secondary">
          Pantau pengajuan warga dan antrean verifikasi.
        </p>
      </header>

      {error ? (
        <div className="mb-4 grid justify-items-start gap-3">
          <Alert variant="critical" title="Data belum bisa dimuat" message="Periksa koneksi Anda, lalu coba lagi." />
          <Button hierarchy="secondary" onClick={onRetry}>Coba lagi</Button>
        </div>
      ) : null}

      <section aria-label="Metrik utama" className="grid gap-4 md:grid-cols-3">
        {loading
          ? METRICS.map((m) => <Skeleton key={m.label} height="128px" width="100%" />)
          : METRICS.map((m) => <MetricCard key={m.label} {...m} />)}
      </section>

      <section aria-labelledby="layanan" className="mt-6 rounded-xl border border-stroke-primary p-4 md:p-6">
        <header className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h2 id="layanan" className="text-body-lg font-semibold">Pengajuan per jenis layanan</h2>
          <TabHorizontal items={PERIODS} value={period} onChange={setPeriod} size="sm" />
        </header>
        <ComparisonChart points={BY_SERVICE[period]} />
      </section>

      <section aria-labelledby="antrean" className="mt-6">
        <h2 id="antrean" className="mb-3 text-body-lg font-semibold">Pengajuan terbaru</h2>
        <SubmissionTable rows={ROWS} loading={loading} onOpen={setSelected} />
      </section>

      <Drawer
        panelClassName="detail-drawer"
        isOpen={selected !== null}
        onClose={() => setSelected(null)}
        title="Detail pengajuan"
        position={mobile ? 'bottom' : 'right'}
        width={mobile ? 'full' : '480px'}
      >
        {selected ? (
          <dl className="grid gap-4 text-body-sm">
            {[['Nomor tiket', selected.id], ['Pemohon', selected.applicant], ['Jenis layanan', selected.service]].map(([term, value]) => (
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
