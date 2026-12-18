# Changelog

All notable changes to the Schazeril Consulting website. Versions follow MAJOR.MINOR.PATCH. Pre-launch versions are 0.x; the first production release is 1.0.0.

## [Unreleased]

### Added
- Starter Ideas cards load automatically the first time the app starts on a new database (once only; deleted cards stay deleted).

## [0.3.0] - 2026-12-18 (develop, not released)

### Added
- Next.js 16 + Payload CMS 3 + PostgreSQL app at the repo root, replacing the static demo.
- All 15 V2 demo pages ported to Next.js routes with clean URLs (no `.html`), same markup and stylesheet.
- Payload CMS (hybrid): page copy (SEO title, description and top banner per page), Ideas cards, contact details, contact form enquiries, media, users.
- Contact form saves enquiries to the database (admin-only, honeypot spam check, topic preselect from `?topic=`).
- Docker image (standalone output), server compose file, deploy script with pre-deploy database dump, health check and rollback.
- GitHub Actions pipeline: lint, type-check, secret scan, dependency audit, build, smoke test, image build, Trivy scan, GHCR push, cosign signing and verification, staging and production deploy jobs.
- `/api/health` endpoint, smoke test script, version script.

### Changed
- Static demos moved to `legacy/` (V1, V2, coming soon page). GitHub Pages still serves `main` unchanged.

## [0.2] - 2026-11-30 (tag `v0.2`, commit dbdb57f)
- V2 static demo under `/v2` and the coming soon page.

## [0.1] - 2026-11-15 (tag `v0.1`, commit bc8ea69)
- First static demo.
