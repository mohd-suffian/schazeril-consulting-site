<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Repo rules (KL Tech)

- Work on `develop`. Never push to `main` or create release tags without Suffian's approval.
- Commit trailer for this client: `Assisted-by: KL Tech Agentic Coding Framework`. No AI tool names in commits.
- No real enquiries, client personal data or secrets in prompts, fixtures or the repo. `.env` stays local.
- Pages must keep matching the V2 design in `legacy/v2`. Reuse `src/app/(frontend)/style.css` classes; do not add a CSS framework.
- Schema change: edit the collection, run `pnpm migrate:create <name>`, commit the migration.
- Before a commit: `pnpm lint && pnpm typecheck && pnpm build`.
- Update `CHANGELOG.md` under Unreleased for every user-visible change.
