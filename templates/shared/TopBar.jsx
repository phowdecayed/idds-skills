import { Avatar } from '@idds/react'
import { IconLogout, IconMenu2 } from '@tabler/icons-react'

const initials = (name) => name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase()
const ICON_BUTTON =
  'grid size-10 place-items-center rounded-lg hover:bg-background-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-primary'

export function TopBar({ user, onOpenMenu }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-stroke-primary bg-background-primary px-4 md:px-6">
      <button type="button" onClick={onOpenMenu} aria-label="Buka menu" className={`${ICON_BUTTON} md:hidden`}>
        <IconMenu2 size={24} aria-hidden="true" />
      </button>
      <span data-logo className="rounded border border-dashed border-stroke-secondary px-3 py-1 text-caption md:hidden">
        Logo
      </span>
      <div className="ml-auto flex items-center gap-3">
        <Avatar initials={initials(user.name)} alt={user.name} size={40} />
        <div className="hidden md:block">
          <p className="text-caption font-medium">{user.name}</p>
          <p className="text-caption-sm text-content-secondary">{user.role}</p>
        </div>
        <a href="/keluar" aria-label="Keluar" title="Keluar" className={ICON_BUTTON}>
          <IconLogout size={20} stroke={1.5} aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
