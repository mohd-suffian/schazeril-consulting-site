// RETIRED (19 Dec 2026): pages have been restructured and edited by hand since. Do not re-run; it would overwrite them.
// One-off port of the static V2 demo (legacy/v2) into Next.js pages.
// Usage: node scripts/port-v2.mjs
// Writes src/app/(frontend)/**/page.tsx, src/content/page-defaults.ts and src/seed/insights.json.
// Kept in the repo as a record of how the pages were ported. Re-running overwrites the generated pages.
import fs from 'node:fs'
import path from 'node:path'
import { parse } from 'parse5'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const SRC = path.join(ROOT, 'legacy/v2')
const APP = path.join(ROOT, 'src/app/(frontend)')

const PHONE_DISPLAY = '+60 12 332 1875'
const PHONE_TEL = 'tel:+60123321875'
const WHATSAPP = 'https://wa.me/60123321875'
const LINKEDIN_COMPANY = 'https://www.linkedin.com/company/schazeril-consulting/'
const LINKEDIN_FOUNDER = 'https://www.linkedin.com/in/schazerilshamsuddin/'

const INLINE = new Set(['a', 'span', 'b', 'i', 'em', 'small', 'strong', 'button', 'img', 'input', 'label', 'select', 'br', 'sup', 'abbr', 'code'])
const VOID = new Set(['img', 'input', 'br', 'hr', 'meta', 'link'])
const ATTR = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength', colspan: 'colSpan', rowspan: 'rowSpan', crossorigin: 'crossOrigin', autocomplete: 'autoComplete' }
const BOOL = new Set(['open', 'required', 'disabled', 'checked', 'selected', 'hidden'])

const routeOf = (file) => (file === 'index.html' ? '/' : '/' + file.replace(/\.html$/, ''))
const keyOf = (file) => (file === 'index.html' ? 'home' : file.replace(/\.html$/, ''))
const compName = (key) => key.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('') + 'Page'

function mapHref(h) {
  if (!h) return { href: h, internal: false }
  if (/^(https?:|mailto:|tel:)/.test(h) || h.startsWith('#')) return { href: h, internal: false }
  const m = h.match(/^([a-z0-9-]+)\.html(.*)$/)
  if (m) return { href: (m[1] === 'index' ? '/' : '/' + m[1]) + m[2], internal: true }
  if (h.startsWith('assets/')) return { href: '/' + h, internal: false }
  return { href: h, internal: false }
}

function styleObj(s) {
  const parts = s.split(';').map((x) => x.trim()).filter(Boolean).map((decl) => {
    const i = decl.indexOf(':')
    const prop = decl.slice(0, i).trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase())
    return `${prop}: ${JSON.stringify(decl.slice(i + 1).trim())}`
  })
  return `{{ ${parts.join(', ')} }}`
}

const esc = (t) => t.replace(/[{}<>]/g, (c) => `{'${c}'}`)
const attrOf = (n, name) => n.attrs?.find((a) => a.name === name)?.value
const hasClass = (n, c) => (attrOf(n, 'class') || '').split(/\s+/).includes(c)
const textOf = (n) => (n.nodeName === '#text' ? n.value : (n.childNodes || []).map(textOf).join(''))

function convert(html, file) {
  const doc = parse(html)
  const find = (n, pred) => {
    if (pred(n)) return n
    for (const c of n.childNodes || []) { const r = find(c, pred); if (r) return r }
    return null
  }
  const main = find(doc, (n) => n.nodeName === 'main')
  const header = find(doc, (n) => n.nodeName === 'header')
  const title = textOf(find(doc, (n) => n.nodeName === 'title'))
  const description = attrOf(find(doc, (n) => n.nodeName === 'meta' && attrOf(n, 'name') === 'description'), 'content')
  const activeA = find(header, (n) => n.nodeName === 'a' && hasClass(n, 'active') && !hasClass(n, 'btn'))
  const navActive = activeA ? mapHref(attrOf(activeA, 'href')).href : null

  const defaults = { route: routeOf(file), metaTitle: title, metaDescription: description, navActive }
  const used = { settings: false, link: false, insights: false, contactForm: false }
  const insights = []

  // Hero: first section of <main>
  const heroSection = main.childNodes.find((n) => n.nodeName === 'section')
  const heroCaps = find(heroSection, (n) => hasClass(n, 'caps'))
  const heroH1 = find(heroSection, (n) => n.nodeName === 'h1')
  const heroLead = find(heroSection, (n) => n.nodeName === 'p' && hasClass(n, 'lead'))
  const subs = new Map()
  if (heroCaps && heroCaps.childNodes.every((c) => c.nodeName === '#text')) {
    defaults.heroCaps = textOf(heroCaps).trim()
    subs.set(heroCaps, '{copy.heroCaps}')
  }
  if (heroH1) {
    const kids = heroH1.childNodes.filter((c) => !(c.nodeName === '#text' && !c.value.trim()))
    const plain = kids.every((c) => c.nodeName === '#text')
    const withEm = kids.length === 2 && kids[0].nodeName === '#text' && kids[1].nodeName === 'em' && kids[1].childNodes.every((c) => c.nodeName === '#text')
    if (plain) {
      defaults.heroTitle = textOf(heroH1).trim()
      subs.set(heroH1, '{copy.heroTitle}')
    } else if (withEm) {
      defaults.heroTitle = kids[0].value.trim()
      defaults.heroTitleEm = textOf(kids[1]).trim()
      subs.set(heroH1, "{copy.heroTitle}{' '}{copy.heroTitleEm ? <em>{copy.heroTitleEm}</em> : null}")
    } else console.warn(`[${file}] h1 left in code`)
  }
  if (heroLead && heroLead.childNodes.every((c) => c.nodeName === '#text')) {
    defaults.heroLead = textOf(heroLead).trim()
    subs.set(heroLead, '{copy.heroLead}')
  }

  function textNode(value) {
    let v = value.replace(/[ \t\n\r\f]+/g, ' ')
    if (v.includes(PHONE_DISPLAY)) {
      used.settings = true
      return v.split(PHONE_DISPLAY).map(esc).join('{s.phoneDisplay}')
    }
    return esc(v)
  }

  function attrs(n) {
    const out = []
    const isA = n.nodeName === 'a'
    for (const { name, value } of n.attrs || []) {
      if (name.startsWith('on')) continue
      if (name === 'style') { out.push(`style=${styleObj(value)}`); continue }
      if (name === 'href' && isA) {
        if (value === PHONE_TEL) { used.settings = true; out.push('href={`tel:${s.phoneE164}`}'); continue }
        if (value === WHATSAPP) { used.settings = true; out.push('href={`https://wa.me/${s.whatsappNumber}`}'); continue }
        if (value === LINKEDIN_COMPANY) { used.settings = true; out.push('href={s.linkedinCompany}'); continue }
        if (value === LINKEDIN_FOUNDER) { used.settings = true; out.push('href={s.linkedinFounder}'); continue }
        out.push(`href=${JSON.stringify(mapHref(value).href)}`)
        continue
      }
      if (name === 'src') { out.push(`src=${JSON.stringify(mapHref(value).href)}`); continue }
      const jsxName = ATTR[name] || name
      if (BOOL.has(name)) { out.push(jsxName); continue }
      if ((name === 'width' || name === 'height') && /^\d+$/.test(value)) { out.push(`${jsxName}={${value}}`); continue }
      out.push(`${jsxName}=${JSON.stringify(value)}`)
    }
    return out.length ? ' ' + out.join(' ') : ''
  }

  function el(n, depth) {
    const pad = '  '.repeat(depth)
    if (subs.has(n)) {
      return `${pad}<${n.nodeName}${attrs(n)}>${subs.get(n)}</${n.nodeName}>`
    }
    if (hasClass(n, 'insights')) {
      used.insights = true
      for (const a of n.childNodes.filter((c) => c.nodeName === 'a')) {
        const caps = find(a, (x) => hasClass(x, 'caps'))
        const href = attrOf(a, 'href')
        insights.push({
          title: textOf(find(a, (x) => x.nodeName === 'h3')).trim(),
          summary: textOf(find(a, (x) => x.nodeName === 'p')).trim(),
          category: attrOf(a, 'data-cat'),
          label: caps.childNodes.filter((c) => c.nodeName === '#text').map((c) => c.value).join('').trim(),
          format: textOf(find(a, (x) => hasClass(x, 'meta'))).trim(),
          externalUrl: /^https?:/.test(href) ? href : null,
          featured: hasClass(a, 'feature'),
          sample: !!find(a, (x) => hasClass(x, 'sample')),
        })
      }
      return file === 'index.html' ? `${pad}<InsightsGrid items={insights} plain />` : `${pad}<InsightsGrid items={insights} />`
    }
    if (hasClass(n, 'form-card')) {
      used.contactForm = true
      return `${pad}<div className="form-card">\n${pad}  <ContactForm />\n${pad}</div>`
    }
    const tag = n.nodeName === 'a' && mapHref(attrOf(n, 'href')).internal ? 'Link' : n.nodeName
    if (tag === 'Link') used.link = true
    if (VOID.has(n.nodeName)) return `${pad}<${tag}${attrs(n)} />`
    const kids = children(n, depth + 1)
    if (!kids.length) return `${pad}<${tag}${attrs(n)}></${tag}>`
    const inline = kids.every((k) => !k.includes('\n')) && kids.join('').length < 100
    if (inline) return `${pad}<${tag}${attrs(n)}>${kids.map((k) => k.trim()).join('')}</${tag}>`
    return `${pad}<${tag}${attrs(n)}>\n${kids.join('\n')}\n${pad}</${tag}>`
  }

  function children(n, depth) {
    const pad = '  '.repeat(depth)
    const list = (n.childNodes || []).filter((c) => c.nodeName !== '#comment')
    const out = []
    list.forEach((c, i) => {
      if (c.nodeName === '#text') {
        if (!c.value.replace(/[ \t\n\r\f]/g, '')) {
          const prev = list[i - 1], next = list[i + 1]
          const inlineNeighbour = [prev, next].some((x) => x && (x.nodeName === '#text' || INLINE.has(x.nodeName)))
          if (inlineNeighbour && prev && next) out.push(`${pad}{' '}`)
          return
        }
        const ws = /[ \t\n\r\f]/
        let v = textNode(c.value).replace(/^ +| +$/g, '').replace(/\u00a0/g, '&nbsp;')
        if (ws.test(c.value[0]) && i > 0) v = "{' '}" + v
        if (ws.test(c.value.at(-1)) && i < list.length - 1) v = v + "{' '}"
        out.push(pad + v)
        return
      }
      out.push(el(c, depth))
    })
    return out
  }

  const body = children(main, 3).join('\n')
  return { defaults, body, used, insights }
}

const files = fs.readdirSync(SRC).filter((f) => f.endsWith('.html')).sort()
const allDefaults = {}
let allInsights = []
let homeTitles = []
for (const file of files) {
  const key = keyOf(file)
  const { defaults, body, used, insights } = convert(fs.readFileSync(path.join(SRC, file), 'utf8'), file)
  allDefaults[key] = defaults
  if (file === 'ideas.html') allInsights = insights
  if (file === 'index.html') homeTitles = insights.map((i) => i.title)
  const imports = [
    "import type { Metadata } from 'next'",
    used.link && "import Link from 'next/link'",
    `import { getPageCopy, pageMetadata${used.settings ? ', getSettings' : ''}${used.insights ? ', getInsights' : ''} } from '@/lib/content'`,
    used.insights && "import { InsightsGrid } from '@/components/InsightsGrid'",
    used.contactForm && "import { ContactForm } from '@/components/ContactForm'",
  ].filter(Boolean)
  const loads = [
    'const copy = await getPageCopy(KEY)',
    used.settings && 'const s = await getSettings()',
    used.insights && (key === 'home' ? 'const insights = await getInsights({ homeOnly: true })' : 'const insights = await getInsights()'),
  ].filter(Boolean)
  const tsx = `${imports.join('\n')}

// Ported from legacy/v2/${file} by scripts/port-v2.mjs. Edit freely; hero copy and SEO come from Payload (Page copy).
const KEY = '${key}'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function ${compName(key)}() {
  ${loads.join('\n  ')}
  return (
    <>
${body}
    </>
  )
}
`
  const dir = key === 'home' ? APP : path.join(APP, key)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'page.tsx'), tsx)
  console.log(`${file} -> ${path.relative(ROOT, dir)}/page.tsx`)
}

fs.mkdirSync(path.join(ROOT, 'src/content'), { recursive: true })
fs.writeFileSync(
  path.join(ROOT, 'src/content/page-defaults.ts'),
  `// Generated by scripts/port-v2.mjs from the V2 demo. These are fallbacks: Payload "Page copy" entries override them.
export type PageDefaults = {
  route: string
  metaTitle: string
  metaDescription: string
  navActive: string | null
  heroCaps?: string
  heroTitle?: string
  heroTitleEm?: string
  heroLead?: string
}

export const pageDefaults = ${JSON.stringify(allDefaults, null, 2)} satisfies Record<string, PageDefaults>

export type PageKey = keyof typeof pageDefaults
`,
)
fs.mkdirSync(path.join(ROOT, 'src/seed'), { recursive: true })
fs.writeFileSync(path.join(ROOT, 'src/seed/insights.json'), JSON.stringify(allInsights.map((i) => ({ ...i, showOnHome: homeTitles.includes(i.title) })), null, 2) + '\n')
console.log(`defaults: ${Object.keys(allDefaults).length} pages, insights: ${allInsights.length}`)
