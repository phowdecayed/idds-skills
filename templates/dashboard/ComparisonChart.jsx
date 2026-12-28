import { Tooltip } from '@idds/react'

/** Bar chart for comparing categories (IDDS: bar compares, line shows trends, tooltip required).
 *  Use your chart library for anything richer, with IDDS tokens. */
export function ComparisonChart({ points, unit = 'pengajuan' }) {
  const max = Math.max(...points.map(([, value]) => value), 1)

  return (
    <ul className="grid gap-3">
      {points.map(([label, value]) => (
        <li key={label} className="grid grid-cols-[6rem_1fr_3rem] items-center gap-3 text-caption">
          <span className="text-content-secondary">{label}</span>
          <Tooltip title={`${label}: ${value} ${unit}`} placement="top">
            <button
              type="button"
              aria-label={`${label}: ${value} ${unit}`}
              className="flex h-6 w-full items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-primary"
            >
              <span className="h-3 w-full rounded-full bg-background-tertiary">
                <span className="block h-3 rounded-full bg-primary-primary" style={{ width: `${(value / max) * 100}%` }} />
              </span>
            </button>
          </Tooltip>
          <span className="text-right font-medium" aria-hidden="true">{value}</span>
        </li>
      ))}
    </ul>
  )
}
