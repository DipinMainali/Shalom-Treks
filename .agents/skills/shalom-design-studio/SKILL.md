---
name: shalom-design-studio
description: >-
  Runbook for authoring, rendering, auditing, and visually QA-ing standalone
  Figma-style HTML/CSS artboards in the Shalom Treks `design/` folder. Use when
  creating, modifying, re-rendering, or reviewing design system boards, desktop,
  mobile (390px), or Hebrew RTL artboards under `design/`.
---

# Shalom Treks Design Studio Runbook

## Rules & Conventions
- Read `design/README.md`, `design/tokens.css`, `design/components.css`, and `design/research/psychology-principles.md` first.
- Keep `design/` strictly isolated from `src/`, `prisma/`, `messages/`, and `public/`.
- Every artboard requires: `.sample-tag`, `<!-- PSYCH: P... -->`, `<span class="placeholder-val">[...]</span>` for unconfirmed licences/partners, `<span class="proposed-flag">Proposed</span>` on unapproved operational features (`O1`, `O2`, `M-O1`, `M-O2`), and zero banned colors (no yellow/amber/gold/emerald/teal/green).
- In Hebrew RTL (`lang="he" dir="rtl"`), use logical CSS properties (`inset-inline-*`, `padding-inline`), flip forward arrows (`←`), and wrap prices, altitudes, dates, and codes in `<bdi dir="ltr">`.

## Rendering & Chrome RTL Capture Pitfalls
- Run `node design/render.mjs <filter>` (or unfiltered for all frames).
- **RTL Chrome bug:** Never pass `captureBeyondViewport: true` or `clip` to `Page.captureScreenshot` after `Emulation.setDeviceMetricsOverride({ width, height })` — headless Chrome clips `<html dir="rtl">` desktop pages into `18–61 KB` blank PNGs. Always capture `{ format: "png" }` directly and wait for `img.complete && img.naturalWidth` (25s timeout).
- **Parallel safety:** Keep concurrent `run_workflow` rendering batches to `<= 7` designers, wrap each agent in a retry helper (re-raising `BudgetExceeded` / never swallowing `BaseException`), use PID-mixed DevTools ports in `render.mjs`, and only write `_render-report.json` on unfiltered runs.

## Verification Gate
1. Inspect exported PNGs in `design/exports/` (use `sharp` crops for tall pages, then delete temporary `_crop*.png` files). Confirm every PNG is non-blank (`> 100 KB` for full frames) with zero clipped labels or horizontal overflow.
2. Run `node design/audit.mjs` — must exit `0` with zero errors.
3. Run `node design/build-index.mjs` — confirm frame count matches expected artboards in `design/index.html`.
4. Before embedding screenshots in conversation artifacts, copy them into `<artifactDir>/previews/` first.
