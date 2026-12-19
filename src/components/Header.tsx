'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { pageDefaults } from '@/content/page-defaults'

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/ideas', label: 'Ideas' },
  { href: '/diagnosis', label: 'Diagnosis' },
  { href: '/dialogue', label: 'Dialogue' },
  { href: '/transform', label: 'Transform' },
]

const activeByRoute: Record<string, string | null> = Object.fromEntries(
  Object.values(pageDefaults).map((d) => [d.route, d.navActive]),
)

export function Header() {
  const pathname = usePathname()
  // The mobile menu is open only for the page it was opened on, so it closes on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const active = activeByRoute[pathname] ?? (pathname.startsWith('/ideas/') ? '/ideas' : pathname === '/' ? '/' : null)

  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/img/logo-h-navy.png" alt="SCHAZERIL CONSULTING" width={130} height={40} />
        </Link>
        <ul className={open ? 'menu open' : 'menu'} id="menu">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={item.href === active ? 'active' : undefined}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link className="btn btn-navy btn-sm" href="/contact">
          Start a Conversation
        </Link>
        <button className="toggle" aria-label="Open menu" aria-controls="menu" aria-expanded={open} onClick={() => setOpenOn(open ? null : pathname)}>
          &#9776;
        </button>
      </div>
    </header>
  )
}
