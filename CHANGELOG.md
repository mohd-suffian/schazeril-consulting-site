# Changelog

All notable changes to the Schazeril Consulting website. Versions follow MAJOR.MINOR.PATCH. Pre-launch versions are 0.x; the first production release is 1.0.0.

## [Unreleased]

### Added
- "Don't count me" link: opening any page with `?notrack=1` keeps that browser out of Google Analytics, `?notrack=0` counts it
  again. A short message confirms the choice.

### Changed
- Privacy Policy, section 06: names Google Analytics, its cookies and processing outside Malaysia.

## [0.4.0] - 2026-12-25 (staging, for SC review)

### Changed (SC feedback of 24 Dec 2026)
- Capability Development: each dimension has one solid color (navy, dark gold, teal) used on its card label, top edge and
  every program tag, so the link between dimensions and programs is clear. Teal is new to the site palette.
- Capability Development: SC's introduction to the three dimensions added above the cards. Dimension and flagship cards
  share a color per dimension, and the tags in the key and on the flagship programs link to the dimension card.

### Added (spam protection)
- ALTCHA check on the contact form: an "I'm not a robot" box that the visitor's browser verifies with a short proof-of-work (about 1 to 3 seconds), starting when they first click into the form. Self-hosted: no cookies, no third-party service, no puzzles. The server rejects any inquiry without a valid, unexpired, unused solution. Works alongside the existing hidden honeypot field.

### Changed (SC feedback of 23 Dec 2026)
- Capability Development: each program shows its primary focus (Leadership, Organization or Individual) as a small tag, with a key above the flagship programs.

### Added (inquiry email alerts)
- Each new inquiry from the Start a Conversation form is emailed to the addresses in `ENQUIRY_ALERT_TO`, with readable labels, Malaysia time, the visitor as Reply-To and a link to the inquiry in the admin.
- The alert is a branded HTML email (navy header, details table, message panel, Reply and Open in admin buttons) with a plain-text version for email apps that show text only.
- Optional thank-you email to the person who sent the form, switched on and worded in the admin (Site settings > Thank-you email to the sender). Off by default. It never repeats their message, and is limited to one per address and three per IP an hour. Replies go to SC's public email.
- The email is sent after the visitor sees the thank-you message, and a mail failure never loses the inquiry.
- Two ways to send, chosen in the server `.env`: SMTP (interim, Google Workspace relay as noreply-sc@kltech.my) or Microsoft Graph (final, noreply@schazerilconsulting.com in SC's Microsoft 365). Setup in docs/email-alerts.md.

### Changed (SC confirmations of 21 Dec 2026)
- American English: "organization-wide" on How We Help and About, "program" in the Executive Advisory text on How We Help.
- Founder: MPhil reads "Master of Philosophy (Management) – In Progress", with no years.
- Footer tagline is "Delivering High-Performance EXOSYSTEM™" only.
- Books: the cover in the book pop-up keeps its proportions instead of being cut off at the sides.

### Changed (SC Dialogue copy, 23 Dec 2026)
- Dialogue page rewritten from SC's "SC Webpage - Dialogue Page copy.docx": new banner ("Creating Space for Better
  Conversations."), three ways to engage (Scaling Without Chaos, Transformation That Sticks, Book Dialogues), who
  should engage, and a "Start a Dialogue" closing. The sample sessions, photo slots and Formats section are removed.
- Closing call to action takes optional wording per page; the default is unchanged.
- "queueing" changed to the more common American "queuing" on Home, Ideas and How We Help.
- Pipeline: the check job fetches full history so the secret scan works when a push has more than one commit.

### Changed (staging clean-up, 23 Dec 2026)
- How We Help: Our approach section re-laid out to read in order: intro, the four EXOSYSTEM elements across the full
  width, then how they work together beside the three points. Copy unchanged.
- Dialogue: the sample upcoming sessions and the photo placeholders are hidden until SC supplies dates and photos; the
  Scaling Without Chaos section runs full width meanwhile. The link to Capability Development moved under Formats.
- Ideas: the note about Sample items shows only when a Sample item is published.
- Books: a book without purchase links reads "Read the synopsis" instead of "Synopsis and where to buy".

### Added (SC direction of 22 Dec 2026)
- Capability Development and Learning Programs page at /transform/capability: SC's philosophy (Leadership, Organization,
  Individual), three flagship integrated programs, five focused modules and customized learning pathways. Each program
  links to a Contact inquiry; program detail pages stay deferred under the SOW. Page copy (SEO and banner) is editable
  in the CMS; migration 20261223_040551_capability_page adds the page to Page copy, existing content is unchanged.
- How We Help: the old programs section is replaced by a link to the new page. Footer and the Dialogue page link to it;
  the old /programme-transformation-orchestration-lab address now redirects there.

### Changed (SC feedback of 20 Dec 2026)
- Hidden until SC has content: client testimonials on Home, the SC | Outside-In, Articles and Research and Podcasts and
  Videos insight categories (filters and cards), the video podcasts card and the Video Podcasts footer link (both return
  once an episode is published), and the Evidence of impact section on How We Help.
- Every ™ shows as superscript, including the footer tagline and insight titles from the CMS.
- Offer names updated to Conversation & Executive Dialogue, Enterprise Transformation Orchestration and Executive Advisory
  on How We Help, About, the Contact form topic list and the How We Help search description.
- LinkedIn links in the footer and on the Contact page go to Schazeril Shamsuddin's personal profile.
- Favicon uses SC's own icon marks (navy on light browser themes, white on dark).
- Home: new Executive Insights introduction; new Experience text; stats are 25+ years corporate experience, 22 years
  leading and designing transformation and 2 books; Executive Insights cards always read EXECUTIVE INSIGHTS.
- Books without purchase links show Coming soon; book tiles show the subtitle and the first paragraph of the synopsis.
- How We Help: Our Approach and "Three ways to move forward" rebuilt with SC's copy, including the SWC, TTS and Book
  Dialogues engagements; each "Discuss this offering" link preselects its own Contact topic; Enterprise AI Ethics renamed,
  AI & Organizational Readiness Lab removed, Beyond Individuals: Building Capability That Endures added; the Executive
  Advisor one-pager download accepts an image as well as a PDF.
- Ideas: Executive Insights header line replaced with SC's text.
- Founder: Lead Design Change dates 2018 to 2021, Head OeXMS dates 2012 to 2018, MPhil "Since 2020, expected 2027".
- Diagnosis: page reduced to SC's OED text and a Start a Conversation call to action.
- LinkedIn QR code to Schazeril's personal profile on the Contact page and in the footer (desktop only, as on the coming
  soon page), as asked in SC's 20 Dec email.
- Insights have an Order field (for example the issue number); lists show Order first, then newest first. Migration
  20261220_170723_insight_order adds the column; existing content is unchanged.
- Home: Executive Insights introduction laid out in two columns, heading and lead on the left, text and closing line on the right.
- Home stats follow SC's layout: number, unit (Years, Books) and a short label.
- Insights have an optional Full insight (PDF) file; the article page shows the title, date, text and a Download PDF
  button. Migration 20261220_174422_insight_pdf adds the field; existing content is unchanged.
- Footer: site version (for example v0.3.0) next to Powered by KL Tech; hovering it shows the build commit.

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
