export function MetricCard({ label, value, note }) {
  return (
    <article className="rounded-xl border border-stroke-primary p-4 md:p-6">
      <p className="text-caption text-content-secondary">{label}</p>
      <p className="mt-2 text-h3 font-semibold">{value}</p>
      {note ? <p className="mt-2 text-caption-sm text-content-secondary">{note}</p> : null}
    </article>
  )
}
