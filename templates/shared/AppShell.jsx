import { useState } from 'react'
import { Drawer } from '@idds/react'

import { TopBar } from './TopBar.jsx'
import { NavList, Sidebar } from './Sidebar.jsx'
import { useDrawerDialog } from './idds-a11y.js'
import './idds-fixes.css'

export function AppShell({ user, activePath, children }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useDrawerDialog(menuOpen, 'menu-drawer', 'Menu')

  return (
    <div className="flex min-h-screen bg-background-primary text-content-primary">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-background-primary focus:p-3"
      >
        Lewati ke konten
      </a>

      <Sidebar activePath={activePath} />

      <Drawer panelClassName="menu-drawer" isOpen={menuOpen} onClose={() => setMenuOpen(false)} position="left" width="280px" title="Menu">
        <NavList activePath={activePath} />
      </Drawer>

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar user={user} onOpenMenu={() => setMenuOpen(true)} />
        <main id="konten-utama" className="flex-1 px-4 py-6 md:px-8 md:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
