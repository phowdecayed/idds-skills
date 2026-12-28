import { Button } from '@idds/react'
import { IconChevronDown } from '@tabler/icons-react'
import { MENU } from './data.js'

export const Logo = () => (
  // Replace with the official logo file, at least 32px high. Never draw one.
  <span data-logo className="grid h-8 place-items-center rounded border border-dashed border-stroke-secondary px-3 text-caption">
    Logo instansi
  </span>
)

const Links = () =>
  MENU.map((item, index) => (
    <a key={item.href} href={item.href} aria-current={index === 0 ? 'page' : undefined} className="py-2 aria-[current=page]:font-semibold aria-[current=page]:underline">
      {item.label}
    </a>
  ))

export function PublicHeader() {
  return (
    <header className="border-b border-stroke-primary">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-4 md:px-6">
        <Logo />
        <nav aria-label="Menu utama" className="ml-auto hidden gap-6 md:flex">
          <Links />
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <Button type="button">Masuk</Button>
        </div>
        {/* Native disclosure: keyboard support without a Drawer. */}
        <details className="group w-full md:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 py-2">
            Menu <IconChevronDown size={20} stroke={1.5} aria-hidden="true" className="group-open:rotate-180" />
          </summary>
          <nav aria-label="Menu utama" className="grid">
            <Links />
          </nav>
        </details>
      </div>
    </header>
  )
}
