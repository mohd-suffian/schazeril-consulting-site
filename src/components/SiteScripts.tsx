'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// Port of the shared inline script from the V2 demo, re-run on every route change:
// header hides its logo/CTA while the footer brand or closing CTA is visible, Ideas filters, legal page TOC.
export function SiteScripts() {
  const pathname = usePathname()

  useEffect(() => {
    const cleanups: Array<() => void> = []
    const header = document.querySelector('.site-header')

    if (header && 'IntersectionObserver' in window) {
      const watch = (selector: string, cls: string) => {
        const el = document.querySelector(selector)
        if (!el) return
        const io = new IntersectionObserver((entries) => entries.forEach((e) => header.classList.toggle(cls, e.isIntersecting)), { threshold: 0.01 })
        io.observe(el)
        cleanups.push(() => {
          io.disconnect()
          header.classList.remove(cls)
        })
      }
      watch('.site-footer .fbrand', 'no-logo')
      watch('.closing .btn', 'no-cta')
    }
    if (header && pathname === '/contact') {
      header.classList.add('no-cta')
      cleanups.push(() => header.classList.remove('no-cta'))
    }

    const filters = Array.from(document.querySelectorAll<HTMLButtonElement>('.filters button'))
    filters.forEach((b) => {
      const onClick = () => {
        filters.forEach((x) => x.classList.remove('on'))
        b.classList.add('on')
        const cat = b.dataset.cat
        document.querySelectorAll<HTMLElement>('.insight[data-cat]').forEach((i) => i.classList.toggle('hide', cat !== 'all' && i.dataset.cat !== cat))
      }
      b.addEventListener('click', onClick)
      cleanups.push(() => b.removeEventListener('click', onClick))
    })

    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc a'))
    if (links.length) {
      const byId: Record<string, HTMLAnchorElement> = {}
      links.forEach((a) => (byId[(a.getAttribute('href') || '').slice(1)] = a))
      if (window.matchMedia('(max-width:1024px)').matches) document.querySelector('.toc')?.removeAttribute('open')
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return
            links.forEach((x) => x.classList.remove('on'))
            byId[e.target.id]?.classList.add('on')
          }),
        { rootMargin: '-90px 0px -65% 0px' },
      )
      document.querySelectorAll('.doc section').forEach((s) => io.observe(s))
      cleanups.push(() => io.disconnect())
    }

    return () => cleanups.forEach((c) => c())
  }, [pathname])

  return null
}
