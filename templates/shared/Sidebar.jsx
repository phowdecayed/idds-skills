import { IconForms, IconHome, IconNews } from '@tabler/icons-react'

const NAV = [
  { href: '/dashboard', label: 'Dasbor', icon: IconHome, value: 'dashboard' },
  { href: '/formulir', label: 'Formulir', icon: IconForms, value: 'formulir' },
  { href: '/artikel', label: 'Artikel', icon: IconNews, value: 'artikel' },
]

export function NavList({ activePath }) {
  return (
    <nav aria-label="Menu utama">
      <ul className="grid gap-1">
        {NAV.map(({ href, label, icon: Icon, value }) => {
          const active = activePath === value
          return (
            <li key={value}>
              <a
                href={href}
                aria-current={active ? 'page' : undefined}
                className={[
                  'flex min-h-10 items-center gap-3 rounded-lg px-3 text-caption font-medium',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-primary',
                  active
                    ? 'bg-background-tertiary text-content-primary'
                    : 'text-content-secondary hover:bg-background-tertiary hover:text-content-primary',
                ].join(' ')}
              >
                <Icon size={20} stroke={1.5} aria-hidden="true" />
                {label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function Sidebar({ activePath }) {
  return (
    <aside className="hidden w-60 shrink-0 border-r border-stroke-primary md:flex md:flex-col">
      {/* Replace with the official institution logo (min. 32px high). */}
      <div className="flex h-16 items-center border-b border-stroke-primary px-6 text-body-sm font-semibold">
        <span data-logo className="rounded border border-dashed border-stroke-secondary px-3 py-1">Logo aplikasi</span>
      </div>
      <div className="flex-1 px-3 py-4">
        <NavList activePath={activePath} />
      </div>
    </aside>
  )
}
