# Project Instructions

- Read `SHALOM_TREKS_BRD_NEXTJS_SQLITE.md` before implementing product work.
- Keep work phase-scoped. Do not implement later phases without explicit approval.
- Mark requirements CONFIRMED, PROPOSED, or OPEN DECISION; do not invent business policies.
- Keep domain logic, UI, route handlers, and Prisma repositories separate.
- Validate every server mutation with Zod or an equivalent schema and authorize protected operations server-side.
- Import database access only from server code. Never expose secrets or database access to client components.
- Use precise integer-minor-unit or decimal money representations for authoritative pricing.
- Do not simulate payment success, inventory, exchange rates, WhatsApp delivery, AI facts, or analytics.
- Add migrations for schema changes and tests for behavior. Keep development seed data synthetic.
- Preserve English/Hebrew localization and verify Hebrew RTL for user-facing changes.
- After each phase, report changed files, commands/tests, limitations, unresolved decisions, and the next recommended phase.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
