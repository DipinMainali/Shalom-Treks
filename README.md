# Shalom Treks

Shalom Treks is a bilingual travel platform built on the approved Next.js + TypeScript + Tailwind CSS + SQLite + Prisma stack. Public trip discovery, localized landing pages, and protected admin operations are implemented in small phases.

## Architecture

- **Web:** Next.js App Router, React Server Components by default, TypeScript strict mode.
- **Localization:** `/en` and `/he` route segments, JSON message catalogs, and document-level `lang`/`dir`. Hebrew is RTL. `/` currently redirects to `/en` as a provisional default.
- **UI:** Tailwind CSS 4 design tokens and shadcn-compatible primitives in `src/components/ui`. Add components locally as needed; keep feature-specific UI with its feature.
- **Validation:** Zod schemas in the shared `src/lib` layer; server-only environment parsing in `src/lib/env.ts`.
- **Database:** Prisma 7 with SQLite and the `better-sqlite3` adapter. Database access is server-only in `src/server/db`; Prisma schema and migrations are in `prisma/`.
- **Tests:** Vitest unit tests under `tests/`. Playwright and journey tests belong in a later phase when user journeys exist.

### Folder responsibilities

```text
prisma/                 Schema, migrations, and synthetic development seed
messages/               English and Hebrew UI dictionaries
src/app/                App Router entry points; [locale] owns localized document metadata
src/components/ui/      Reusable, accessible presentational primitives
src/features/           Future business-domain modules; add only when implemented
src/server/db/          Server-only Prisma client and future repositories
src/lib/i18n/           Locale types, direction, and message lookup
src/lib/                 Environment validation and shared utilities
tests/unit/              Fast isolated foundation/domain tests
```

Keep domain calculations independent of React and Prisma. Route handlers/server actions should validate at the server boundary and call domain services; repositories should own database queries. Never import `src/server` into client components.

## Requirements Status

| Requirement                                                   | Status        | Phase 0 handling                                               |
| ------------------------------------------------------------- | ------------- | -------------------------------------------------------------- |
| Israeli travelers; English and Hebrew                         | CONFIRMED     | `en` and `he` routes and dictionaries                          |
| Hebrew RTL                                                    | CONFIRMED     | `<html dir="rtl">` for Hebrew                                  |
| Next.js App Router, TypeScript, SQLite, Prisma                | CONFIRMED     | Foundation selected and configured                             |
| Admin sign-in, short-lived access and rotating refresh tokens | CONFIRMED     | Database-backed admin identities and server-side authorization |
| Admin MFA                                                     | DEFERRED      | Not enabled in this phase                                      |
| Default locale `/en`                                          | PROPOSED      | Used for `/` redirect; requires business confirmation          |
| One base currency vs configured currency prices               | OPEN DECISION | No currency/pricing model created                              |
| Hosting persistence, backups, concurrency                     | OPEN DECISION | Must be resolved before production SQLite deployment           |
| Booking, payment, AI, WhatsApp, analytics providers           | OPEN DECISION | No integrations or success mocks added                         |
| Trip, pricing, enquiry, booking schema                        | Later phase   | Deferred to Phase 1 domain-model review                        |

No open decision blocks this technical foundation. The default locale and SQLite deployment target must be confirmed before the corresponding production behavior is finalized.

## Local Setup

Prerequisites: Node.js 24 LTS (or a compatible supported release), npm, and a persistent local filesystem for SQLite.

```powershell
npm install
Copy-Item .env.example .env
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

> **Windows PowerShell note:** If PowerShell restricts `.ps1` execution scripts (`PSSecurityException`), run with `npm.cmd` (e.g. `npm.cmd run dev`, `npm.cmd test`, `npm.cmd run build`).

Open `http://localhost:3000`; it redirects to `/en`. Hebrew is available at `/he`.

## Admin access

Admin pages are available at `/en/admin` and `/he/admin`; sign-in is at
`/[locale]/admin/login`. Admin accounts are stored in SQLite and are never
created by the development seed. Create an account explicitly:

```powershell
$env:ADMIN_BOOTSTRAP_EMAIL = Read-Host "Admin email"
$securePassword = Read-Host "Admin password (14+ characters)" -AsSecureString
$passwordPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword)
try {
  $env:ADMIN_BOOTSTRAP_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($passwordPointer)
  npm.cmd run admin:create
} finally {
  [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($passwordPointer)
  Remove-Item Env:ADMIN_BOOTSTRAP_EMAIL -ErrorAction SilentlyContinue
  Remove-Item Env:ADMIN_BOOTSTRAP_PASSWORD -ErrorAction SilentlyContinue
}
```

Set `ADMIN_ACCESS_TOKEN_SECRET` to a unique random secret of at least 32 bytes
in the runtime environment before signing in. Generate one with:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

The admin session uses a 10-minute signed access JWT and a 7-day opaque refresh
token. Both are HttpOnly, SameSite=Lax cookies (Secure in production); refresh
tokens are stored only as SHA-256 digests in the database and rotated on refresh.
Admin pages and staff-only mutations verify the session on the server. Sign-in
failures are rate-limited per normalized email (five failures in 15 minutes),
and stale attempt records are pruned on sign-in. MFA is not enabled in this
phase; secure deployment still requires HTTPS and a strong secret.

Useful checks:

```powershell
npm run lint
npm run typecheck
npm test
npm run format:check
npm run build
```

The checked-in `.env.example` contains placeholders only. Keep `.env` local. Do not commit database files or credentials.

## Database Workflow

- Edit `prisma/schema.prisma`; do not change a production database manually.
- Create and apply a development migration with `npm run db:migrate -- --name <description>`.
- Apply reviewed migrations in deployment with `npm run db:deploy`.
- Regenerate the generated client with `npm run db:generate` after schema changes.
- Seed only synthetic development data with `npm run db:seed`.

Phase 0 has only a generic `SystemSetting` table so migration, adapter, and seed mechanics can be verified without inventing trip or pricing policy. The SQLite file defaults to `prisma/dev.db` and is ignored by Git.

SQLite is suitable for local development and a controlled early deployment only when the host provides durable storage, backups/restore, and a compatible single-writer/concurrency strategy. Do not place this file on ephemeral serverless storage or an unverified shared network filesystem. Reassess PostgreSQL before multi-instance or high-concurrency booking writes.

## Version Baseline

Versions selected during Phase 0: Next.js `16.4.3`, React `19.3.0`, TypeScript `5.x`, Tailwind CSS `4.x`, Prisma and `@prisma/client` `7.10.1`, Zod `4.x`, and Vitest `5.x`. The lockfile records exact resolved package versions. Upgrade these together and verify compatibility before changing major versions.

## Next Phases

1. **Phase 1:** Review domain relationships and implement trips, departures, services, pricing concepts, enquiries, and booking models as incremental migrations.
2. **Phase 2:** Build the production design system and responsive public shell using approved brand assets.
3. **Phase 3 onward:** Pricing, quotations/bookings, integrations, and analytics only after their listed decisions are approved.

Do not claim payment, availability, exchange-rate, notification, AI, or analytics behavior until a real approved integration exists and has been tested.

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
