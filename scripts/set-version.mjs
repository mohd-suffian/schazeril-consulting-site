// Single source of the version: package.json. Usage: node scripts/set-version.mjs 0.4.0
// Then add the CHANGELOG entry, commit, and tag v<version> when the release is approved.
import fs from 'node:fs'
const v = process.argv[2]
if (!/^\d+\.\d+\.\d+$/.test(v || '')) {
  console.error('Usage: node scripts/set-version.mjs MAJOR.MINOR.PATCH')
  process.exit(1)
}
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'))
const old = pkg.version
pkg.version = v
fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n')
const log = fs.readFileSync('CHANGELOG.md', 'utf8')
if (!log.includes(`## [${v}]`)) console.warn(`CHANGELOG.md has no "## [${v}]" entry yet`)
console.log(`Version ${old} -> ${v}. Tag after approval: git tag -a v${v} -m "Release ${v}"`)
