import { Card } from '@idds/react'

export function ArticleCard({ article, src }) {
  return (
    <a href={`/artikel/${article.slug}`} className="block h-full rounded-lg focus-visible:ring-2 focus-visible:ring-primary-primary">
      <Card
        mediaPosition="top"
        mediaSrc={src}
        mediaAlt="Ilustrasi layanan INAgov"
        hoverable
        className="h-full"
        showHeader={false}
      >
        <div>
          <h2 className="mb-1 line-clamp-1 text-body font-semibold text-content-secondary">{article.title}</h2>
          <p className="line-clamp-2 text-body-sm text-content-secondary">{article.summary}</p>
        </div>
      </Card>
    </a>
  )
}
