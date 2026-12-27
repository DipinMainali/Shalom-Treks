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

## Verified Engineering & Design Guardrails

- **Strict palette guard:** Never use yellow, amber, gold, emerald, teal, or green tokens/hexes (`#fbbf24`, `#f59e0b`, `#fcd34d`, `#fde68a`, `#d97706`, `#b45309`, `#eab308`, `#facc15`, `#ca8a04`, `#b4f5e9`, `amber-*`, `yellow-*`, `emerald-*`, `teal-*`, `dark:bg-slate-900`) in app UI, SVGs, charts, or `design/` artboards. Use Glacier Cyan + Himalayan Navy for positive/confirmed states.
- **Tailwind v4 `scripts/build-css.js` comma rule:** `scripts/build-css.js` omits commas in its arbitrary-value scanner, silently dropping nested utilities such as `w-[min(420px,calc(100vw-2rem))]` or `lg:grid-cols-[19.5rem_minmax(0,1fr)]`. Put those rules in explicit semantic classes inside `src/app/globals.css` or `src/app/site-chrome.css` and run `node scripts/build-css.js`.
- **Unlayered `:focus-visible` rule:** `src/app/globals.css` defines an unlayered `:focus-visible` outline that overrides Tailwind `outline-none`. Custom focus wrappers (e.g., `.chat-composer-input`) must explicitly override `:focus-visible { outline: none; outline-offset: 0; box-shadow: none; }`.
- **Decoupled catalog / Workers safety:** Never assume local SQLite or native Node addons (`better-sqlite3`, `@node-rs/argon2`) exist on Vercel or Cloudflare Workers. Route public catalog reads through `getCatalogDataSource()` (`api` / `prisma` / `unconfigured`), keep native addons aliased in `vite.config.ts`, and render honest empty states when unconfigured.
- **Windows PowerShell 5.1 execution:** Never use `&&`, `||`, or `npm.ps1`/`npx.ps1`. Use `;` and invoke `node node_modules/...` directly or `npm.cmd`/`npx.cmd`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
