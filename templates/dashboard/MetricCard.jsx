import { IconFile, IconLayersIntersect, IconShape, IconTrendingUp } from '@tabler/icons-react'

const ICONS = [IconLayersIntersect, IconFile, IconShape]
const FILLS = ['bg-orange-500', 'bg-blue-500', 'bg-green-600']

export function MetricCard({ index, label, value, note }) {
  const Icon = ICONS[index]
  return (
    <article className="flex items-start justify-between gap-3 rounded-lg border border-stroke-primary p-4 shadow-sm lg:p-6">
      <div>
        <p className="text-caption text-content-secondary">{label}</p>
        <p className="text-h3 font-semibold">{value}</p>
        <p className="mt-2 flex items-center gap-2 text-caption-sm text-positive-600 dark:text-positive-300">
          <IconTrendingUp size={18} className="shrink-0" aria-hidden />{note}
        </p>
      </div>
      <span className={`grid size-12 shrink-0 place-items-center rounded-lg text-neutral-25 ${FILLS[index]}`}>
        <Icon size={24} aria-hidden />
      </span>
    </article>
  )
}
