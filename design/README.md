# Shalom Treks: Design System v2 "Summit Dawn"

High-fidelity, Figma-style HTML artboards for the next generation of the Shalom Treks product. **This folder is design only.** Nothing here is imported by the Next.js app.

- Open `index.html` in Chrome for the canvas of every frame, or browse `exports/*.png`.
- Re-render PNGs: `node design/render.mjs` (all) or `node design/render.mjs D5` (filter).
- Research: `research/market-gap-report.md`, `research/psychology-principles.md`.

## Designer conventions (MANDATORY for every artboard)

1. **File location and naming**
   - Design-system boards go in `system/S{n}-{slug}.html` (1440 wide).
   - Desktop pages go in `pages/desktop/{ID}-{slug}.html` (1440 wide).
   - Mobile pages go in `pages/mobile/M-{ID}-{slug}.html` (390 wide).
   - Hebrew RTL desktop goes in `pages/rtl/R-{ID}-{slug}.html`; Hebrew RTL mobile goes in `pages/rtl-mobile/`.
2. **Head boilerplate** (paths are relative to the file):
   ```html
   <!doctype html><html lang="en" dir="ltr"><head><meta charset="utf-8">
   <title>{ID} · {Title} — Shalom Treks Design v2</title>
   <link rel="stylesheet" href="../../tokens.css"><link rel="stylesheet" href="../../components.css">
   <style>/* page-specific styles only */</style></head>
   <body class="artboard artboard--desktop" data-frame="{ID}">
   <div class="sample-tag"><b>{ID}</b> · {Title} · Sample content</div>
   ```
   - System boards use `../tokens.css` and `class="artboard artboard--board"`.
   - Mobile uses `artboard--mobile`.
   - Hebrew uses `lang="he" dir="rtl"`.
3. **Never edit `tokens.css` or `components.css`.** Reuse their classes. Put page-specific CSS in the page's `<style>`, using tokens (`var(--…)`) only and no raw hex outside the token palette. Use logical properties (`inset-inline-start`, `margin-inline`, `padding-inline`) so RTL mirrors.
4. **Banned colours:** no yellow, amber, gold, emerald, teal or green anywhere (CSS, SVG, gradients). Positive/confirmed states use glacier + navy. The warm accent is **Ember `--ember-500`** (coral, CTAs and emotional moments) and **Rhododendron `--rhodo-500`** (community).
5. **Typography:** Fraunces display (`.display .h1 .h2 .h3`), Plus Jakarta Sans UI, Heebo / Frank Ruhl Libre for Hebrew, JetBrains Mono (`.mono`) for prices, altitudes, dates and references. Italic Ember accent (`.italic-accent`) for one emotional phrase per heading at most.
6. **Icons:** inline Lucide-style SVG: `<svg class="ico" viewBox="0 0 24 24"><path d="…"/></svg>` (stroke icons, no fills). No emoji as UI icons.
7. **Imagery:** only the verified sources below. Use generous, editorial photography. Hero images ≥ 1800 px wide; cards 800–1000.
   - Local (relative from pages: `../../assets/img/…`): `shalom_treks_logo_light.svg` (on dark), `shalom_treks_logo.svg` (on light), `himalayan-trekking-panorama.png`, `israel-nepal-flag-panorama.png`, isometric art `step-route-select.png`, `step-party-dates.png`, `step-addons-customize.png`, `step-review-quote.png`, 3D art `alpine-portal-pass.png`, `expedition-compass.png`, `himalayan-peak-diorama.png`, `himalayan-peak-island.png`, `ops-command-globe.png`, `trek-pack-gear.png`.
   - Unsplash (`https://images.unsplash.com/photo-{ID}?auto=format&fit=crop&w={W}&q=75`). Landscapes and trekking: `1574007768454-75b5d20f6454` (Everest prayer flags), `1751931628616-a359606b318c` (Annapurna flags), `1767676357790-2f74c4392da6` (cairn flags), `1777445364843-e9be30324685` (Khumjung trail), `1506905925346-21bda4d32df4` (alpine lake, peaks), `1544735716-392fe2489ffa` (Nepal stupa and prayer flags), `1519904981063-b0cf448d479e` (ridge hike), `1464822759023-fed622ff2c3b` (dramatic snow peaks), `1551632811-561732d1e306` (hikers on trail), `1486870591958-9b9d0d1dda99` (snow ridge), `1501555088652-021faa106b9b` (valley trekker), `1533130061792-64b345e4a833` (Annapurna peaks), `1585409677983-0f6c41ca9c3b` (Himalaya snow peak), `1504280390367-361c6d9f38f4` (tent view), `1605640840605-14ac1855827b` (Kathmandu stupa), `1526772662000-3f88f10405ff` (summit hiker), `1454496522488-7a8e488e8606` (blue-sky peak), `1483728642387-6c3bdd6c93e5` (snowy mountains), `1469474968028-56623f02e42e` (mountain landscape).
   - Portraits (illustrative guides and travellers): `1506794778202-cad84cf45f1d`, `1500648767791-00dcc994a43e`, `1507003211169-0a1dd7228f2d`, `1472099645785-5658abf4ff4e`, `1599566150163-29194dcaad36`, `1527980965255-d3b416303d12`, `1531427186611-ecfd6d936c79`, `1539571696357-5a69c17a67c6` (men); `1544005313-94ddf0286df2`, `1494790108377-be9c29b29330`, `1438761681033-6461ffad8d80`, `1534528741775-53994a69daeb`, `1517841905240-472988babdf9`, `1580489944761-15a19d654956`, `1529626455594-4ff0802cfb7e` (women). For reviewers prefer `.avatar-initials`.
8. **Data honesty (AGENTS.md):** all names, prices, ratings and dates are illustrative; the `sample-tag` is mandatory. Licence, registration, insurance partner and association numbers use `<span class="placeholder-val">[to supply]</span>`. Never claim real awards, partnerships or certifications. Features that need an operating decision carry `<span class="proposed-flag">Proposed</span>`. Scarcity (seats left) must read as live departure data, never as countdown timers.
9. **Psychology:** each page applies ≥ 2 patterns from `research/psychology-principles.md` (P1–P16). Add a slim `<!-- PSYCH: P1, P2, … -->` comment at the top of `<body>`.
10. **Quality bar:** match `pages/desktop/D1-home.html` (the reference). Use a floating glass nav (`.nav` on dark heroes or `.nav--light` on light pages), generous whitespace, editorial serif headings, alternating section surfaces (`.section`, `.section--sunk`, `.section--stone`, `.section--dark`) with no hard dividers, a rich footer (copy the D1 footer), real-looking UI states, and no lorem ipsum. Copy must be specific and human (trekking facts: altitudes, permits, teahouses, AMS, seasons).
11. **Verify:** run `node design/render.mjs {ID}`. Inspect the PNG in `exports/`, crop it with sharp if needed, fix overlaps, overflow, contrast and broken images, and re-render until clean (the render log prints `OK`).

## Nepal facts you may use (desk-researched, phrase carefully)
- A licensed guide via a registered agency is mandatory for foreign trekkers in most national parks and conservation areas (since 2023).
- Everest (Khumbu) uses a Sagarmatha National Park permit plus the Khumbu Pasang Lhamu Rural Municipality permit, not TIMS. Annapurna uses ACAP plus e-TIMS. Langtang uses Langtang NP plus e-TIMS.
- Peak climbing needs a refundable garbage deposit (about USD 500 for NMA peaks).
- Peak seasons are Mar–May and late Sep–Nov. Monsoon runs Jun–Sep and winter Dec–Feb (cold, clear, quieter).
- Altitudes: EBC 5,364 m, Kala Patthar 5,644 m, Thorong La 5,416 m, ABC 4,130 m, Kyanjin Ri 4,773 m, Gokyo Ri 5,357 m, Namche 3,440 m, Lukla 2,860 m.
- AMS guidance: above 3,000 m, sleep no more than ~300–500 m higher per day and add a rest day every ~1,000 m; Lake Louise score; descend if symptoms worsen.
- Israeli segment: post-army travel, Passover and Sukkot peaks, Chabad House in Kathmandu, kosher and Shabbat needs.
