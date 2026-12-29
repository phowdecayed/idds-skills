import { useState } from 'react'
import { Avatar } from '@idds/react'
import { IconBell, IconDotsVertical, IconLayoutDashboard, IconLayoutSidebarLeftCollapse, IconLayoutSidebarLeftExpand, IconNews, IconReceipt } from '@tabler/icons-react'

/** @type {Array<[string, string, typeof IconNews]>} */
const links = [
  ['/dashboard', 'Dashboard', IconLayoutDashboard],
  ['/formulir', 'Formulir', IconReceipt],
  ['/artikel', 'Katalog Artikel', IconNews],
]

export function BrandSidebar({ user, activePath, logoSrc = new URL('./logo-placeholder.svg', import.meta.url).href }) {
  const [compact, setCompact] = useState(false)
  const Toggle = compact ? IconLayoutSidebarLeftExpand : IconLayoutSidebarLeftCollapse
  return (
    <aside className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-stroke-primary md:flex ${compact ? 'w-20' : 'w-[248px] xl:w-[264px]'}`}>
      <div className="mx-4 flex flex-1 flex-col gap-6 pt-8">
        <div className={`flex items-center justify-between border-b border-stroke-primary pb-6 ${compact ? 'flex-col gap-4' : ''}`}>
          {!compact && <img data-logo src={logoSrc} alt="Logo instansi" width="120" height="36" />}
          <div className={compact ? 'grid' : 'flex gap-2'}>
            <button type="button" className="grid size-8 place-items-center" aria-expanded={!compact}
              aria-label={compact ? 'Perluas menu' : 'Ciutkan menu'} onClick={() => setCompact(!compact)}>
              <Toggle size={20} aria-hidden />
            </button>
            <a href="/notifikasi" aria-label="Notifikasi baru" className="relative grid size-8 place-items-center">
              <IconBell size={20} aria-hidden /><span className="absolute top-1 right-1 size-2 rounded-full bg-negative-600" />
            </a>
          </div>
        </div>
        <nav aria-label="Menu utama" className="grid gap-1">
          {links.map(([href, label, Icon]) => (
            <a key={href} href={href} aria-label={label} title={label} aria-current={href === activePath ? 'page' : undefined}
              className={`flex items-center gap-3 rounded-md p-2 text-caption font-medium hover:bg-background-tertiary aria-[current=page]:bg-primary-25 aria-[current=page]:text-primary-500 ${compact ? 'justify-center' : ''}`}>
              <Icon size={20} stroke={1.5} aria-hidden />{!compact && label}
            </a>
          ))}
        </nav>
      </div>
      <div className={`flex items-center gap-3 border-t border-stroke-primary py-6 ${compact ? 'flex-col' : 'px-6'}`}>
        <Avatar initials={user.name.split(' ').slice(0, 2).map(word => word[0]).join('')} size={40} alt={user.name} />
        {!compact && <div className="min-w-0 flex-1"><p className="truncate text-caption font-medium">{user.name}</p>
          <p className="truncate text-caption-sm text-content-secondary">{user.role}</p></div>}
        <details className="relative">
          <summary aria-label="Menu akun" className="grid size-8 cursor-pointer list-none place-items-center"><IconDotsVertical size={18} /></summary>
          <a href="/keluar" className={`absolute bottom-full rounded border border-stroke-primary bg-background-primary p-3 text-caption ${compact ? 'left-0' : 'right-0'}`}>Keluar</a>
        </details>
      </div>
    </aside>
  )
}
