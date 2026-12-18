# Schazeril Consulting website

Website for Schazeril Consulting PLT. Built and maintained by KL Tech.

Stack: Next.js 16, Payload CMS 3, PostgreSQL 16, Docker. Node 22, pnpm 10.

## Branches and versions

| Branch / tag | Purpose |
|---|---|
| `develop` | All new work. Every push deploys to staging. |
| `main` | Approved work only. Until go-live, GitHub Pages serves the static demo from `main` at sc.dn-lab.my. |
| `vX.Y.Z` tags | Releases. A tag deploys to production after manual approval. |

The version lives only in `package.json`. To release: `pnpm version:set 1.0.0`, add the CHANGELOG entry, merge to `main`, tag `v1.0.0`.

## Project layout

```
src/app/(frontend)/   Public pages (ported from legacy/v2), layout, contact form action, /api/health
src/app/(payload)/    Payload admin at /admin and API at /api (generated, do not edit)
src/collections/      Page copy, Insights, Enquiries, Media, Users
src/globals/          Contact details
src/content/          Built-in page text (fallback when a CMS field is empty)
src/components/       Header, footer, Ideas grid, contact form, page scripts
src/migrations/       Database migrations (applied on app start in production)
deploy/               Server compose file and deploy script
scripts/              Smoke test, version script, V2 port script (one-off record)
legacy/               Static demos: v1, v2, coming soon page
```

## What the CMS edits (hybrid)

Page layouts stay in code. In `/admin` SC can edit:

- **Page copy**: browser title, search description and top banner text per page. Empty fields keep the built-in text.
- **Insights**: the cards on the Ideas page and the three on the home page.
- **Contact details**: phone, WhatsApp, LinkedIn, office, footer tagline.
- **Enquiries**: messages from the Talk to SC form (read only for the public API).

## Local development

```bash
cp .env.example .env            # set DATABASE_URL to a local Postgres and a PAYLOAD_SECRET
pnpm install
pnpm dev                        # http://localhost:3000, admin at /admin (create the first user there)
pnpm seed                       # once: loads the Ideas cards from the V2 demo
```

In dev, Payload pushes schema changes to the local database automatically. Before committing a schema change, run `pnpm migrate:create <name>` and commit the new file in `src/migrations/`.

Checks before a pull request: `pnpm lint && pnpm typecheck && pnpm build`, then `pnpm start` and `pnpm test:smoke`.

## Pipeline

`.github/workflows/pipeline.yml`, following the KL Tech DevOps standard:

1. **check** (every push and PR): lint, type-check, gitleaks, `pnpm audit`, build, smoke test of the production build against Postgres.
2. **image**: Docker build, Trivy scan (fails on fixable critical/high), push to `ghcr.io/mohd-suffian/schazeril-consulting-site:sha-<7>`, cosign sign and verify.
3. **staging**: on `develop`, SSH deploy plus smoke test. Skipped until `STAGING_HOST` is set.
4. **production**: on `v*.*.*` tags, same image, waits for approval on the `production` environment.

GitHub settings needed (repo > Settings):

| Kind | Name | Value |
|---|---|---|
| Variable | `DEPLOY_USER` | Deploy user on the servers |
| Variable | `STAGING_HOST`, `STAGING_URL` | Hetzner staging host, staging URL |
| Variable | `PRODUCTION_HOST`, `PRODUCTION_URL` | Production host, live URL |
| Secret | `DEPLOY_SSH_KEY` | Private key limited to running `deploy.sh` |
| Secret | `DEPLOY_KNOWN_HOSTS` | `ssh-keyscan` output for both hosts |
| Environment | `production` | Required reviewer: Suffian |

## Server setup (once per server)

1. Install Docker Engine and the Compose plugin. Take a server snapshot first.
2. `mkdir -p /srv/sc-web/staging` (or `production`), copy `deploy/compose.yaml` into it and `deploy/deploy.sh` to `/srv/sc-web/deploy.sh`.
3. Create `.env` there with `chmod 600`: `PAYLOAD_SECRET`, `POSTGRES_PASSWORD`, `NEXT_PUBLIC_SERVER_URL`, `APP_PORT`.
4. Log in to GHCR with a read-only token: `docker login ghcr.io`.
5. Nginx proxies the domain to `127.0.0.1:$APP_PORT`, with a Let's Encrypt certificate.
6. Backups: nightly `pg_dump` and the `media` volume to off-site storage (restic), per the DevOps standard.

Rollback: `deploy.sh <env-dir> <previous-tag>`. `releases.log` in the env dir lists past tags. A pre-deploy database dump is in `backups/`.

## Delivery

Built with the KL Tech Agentic Coding Framework. Every change is reviewed by a KL Tech engineer before it reaches `main`.

## Photography

Photos in the legacy demos are free under the Unsplash License: Igor Savelev, Elliot Andrews, Filipe Freitas, Vitaly Gariev. Swap for client-owned photography when available.
