import Link from 'next/link'

import { INSIGHT_CATEGORIES } from '@/collections/Insights'
import type { InsightCard } from '@/lib/content'

const categoryLabel = (value: string) => INSIGHT_CATEGORIES.find((c) => c.value === value)?.label ?? ''

// plain: home page variant (no large feature card).
export function InsightsGrid({ items, plain = false }: { items: InsightCard[]; plain?: boolean }) {
  if (!items.length) return <p className="note">New insights are on the way.</p>
  return (
    <div className="insights">
      {items.map((item) => {
        const className = item.featured && !plain ? 'insight feature' : 'insight'
        const inner = (
          <>
            <div className="caps">
              {item.label || categoryLabel(item.category)}
              {item.sample ? <span className="sample">Sample</span> : null}
            </div>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            {item.format ? <div className="meta">{item.format}</div> : null}
          </>
        )
        if (item.hasBody && item.slug) {
          return (
            <Link key={item.id} className={className} data-cat={item.category} href={`/ideas/${item.slug}`}>
              {inner}
            </Link>
          )
        }
        if (item.externalUrl) {
          return (
            <a key={item.id} className={className} data-cat={item.category} href={item.externalUrl} target="_blank" rel="noopener">
              {inner}
            </a>
          )
        }
        return (
          <div key={item.id} className={className} data-cat={item.category}>
            {inner}
          </div>
        )
      })}
    </div>
  )
}
