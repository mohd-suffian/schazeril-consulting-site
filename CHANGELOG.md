# Changelog

All notable changes to the Schazeril Consulting website. Versions follow MAJOR.MINOR.PATCH. Pre-launch versions are 0.x; the first production release is 1.0.0.

## [Unreleased]

### Changed (phase 1 scope, SOW-2026-0001 v2.1, and SC feedback of 15 Nov 2026)
- Pages restructured to the SOW page inventory inside the four-pillar navigation (Home, Ideas, Diagnosis, Dialogue, Transform).
- New pages: Founder, Books (modal per book with a shareable link), Video Podcasts, Insight article template.
- Transform is the How We Help page, with the Executive Advisory one-pager PDF download.
- About covers positioning, approach and the three core offerings in brief; the founder profile moved to its own page.
- Removed the four situation pages and the program page (not in phase 1); their addresses redirect to Transform or Diagnosis.
- Brand: homepage headline "Building Organizations That Perform." with the supporting statement; "Start a Conversation" everywhere;
  SCHAZERIL CONSULTING in capitals and SCHAZERIL CONSULTING PLT in the footer; horizontal logo lockup in header and footer;
  new closing section on every page.
- American English throughout (organization, program, behavior, inquiry).
- Founder page, About and Home founder card aligned with SC's Corporate Profile 2026: career dates and titles at PETRONAS
  Chemicals Group Berhad, key impact figures, core expertise, education (MPhil in progress, BSc Electrical Engineering),
  honors and HRD Corp accreditation; quote taken from SC's own profile text; office address on the Contact page.
- Header logo reduced to 40px (38px on mobile) so the wordmark sits in proportion with the menu text (option 3).
- Legal pages: SCHAZERIL CONSULTING PLT in capitals, full office address in the Privacy Policy, email in contact lines,
  registrations and payments marked as not yet offered, last updated 19 Dec 2026. Drafts v0.1 sent for adviser review.
- Logo: header and footer lockups rebuilt from SC's own file (15 Nov) in SC's navy #11305F, with more space between mark and
  name for small sizes; header logo enlarged from 46px to 56px (44px on mobile). The coming soon page is unchanged.

### Added
- Content panel for the Handover Test: Insights with draft, publish and unpublish, article body and cover; Books with cover,
  synopsis and purchase links; Video podcasts from YouTube links (privacy-enhanced embeds).
- Site settings: email on the contact page, Executive Advisory one-pager upload, Google Analytics ID (loads only when set).
- Starter content loads once per database, versioned (insights, then books); existing cards keep their published state on upgrade.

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
