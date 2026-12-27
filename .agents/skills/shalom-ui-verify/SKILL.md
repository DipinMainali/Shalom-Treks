---
name: shalom-ui-verify
description: >-
  Verification runbook for user-facing Next.js UI, CSS, localization (EN LTR /
  HE RTL), and Cloudflare Workers (`vinext`) compatibility in Shalom Treks. Use
  whenever editing UI components, stylesheets, pages, or translations in `src/`
  or `messages/` while preserving existing backend functionality.
---

# Shalom Treks UI & Bilingual Verification Runbook

## Preserve Functionality Check
- When improving user-facing pages only, do not alter Prisma schemas, API contracts, server mutation validation (Zod), pricing calculations, RBAC checks, or `getCatalogDataSource()` behavior.
- Never fabricate reviews, inventory, prices, licence numbers, FX rates, or WhatsApp delivery.

## Build & Automated Test Chain (Windows PowerShell 5.1)
Run directly with `node` (never `&&`, `||`, or `npm.ps1`):
1. Rebuild Tailwind CSS v4 output after any class/CSS change:
   `node scripts/build-css.js`
2. Refresh Next.js types if route files changed, then typecheck:
   `node node_modules/next/dist/bin/next typegen; node node_modules/typescript/bin/tsc --noEmit`
3. Lint modified files:
   `node node_modules/eslint/bin/eslint.js <paths...>`
4. Run unit tests covering palette guard, EN/HE key parity, pricing, discovery, chat, and portal:
   `node node_modules/vitest/vitest.mjs run`
5. Verify Cloudflare Workers (`vinext`) bundle stays free of native `.node` leaks:
   `node node_modules/vite/bin/vite.js build`

## Live EN & HE RTL Visual Verification
- Verify both `/en/...` (`dir="ltr"`) and `/he/...` (`dir="rtl"`) at Desktop (`1440×900`) and Mobile (`390×844`):
  - Zero browser console errors and zero broken images (`naturalWidth > 0`).
  - Zero horizontal overflow (`scrollWidth <= clientWidth`).
  - Proper RTL anchoring, mirrored directional icons, isolated LTR prices/codes/altitudes, and untruncated localized headings.
