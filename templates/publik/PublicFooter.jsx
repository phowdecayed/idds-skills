import { useSyncExternalStore } from 'react'
import { IconChevronDown } from '@tabler/icons-react'
import { Logo } from './PublicHeader.jsx'
import { FOOTER_COLUMNS, SOCIAL } from './data.js'

const query = '(min-width: 768px)'
const subscribe = (onChange) => {
  const media = window.matchMedia(query)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

export function PublicFooter() {
  // IDDS: link columns collapse into accordions on mobile.
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true)
  return (
    <footer className="border-t border-stroke-primary">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-4 md:px-6">
        <div className="grid content-start justify-items-start gap-3">
          <Logo />
          <p className="text-content-secondary">Deskripsi singkat instansi (contoh).</p>
        </div>
        {FOOTER_COLUMNS.map((column) => (
          <details key={`${column.title}-${wide}`} open={wide} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between py-2 font-semibold">
              {column.title}
              <IconChevronDown size={20} stroke={1.5} aria-hidden="true" className="group-open:rotate-180 md:hidden" />
            </summary>
            <ul>
              {column.links.map((link) => (
                <li key={link.href}>
                  <a className="inline-block py-2" href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </details>
        ))}
        <ul aria-label="Media sosial" className="flex flex-wrap gap-4 md:col-span-4 md:justify-end">
          {SOCIAL.map((link) => (
            <li key={link.href}>
              <a className="inline-block py-2 underline" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <p className="text-caption text-content-secondary md:col-span-4">© Nama instansi (contoh)</p>
      </div>
    </footer>
  )
}
