import { Tooltip } from '@idds/react'
import { CATEGORIES } from './data.js'

const COLORS = ['bg-primary-200', 'bg-primary-400', 'bg-blue-400', 'bg-primary-700', 'bg-blue-800 dark:bg-neutral-400', 'bg-primary-100']

export function ComparisonChart({ points }) {
  const step = Math.max(1, Math.ceil(Math.max(...points) / 6))
  return (
    <div className="mt-8 overflow-x-auto text-caption-sm text-content-secondary">
      <div className="min-w-[540px] px-2 pt-6 pb-4">
        <div className="relative ml-8 h-64">
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i} aria-hidden className="absolute w-full border-t border-stroke-primary" style={{ bottom: i * 100 / 6 + '%' }}>
              <span className="absolute -left-8 -translate-y-1/2">{step * i}x</span>
            </div>
          ))}
          <div className="absolute inset-0 grid grid-cols-6 items-end">
            {CATEGORIES.map((label, i) => (
              <div key={label} className="relative mx-auto w-3/5" style={{ height: points[i] / (6 * step) * 100 + '%' }}>
                <Tooltip className="h-full w-full" title={`${label}: ${points[i]}x`} placement="top">
                  <button type="button" aria-label={`${label}: ${points[i]}x`}
                    className={`absolute inset-0 h-full w-full rounded-t ${COLORS[i]}`} />
                </Tooltip>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 ml-8 grid grid-cols-6 text-center">
          {CATEGORIES.map(label => <span key={label}>{label}</span>)}
        </div>
        <ul className="mt-3 flex justify-center gap-3" aria-hidden>
          {CATEGORIES.map((label, i) => (
            <li className="flex items-center gap-1" key={label}><span className={`size-3 ${COLORS[i]}`} />{label}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
