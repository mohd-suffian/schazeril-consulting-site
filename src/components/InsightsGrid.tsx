import Link from 'next/link'

import type { InsightCard } from '@/lib/content'

// plain: home page variant (no large feature card).
export function InsightsGrid({ items, plain = false }: { items: InsightCard[]; plain?: boolean }) {
  return (
    <div className="insights">
      {items.map((item) => {
        const className = item.featured && !plain ? 'insight feature' : 'insight'
        const inner = (
          <>
            <div className="caps">
              {item.label}
              {item.sample ? <span className="sample">Sample</span> : null}
            </div>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            {item.format ? <div className="meta">{item.format}</div> : null}
          </>
        )
        return item.externalUrl ? (
          <a key={item.id} className={className} data-cat={item.category} href={item.externalUrl} target="_blank" rel="noopener">
            {inner}
          </a>
        ) : (
          <Link key={item.id} className={className} data-cat={item.category} href="/ideas">
            {inner}
          </Link>
        )
      })}
    </div>
  )
}
