// Smoke test against a running site. Usage: BASE_URL=http://localhost:3000 node scripts/smoke.mjs
const BASE = process.env.BASE_URL || 'http://localhost:3000'
const checks = [
  ['/', 'Building Organizations'],
  ['/ideas', 'Executive Insights'],
  ['/ideas/books', 'Enough Change'],
  ['/ideas/books/enough-change', 'book-modal'],
  ['/ideas/podcasts', 'Video Podcasts'],
  ['/diagnosis', 'Diagnosis'],
  ['/dialogue', 'Three ways to engage'],
  ['/transform', 'Three ways to move forward'],
  ['/transform/capability', 'Flagship integrated programs'],
  ['/about', 'Three ways to engage'],
  ['/founder', 'Schazeril Shamsuddin'],
  ['/contact', 'Send inquiry'],
  ['/privacy', 'Privacy Policy'],
  ['/confidentiality', 'Confidentiality'],
  ['/terms', 'Terms'],
  ['/situation-growth', 'Three ways to move forward'],
  ['/admin/login', null],
]
let failed = 0
for (const [path, text] of checks) {
  const res = await fetch(BASE + path, { redirect: 'follow' })
  const body = await res.text()
  const ok = res.status === 200 && (!text || body.includes(text))
  if (!ok) failed++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${res.status} ${path}`)
}
const nf = await fetch(BASE + '/no-such-page')
if (nf.status !== 404) failed++
console.log(`${nf.status === 404 ? 'ok  ' : 'FAIL'} ${nf.status} /no-such-page (expect 404)`)
const h = await fetch(BASE + '/api/health')
const hj = await h.json().catch(() => ({}))
if (!hj.ok) failed++
console.log(`${hj.ok ? 'ok  ' : 'FAIL'} ${h.status} /api/health ${JSON.stringify(hj)}`)
if (failed) {
  console.error(`${failed} check(s) failed`)
  process.exit(1)
}
console.log('All smoke checks passed')
