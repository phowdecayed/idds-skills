import { Badge } from '@idds/react'

import { CATEGORIES } from './data.js'

export function ArticleCard({ article }) {
  const category = CATEGORIES.find((c) => c.value === article.category)?.label ?? article.category

  return (
    <article className="flex h-full flex-col items-start gap-3 rounded-xl border border-stroke-primary p-4 md:p-6">
      <Badge variant="info">{category}</Badge>
      <h2 className="text-body-lg font-semibold">
        <a href={`/artikel/${article.slug}`} className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-primary">
          {article.title}
        </a>
      </h2>
      <p className="line-clamp-3 text-body-sm text-content-secondary">{article.summary}</p>
      <p className="mt-auto text-caption text-content-secondary">
        {article.author} · {article.publishedAt}
      </p>
    </article>
  )
}
