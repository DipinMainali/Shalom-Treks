# Shalom Treks — Design System & All-Pages AI-Design Prompt Specification

**Product:** Shalom Treks ("Your Journey. Your Choice." / "המסע שלך. הבחירה שלך.")  
**Target Stack:** Next.js App Router · TypeScript (`strict: true`) · Tailwind CSS v4 · SQLite + Prisma ORM · Zod  
**Locales:** English (`en`, LTR) & Hebrew (`he`, RTL)  
**Authoritative Settlement Currency:** USD (integer minor units / cents); ILS & NPR display-only until an approved FX policy is configured  
**Document Purpose:** Publication-grade single source of truth for AI design tools (Figma AI, v0, Stitch, Cursor, Claude, Gemini) and frontend/full-stack engineers executing the Shalom Treks multi-page upgrade.

---

## Table of Contents

1. [Brand Foundation, Audience & Compliance Guardrails](#1-brand-foundation-audience--compliance-guardrails)
2. [Design System Tokens & Visual Rules](#2-design-system-tokens--visual-rules)
3. [Atmospheric Section Continuity & Media Asset Inventory](#3-atmospheric-section-continuity--media-asset-inventory)
4. [English (LTR) & Hebrew (RTL) Layout Rules](#4-english-ltr--hebrew-rtl-layout-rules)
5. [End-to-End Customer & Operational User Flows](#5-end-to-end-customer--operational-user-flows)
6. [Master AI-Design System Prompt (Copy-Paste Ready)](#6-master-ai-design-system-prompt-copy-paste-ready)
7. [Global Chrome, Navigation & Boundary Prompts](#7-global-chrome-navigation--boundary-prompts)
8. [Public Pages — Specifications, Subsections & AI Prompts](#8-public-pages--specifications-subsections--ai-prompts)
9. [4-Step Visual Trip Builder — Specifications & AI Prompts](#9-4-step-visual-trip-builder--specifications--ai-prompts)
10. [Admin Operations Workspace (All 9 Pages) — Specifications & AI Prompts](#10-admin-operations-workspace-all-9-pages--specifications--ai-prompts)

---

## 1. Brand Foundation, Audience & Compliance Guardrails

### 1.1 Brand Identity & Positioning
- **Brand Name:** Shalom Treks (`שלום טרקס`)
- **Motto:** *"Your Journey. Your Choice."* (`"המסע שלך. הבחירה שלך."`) — follow a curated Himalayan departure or customize every leg, pace, porter, and comfort upgrade with transparent live USD pricing.
- **Primary Audience:**
  - **Israeli travelers** seeking trusted Nepal operations: Hebrew pre-trek briefings, kosher/vegetarian meal coordination, Shabbat-aware pacing, Chabad Kathmandu/Pokhara proximity, and 24/7 direct Hebrew WhatsApp support.
  - **International mountain trekkers** seeking licensed Sherpa/NMA guides, lodge-to-lodge Himalayan routes (Annapurna, Everest Khumbu, Langtang), and transparent USD quotations.
- **Visual Personality:** Crisp alpine minimalism meets warm human hospitality. High-contrast **Himalayan Navy** editorial bands alternate seamlessly with airy **Cloud White** surfaces, accented exclusively by **Glacier Cyan** and **Ice Blue** — evoking crisp high-altitude skies, prayer-flag trails, and snow-covered ridges.

### 1.2 Requirement Classification Matrix (`SHALOM_TREKS_BRD_NEXTJS_SQLITE.md` & `AGENTS.md`)

| Status | Domain / Rule | Implementation Contract |
| :--- | :--- | :--- |
| **CONFIRMED** | Target Market & Languages | Israeli & international travelers; **English (`en`, LTR)** and **Hebrew (`he`, RTL)** at launch with 100% symmetric key parity. |
| **CONFIRMED** | Authoritative Money | Pricing locks strictly in **USD integer minor units** (`basePriceCents`, `amountCents`, `netTotalCents`) via `createMoney` / `formatMoney`. `ILS` and `NPR` carry explicit display-only notices. |
| **CONFIRMED** | Trip Formats | Fixed Group Departures (`Departure`), Private Flexible-Date Trips, and Custom Enquiry Trips (`Enquiry`). |
| **CONFIRMED** | Hybrid Booking & Quotes | Quotation snapshots (`ST-...`) lock price, rules, and 14-day validity (`QuoteLineItem`, `version`); Bookings (`BK-...`) support 20% (`depositPercent`) permit deposit or 100% payment. |
| **CONFIRMED** | Server-Side Validation & RBAC | Every mutation validated by **Zod**; protected admin reads/writes enforced server-side via `requireAdmin`, `requireAdminRole`, `hasAdminPermission` across 6 roles (`ADMIN`, `CONTENT_MANAGER`, `PRICING_MANAGER`, `OPERATIONS`, `FINANCE`, `VIEWER`). |
| **PROPOSED** | Multi-Criteria Discovery & Comparison | Filter `/trips` by `destination`, `category`, `difficulty`, `elevation`, `season`, `duration`, and `maxBudget` using real `Trip` columns, plus side-by-side comparison of up to 3 routes. |
| **PROPOSED** | Readiness, Permits & Altitude Profile | `/trips/[slug]` renders permit guidance by destination (`ACAP`/`TIMS`/`Sagarmatha`/`Langtang`), elevation curve from `ItineraryDay.altitudeMeters`, seasonal guidance from `Trip.bestSeasons`, and kosher/packing readiness. |
| **PROPOSED** | Traveler Portal Timeline | `/portal` renders a visual milestone timeline derived strictly from `PortalLookupSummary` (`kind`, `status`, `paidAmountCents`, `balanceDueCents`, `validUntil`, `departureDate`), preserving strict PII omission (`passportDetails`, `emergencyContact`, `rejectionReason`, `notes`, `specialRequests` omitted). |
| **PROPOSED** | AI Mountain Guide Chat | Retrieval-grounded answers from approved trip/guide data with verified internal links and WhatsApp handover CTA; never invents prices, availability, or policies. |
| **OPEN DECISION** | Live FX, Live Payments, Live WhatsApp, Odd Room-Sharing, Unverified Photos | **Never** fabricate live FX rates, real payment gateway captures (`SANDBOX` remains clearly labeled), live supplier inventory beyond `Departure.maxCapacity - bookedSeats`, live Meta Cloud WhatsApp delivery (`AUDIT_MODE` unless env vars configured), odd-numbered room-sharing pricing formulas, or claim unverified sample testimonials/photos as real customer endorsements. |

### 1.3 Architecture & Caching Boundaries
- **Strict Layer Separation:** Keep pricing domain logic (`src/features/pricing/pricing-engine.ts`), UI components, Server Actions / Route Handlers, and Prisma repositories (`src/server/db/repositories/*`) separate. Never import `@/server/db/client` into client components.
- **Caching Rule:** `unstable_cache(..., { tags: ["catalog"] })` is permitted **only** on public catalog reads (`getAllTrips`, `getAllDestinations`, `getAllAddons`, `getTripSearchOptions`). **Never** cache `departures` (`departure-repository.ts`, `getTripBySlug`), `quotes`, `bookings`, `enquiries`, `customers`, or `AdminAuditLog`.

---

## 2. Design System Tokens & Visual Rules

### 2.1 Authoritative Brand Palette (`src/app/globals.css` & `src/app/site-chrome.css`)

| Token | Hex / Value | Role & Usage | Contrast / Pairing Rule |
| :--- | :--- | :--- | :--- |
| `--navy` | `#0b1628` | Primary dark surface, primary CTAs, dark headings on light | Pair with `#ffffff`, `--cloud-white`, or `--glacier-highlight` |
| `--deep-ocean` | `#142640` | Secondary dark gradient stop, dark cards, active ink | Pair with `#ffffff` or `#dce5ef` |
| `--mountain-blue` | `#24476b` | Interactive accents, eyebrows on light, secondary CTAs, links | Pair with `#ffffff` on solid fill; `#f5f7fa` background for text |
| `--glacier` | `#4fc3e0` | Primary energetic accent, active pills, progress fill, primary CTA on dark | **Always** pair dark ink (`--navy` `#0b1628`) on solid `--glacier` fills |
| `--glacier-highlight` | `#9be3f2` | Luminous highlights, dark-mode monetary totals, eyebrow text on dark | Use strictly on `--navy` / `--deep-ocean` backgrounds |
| `--cloud-white` | `#f5f7fa` | Primary page canvas (`--background`), light section base | Pair with `--primary-text` (`#172437`) or `--navy` |
| `--sec-bg-soft` | `#eef2f7` | Soft alternating light band (`.sec--light-soft`) | Creates subtle step contrast against `--white-surface` cards |
| `--ice-blue` | `#dce5ef` | Muted surfaces (`--muted`), icon containers, filter pill idle state | Pair with `--navy` or `--mountain-blue` |
| `--white-surface` | `#ffffff` | Card surface (`.surface-card`, `.tc`, `.admin-table`) | Subtle border `rgb(11 22 40 / 8%)` + soft shadow |
| `--primary-text` | `#172437` | Body copy & headings on light surfaces | WCAG AA+ against `#ffffff` and `#f5f7fa` |
| `--secondary-text` | `#64748b` | Captions, table headers, helper descriptions | Never use for critical fine print below `11px` on `#dce5ef` |
| `--border-color` | `#dce3ec` | Hairline dividers, form field borders, table separators | Use at `60%–100%` opacity |
| `--ridge-blue` | `#55718e` | Vector mountain ridge fill in hero/dividers | Atmospheric background layers only |
| `--sky-haze` | `#9cbbd6` | Sketch divider mountain ridge strokes | Decorative atmospheric SVG layers |
| `--snow-shadow` | `#afc2d5` | Hero snow highlight shadow stop | Decorative atmospheric SVG layers |

### 2.2 Glassmorphism & Navbar Tokens
- `--glass-bg`: `rgb(11 22 40 / 46%)`
- `--glass-bg-strong`: `rgb(11 22 40 / 70%)` (applied on `.site-header.is-scrolled`)
- `--glass-border`: `rgb(255 255 255 / 20%)`
- `--glass-text`: `rgb(255 255 255 / 86%)`
- `--glass-text-muted`: `rgb(255 255 255 / 62%)`
- Backdrop filter: `backdrop-filter: blur(24px) saturate(1.7);` (navbar) and `backdrop-filter: blur(18px);` (`.surface-glass-dark` cards)

### 2.3 Semantic Status Tokens (Strictly Alpine + Rose Error)

| Semantic State | Background Token | Border Token | Text Token |
| :--- | :--- | :--- | :--- |
| **Confirmed / Active / Accepted** | `--status-confirmed-bg: rgb(79 195 224 / 14%)` (or solid `--navy` badge) | `--status-confirmed-border: rgb(79 195 224 / 45%)` | `--status-confirmed-text: var(--navy)` (or `--glacier-highlight` on `--navy`) |
| **Pending / Reviewing / Sandbox** | `--status-pending-bg: rgb(36 71 107 / 12%)` | `--status-pending-border: rgb(36 71 107 / 32%)` | `--status-pending-text: var(--deep-ocean)` |
| **Warning / Changes Requested** | `--status-warning-bg: rgb(11 22 40 / 8%)` | `--status-warning-border: rgb(36 71 107 / 42%)` | `--status-warning-text: var(--mountain-blue)` |
| **Challenging / Demanding Level Pill** | `rgb(11 22 40 / 46%)` | `rgb(251 146 130 / 60%)` | `#ffc2b8` (sunset alpine coral on dark glass) |
| **Destructive / Rejected / Cancelled / Error** | `rgb(254 242 242 / 82%)` / `bg-rose-500/10` | `rgb(185 28 28 / 20%)` / `border-rose-500/20` | `#991b1b` / `text-rose-800` |

### 2.4 Strict Color Prohibition (Zero Tolerance)
> **MANDATORY RULE FOR ALL AI PROMPTS, CSS, TSX, AND SVGs:**  
> **Strictly NO yellow, amber, gold, emerald, or teal** in brand surfaces, badges, charts, icons, gradients, or accents.  
> Specifically forbidden: `#fbbf24`, `#f59e0b`, `#fcd34d`, `#fde68a`, `#d97706`, `#b45309`, `#eab308`, `#facc15`, `#ca8a04`, `#b4f5e9`, `rgb(24 53 45 / ...)`, `amber-*`, `yellow-*`, `emerald-*`, `teal-*`, and `dark:bg-slate-900`.  
> Every "positive/confirmed" state uses `--glacier` (`#4fc3e0`) paired with `--navy` (`#0b1628`) or `--mountain-blue` (`#24476b`).

### 2.5 Typography Scale & Pairing
- **Display Serif (`.editorial-heading`, `.sec-title`, `.page-hero-bleed__title`):**
  - Stack: `Georgia, "Noto Serif Hebrew", "Times New Roman", serif`
  - Weights: `600` (`font-semibold`)
  - Tracking: `-0.035em` to `-0.045em` (`letter-spacing`)
  - Line Height: `1.02` (hero) to `1.12` (section titles) with `text-wrap: balance`
  - Scale:
    - Homepage Hero H1: `clamp(3rem, 6vw, 6rem)` (`text-5xl sm:text-7xl lg:text-8xl`)
    - Subpage Hero H1: `clamp(2.1rem, 4.3vw, 3.5rem)`
    - Section H2 (`.sec-title`): `clamp(1.75rem, 3.6vw, 2.75rem)`
    - Card Serif H3: `1.25rem–1.5rem` (`text-xl sm:text-2xl`)
- **UI & Body Sans (`body`):**
  - Stack: `"Avenir Next", Avenir, "Segoe UI", "Noto Sans Hebrew", sans-serif`
  - Weights: `400` body, `600` labels, `700–800` pills/CTAs
  - Eyebrow Labels (`.sec-eyebrow`, `.page-hero-bleed__eyebrow`): `0.74rem–0.78rem`, `font-weight: 750`, `letter-spacing: 0.14em`, `uppercase`, preceded by `1.75rem × 2px` `--glacier` bar.
- **Tabular Monospace (Financials, Elevations, Dates, References):**
  - Stack: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` (`font-mono tabular-nums`)
  - Applied to: USD totals (`$1,290`), per-person rates, deposit math, elevations (`5,416m`), quote/booking references (`ST-...`, `BK-...`, `ENQ-...`), and Everest coordinates (`27°59'17.9"N · 86°55'31.2"E`).

### 2.6 Elevation, Radii, Spacing & Motion
- **Container Widths:** `.container-home` = `min(100% - 2.5rem, 80rem)` (`max-w-7xl` = `1280px`); `--page-gutter: clamp(1.25rem, 5vw, 5rem)`.
- **Border Radii:**
  - Floating Navbar & Major Containers: `1.5rem–2rem` (`rounded-3xl`)
  - Standard Cards (`.surface-card`, `.builder-summary-dark`, `.tc`): `1.5rem–1.9rem` (`rounded-3xl`)
  - Inputs, Inner Tiles & Nested Cards: `0.85rem–1.2rem` (`rounded-xl` / `rounded-2xl`)
  - Buttons, Filter Chips & Badges: `999px` (`rounded-full`)
- **Elevation Shadows:**
  - `.surface-card`: `0 1px 2px rgb(11 22 40 / 4%), 0 18px 40px -16px rgb(11 22 40 / 10%)`; hover shifts border toward `--glacier` (`48%`) and shadow to `0 24px 48px -16px rgb(11 22 40 / 14%)`.
  - `.builder-summary-dark`: `radial-gradient(ellipse 70% 45% at 92% 0%, rgb(79 195 224 / 16%), transparent 70%), linear-gradient(158deg, var(--navy) 0%, var(--deep-ocean) 72%, #193554 100%)`, shadow `0 1.75rem 3.5rem -1rem rgb(11 22 40 / 32%)`.
- **Motion & Reduced Motion:**
  - Hover transitions: `240ms–450ms cubic-bezier(0.2, 0.8, 0.2, 1)`.
  - Scroll reveals (`.reveal`): `800ms` opacity + `900ms` `translateY(1.75rem) -> 0`.
  - `@media (prefers-reduced-motion: reduce)`: Collapses all animations/transitions to `0.01ms` and hides looping `.home-hero__video` cleanly over the static vector mountain backdrop.

---

## 3. Atmospheric Section Continuity & Media Asset Inventory

### 3.1 Zero Sharp Horizontal Seams (Alternating Band Architecture)
Pages follow an alternating **Light (`--cloud-white` / `#eef2f7`) ↔ Dark (`#0d1a2e` / `--navy` to `--deep-ocean`)** rhythm where every color transition melts via multi-stop vertical gradients:
1. **`.page-hero-bleed::after`:** `2.75rem` bottom linear fade from `transparent -> rgb(245 247 250 / 42%) -> var(--cloud-white)` so every subpage and admin header blends smoothly into the light body canvas (`-mt-6` / `-mt-8` overlap cards sit directly across the mist boundary).
2. **`.home-hero__bottom`:** `clamp(3.5rem, 6vw, 5.5rem)` bottom fade from `transparent -> rgb(245 247 250 / 48%) -> var(--cloud-white)` feeding directly into the floating search & trust strip.
3. **`.sec--dark::before` & `.sec--dark::after`:** `clamp(3rem, 5vw, 4.5rem)` top and bottom gradient masks (`var(--sec-prev-bg, var(--cloud-white))` -> `55%` -> `0%`) so dark sections rise out of and recede back into light sections without hard lines.
4. **`.tone-fade--to-dark` & `.tone-fade--to-light`:** `clamp(5rem, 12vw, 9rem)` 6-stop atmospheric horizon gradients used between panoramic dividers and dark/light containers (e.g., footer transition).
5. **`.pano` Panorama Breaks:** Uses `mix-blend-mode: multiply` over `var(--cloud-white)` so white-paper Himalayan line/watercolor panoramas integrate invisibly into the background before fading into dark bands.

### 3.2 Verified Media Assets (`public/` & `src/features/home/home-images.ts`)

| Asset Path / Key | Type | Usage & Notes |
| :--- | :--- | :--- |
| `/shalom_treks_logo.svg` | Vector Brand Mark | Navbar (inside white frosted badge), Footer & Admin Login (`brightness(0) invert(1)` white inversion on dark). |
| `/shalomfinal-mobile.mp4` | Hero Video | Slow-drifting looping backdrop inside `.home-hero` (disabled under `prefers-reduced-motion`). |
| `/himalayan-trekking-panorama.png` | Illustrated Panorama | Subtle multiplied backdrop (`opacity: 0.26`) behind Home Trust Highlights (`.sec--trust`). |
| `/israel-nepal-flag-panorama.png` | Illustrated Panorama | Full-bleed footer transition banner (`.pano__img--flag`), melting via `.tone-fade--to-dark` into `.sf__body`. |
| `everestFlags` (`photo-1574007768454-75b5d20f6454`) | Unsplash Photography | Everest Base Camp trip cards, Experiences feature bento, Gallery tile 1, Everest destination. |
| `annapurnaFlags` (`photo-1751931628616-a359606b318c`) | Unsplash Photography | Annapurna Circuit trip cards, Custom Builder wide bento, Guides card 1, Annapurna destination. |
| `cairnFlags` (`photo-1767676357790-2f74c4392da6`) | Unsplash Photography | Langtang Valley trip cards, Final CTA backdrop, Langtang destination, Gallery tile 3. |
| `khumjungTrail` (`photo-1777445364843-e9be30324685`) | Unsplash Photography | Why Choose Shalom Treks vertical visual, Gallery tile 2, Guides card 2. |
| `alpineLake` (`photo-1506905925346-21bda4d32df4`) | Unsplash Photography | Poon Hill Sunrise trip card, Gallery tile 5, Guides card 3. |

> **Honesty Rule:** All Unsplash photos in `home-images.ts` are stand-in editorial Himalayan assets until Shalom Treks supplies licensed proprietary photography. Gallery and Testimonial sections MUST preserve visible sample/placeholder disclosures.

---

## 4. English (LTR) & Hebrew (RTL) Layout Rules

1. **Document Direction & Font Pairing:**
   - `<html lang={locale} dir={locale === "he" ? "rtl" : "ltr"}>` set in `src/app/[locale]/layout.tsx` and mirrored in `admin/login/page.tsx` and `not-found.tsx`.
   - `:root[dir="rtl"]` sets `--dir: -1` for 3D coverflow rotation math (`rotateY`, `translateX`), hover link offsets, and directional gradients (`.home-hero__veil` switches from `90deg` to `270deg`).
2. **Strict CSS Logical Properties:**
   - Always use `margin-inline`, `padding-inline`, `inset-inline-start`, `inset-inline-end`, `border-inline-end`, `text-start`, `text-end`, `ms-*`, `me-*`, `ps-*`, `pe-*`.
   - Never hardcode `left` / `right` / `ml-` / `mr-` / `text-left` / `text-right` on layout or directional borders.
3. **Directional Icon Mirroring:**
   - Apply `rtl:rotate-180` to `ArrowRight`, `ArrowLeft`, `ChevronRight`, `Send`.
   - Apply `rtl:-scale-x-100` to `ArrowUpRight` (`.bento__arrow`, `.tc__btn`).
   - Do **not** mirror symmetric or non-directional icons (`Mountain`, `Sliders`, `ShieldCheck`, `CalendarDays`, `Check`, `Plus`, `Minus`).
4. **Forced `dir="ltr"` Technical Inputs & Codes:**
   - Reference codes (`ST-...`, `BK-...`, `ENQ-...`), email inputs (`type="email"`), phone inputs (`type="tel"`), URLs, and tabular currency figures remain `dir="ltr"` inside RTL containers so digits and prefixes never scramble.
5. **100% Symmetric Copy Contracts:**
   - `messages/en.json` and `messages/he.json` must share 100% identical key structures.
   - `tripBuilderCopy.en` / `tripBuilderCopy.he` and `ADMIN_COPY.en` / `ADMIN_COPY.he` must maintain 100% symmetric leaf keys.
6. **Responsive Breakpoints & Overflow:**
   - Verify `390px` (mobile), `768px` (tablet), `1024px` (split builder/admin), and `1440px` (desktop) in both `en` and `he` with zero horizontal scroll (`scrollWidth <= clientWidth`).

---

## 5. End-to-End Customer & Operational User Flows

### 5.1 Primary Hybrid Self-Serve & Quotation Flow
```text
[Home /en or /he]
  └─ Hero Search Widget / Featured Trips / Destinations Coverflow
       ▼
[Discovery & Comparison: /[locale]/trips]
  ├─ Multi-criteria filters (Region, Type, Difficulty, Elevation, Season, Duration, USD Budget)
  └─ Compare up to 3 Treks -> Floating Tray -> Side-by-Side Comparison Matrix
       ▼
[Trip Detail & Readiness: /[locale]/trips/[slug]]
  ├─ Live uncached Group Departures (seats remaining, status badge, Join Departure CTA)
  ├─ Day-by-Day Itinerary + Altitude Safety Profile (ItineraryDay.altitudeMeters)
  └─ Permit Breakdown + Seasonal Weather + Packing & Kosher Notes
       ▼
[4-Step Visual Trip Builder: /[locale]/trip-builder?trip=...&departure=...]
  ├─ Step 1: Route Selection (region & difficulty chips, booking mode cues)
  ├─ Step 2: Pace, Mode & Departure Calendar (Fixed vs Private, month-grouped grid, party tiers, promo, local)
  ├─ Step 3: Comfort, Room & Gear Add-ons (category tabs, conflict detection, live USD impact)
  └─ Step 4: Review & Request Official Quote (itemized table + WhatsApp consent -> creates ST-... snapshot)
       ▼
[Official Quote Snapshot: /[locale]/quotes/ST-...]
  ├─ Locked 14-day USD snapshot + version badge (v1, v2...) + Printable view
  └─ Traveler Actions: Accept | Request Changes | Decline | WhatsApp
       │  (Accept)
       ▼
[Booking & Sandbox Permit Deposit: /[locale]/booking/ST-...]
  ├─ Permit registration (passport details, emergency contact, departure date)
  ├─ Payment Option: 20% Permit Deposit vs 100% Full Payment
  └─ Explicit SANDBOX payment authorization -> generates BK-... confirmation receipt
       ▼
[Traveler Portal & Timeline: /[locale]/portal]
  └─ Reference (ST-... or BK-...) + Email verification -> Milestone Timeline + Financial Status (PII omitted)
```

### 5.2 Custom Enquiry & Staff Revision Operational Flow
```text
[Custom Enquiry: /[locale]/enquiry] -> [ENQ-... Created]
       ▼
[/admin/enquiries] (Status: PENDING -> REVIEWING -> QUOTED / CLOSED)
  └─ Staff converts enquiry to custom Quote -> [ST-... Issued]
       ▼
[/admin/quotes] (ISSUED | ACCEPTED | CHANGES_REQUESTED | REJECTED | SUPERSEDED | EXPIRED)
  └─ StaffReviseModal adjusts customAdjustmentCents, notes, terms -> increments version (v2) & supersedes v1
       ▼
[/admin/bookings] (PENDING_PAYMENT -> CONFIRMED | CANCELLED)
  ├─ StaffPaymentModal records manual/wire/balance payments
  └─ StaffBookingActions handles confirmation, cancellation, and refund ledger entries
       ▼
[/admin/catalog] + [/admin/customers] + [/admin/messages] + [/admin/reports]
  └─ Live catalog/departure capacity, customer LTV, WhatsApp AUDIT_MODE/META_CLOUD logs, Funnel & Audit Trail
```

---

## 6. Master AI-Design System Prompt (Copy-Paste Ready)

Use this **Master System Prompt** at the top of any Figma AI, v0, Stitch, Cursor, Claude, or Gemini design session before pasting a specific page prompt:

```markdown
You are designing and building UI for **Shalom Treks ("Your Journey. Your Choice.")**, a bilingual English (LTR) & Hebrew (RTL) Himalayan trekking and tours platform serving Israeli and international travelers in Nepal.

### VISUAL DESIGN SYSTEM (STRICT)
- **Color Palette:**
  - Himalayan Navy: `#0b1628` (`--navy`) — dark heroes, primary buttons on light, sticky summary panels
  - Deep Ocean: `#142640` (`--deep-ocean`) — dark gradients, secondary ink
  - Mountain Blue: `#24476b` (`--mountain-blue`) — interactive links, eyebrows on light, secondary accents
  - Glacier Cyan: `#4fc3e0` (`--glacier`) — primary bright accent, active borders, dark-mode CTAs (pair with `#0b1628` text)
  - Glacier Highlight: `#9be3f2` (`--glacier-highlight`) — luminous monetary figures & eyebrow labels on dark surfaces
  - Cloud White: `#f5f7fa` (`--cloud-white`) — primary page background; Soft Band `#eef2f7` (`--sec-bg-soft`)
  - Ice Blue: `#dce5ef` (`--ice-blue`) — muted pills, table headers, subtle icon chips
  - Pure White Surface: `#ffffff` — elevated cards (`border: 1px solid rgb(11 22 40 / 8%)`, `rounded-3xl`, soft alpine shadow)
  - Primary Ink: `#172437`; Secondary Ink: `#64748b`; Hairline Border: `#dce3ec`
  - Error / Destructive ONLY: Rose (`#991b1b`, `rose-500/10`, `border-rose-500/20`)
- **STRICT PROHIBITION:** Never use yellow, amber, gold, emerald, or teal anywhere (`#fbbf24`, `#f59e0b`, `amber-*`, `yellow-*`, `emerald-*`, `teal-*`, `dark:bg-slate-900` are strictly forbidden).
- **Typography:**
  - Editorial Display Headings: `Georgia, "Noto Serif Hebrew", "Times New Roman", serif`, tight tracking (`-0.035em`), balanced wrapping.
  - UI & Body Text: `"Avenir Next", Avenir, "Segoe UI", "Noto Sans Hebrew", sans-serif`.
  - Financial Figures, Dates, Elevations, Reference Codes (`ST-...`, `BK-...`): `ui-monospace, monospace` with `tabular-nums`.
- **Atmospheric Continuity:**
  - Alternate dark Himalayan Navy bands and light Cloud White bands with smooth multi-stop vertical gradient fades (`.page-hero-bleed::after`, `.sec--dark::before|after`, `.tone-fade`). Zero sharp horizontal section seams.
  - Floating frosted glassmorphic header (`backdrop-filter: blur(24px) saturate(1.7)`).

### LOCALIZATION, RTL & DOMAIN HONESTY RULES
- Support both English (`dir="ltr"`) and Hebrew (`dir="rtl"`). Use logical spacing (`margin-inline`, `padding-inline`, `text-start`, `text-end`), `rtl:rotate-180` on directional arrows, and `dir="ltr"` on emails, phone inputs, and reference codes.
- All authoritative prices are locked in **USD** integer minor units. Display `ILS` and `NPR` strictly as display-only notices (never invent live FX rates).
- Never simulate real payment success (label sandbox clearly as `SANDBOX`), never invent permit fee schedules, weather stats, or live availability beyond database seats (`maxCapacity - bookedSeats`), and visibly tag sample gallery/testimonial items.
```

---

## 7. Global Chrome, Navigation & Boundary Prompts

### 7.1 Floating Frosted Navbar (`src/components/layout/header.tsx`)
- **Structure & Subsections:**
  1. **Floating Frame (`.site-header__frame`):** Fixed top, `max-width: 1480px`, shrinks top padding on scroll (`is-scrolled` deepens glass from `rgb(11 22 40 / 46%)` to `70%`).
  2. **Brand Pill (`.site-header__brand`):** Crisp white `94%` pill housing `/shalom_treks_logo.svg` + micro-tagline (`"Your Journey. Your Choice."`).
  3. **Center Nav Links (`.site-header__nav`):** 8 clean single-line links (`Home`, `Trips`, `Destinations`, `Guides`, `Track Booking`, `Enquiry`, `About`, `Contact`) with pointer-follow radial glow (`::before`) and `#4fc3e0` bottom active underline (`::after`).
  4. **Right Tool Cluster (`.site-header__tools`):** Language dropdown (`EN / עברית`), Currency transparency dropdown (`USD` applied + `ILS`/`NPR` display-only notice), and primary Glacier pill CTA (`Plan Your Trip -> /[locale]/trip-builder`).
  5. **Mobile Drawer (`.site-header__mobile-panel`):** Full-viewport frosted dark glass drawer (`backdrop-filter: blur(28px)`), vertical nav stack, 2-column language/currency selector grid, full-width Glacier CTA pinned to bottom.

**Copy-Paste AI Prompt — Floating Navbar & Mobile Drawer:**
> Design a fixed floating glassmorphic navigation bar (`max-w-[1480px]`, `rounded-[1.6rem]`) over dark Himalayan hero photography. Left/start: crisp white brand pill (`bg-white/94`) containing the `Shalom Treks` SVG logo and micro-tagline. Center: 8 concise links (`Home`, `Trips`, `Destinations`, `Guides`, `Track Booking`, `Enquiry`, `About`, `Contact`) in `14px` medium white text with a subtle pointer-following radial light glow and a `2px` Glacier Cyan (`#4fc3e0`) active underline. Right/end: frosted glass pill selectors for `EN / עברית` and `USD` (opening a dark frosted dropdown explaining USD is authoritative while ILS/NPR are display-only), plus a luminous Glacier Cyan pill CTA (`Plan Your Trip` with `rtl:rotate-180` arrow). On `<1280px`, collapse links/tools into a circular frosted menu trigger opening a full-height dark navy glass drawer (`rgb(11 22 40 / 86%)`, `blur(28px)`). Mirror cleanly for `dir="rtl"`.

### 7.2 Atmospheric Footer (`src/components/layout/footer.tsx`)
- **Structure & Subsections:**
  1. **Panorama Horizon Bridge:** Full-width `/israel-nepal-flag-panorama.png` (`mix-blend-multiply`) melting downward via `.tone-fade--to-dark` (6-stop gradient) into `#0b1628`.
  2. **Trust Triad Strip (`.sf__trust`):** 3 horizontal items (`Israeli Traveler Trust`, `Choice of Yours`, `Hebrew & English Support`) with `1px` Glacier Cyan bordered icon badges.
  3. **4-Column Navigation Grid (`.sf__grid`):** Brand summary + inverted white SVG logo + language/location chips (`1.6fr`), Explore (`1fr`), Plan (`1fr` including Portal, How It Works, Gallery, FAQ, Policies), Company & Kathmandu Location (`1fr`).
  4. **Bottom Legal & Locale Bar (`.sf__bottom`):** Copyright & synthetic/licensed disclosures + `English` / `עברית` switcher.

**Copy-Paste AI Prompt — Panorama-to-Navy Footer:**
> Design the Shalom Treks footer starting with an atmospheric bridge: full-bleed `israel-nepal-flag-panorama.png` (`mix-blend-mode: multiply` over `#f5f7fa`) melting smoothly via a tall multi-stop vertical gradient into Himalayan Navy (`#0b1628`). Inside the dark footer body: a 3-column Trust Triad with Glacier Cyan outlined `48px` rounded-2xl icon badges, followed by a `1.6fr 1fr 1fr 1fr` grid with inverted white logo, `English & Hebrew` / `Kathmandu, Nepal` chips, and 3 link columns (`Explore`, `Plan`, `Company + Office Location`), ending in a hairline-separated bottom bar with locale links. Zero yellow or amber accents.

### 7.3 AI Mountain Guide Chat Drawer (`src/features/chat/components/chat-widget.tsx`)
- **Specs:** Fixed bottom-end (`ltr:right-6 rtl:left-6`, shifts up to `bottom-24 lg:bottom-6` on `/trip-builder` so it never collides with the mobile summary bar). Floating `56px` navy-gradient circular button with `Mountain` icon and subtle `#4fc3e0` ping dot. Opens `350px–400px × 540px` frosted card (`rounded-3xl`): dark gradient header (`Bot` icon + online indicator), user bubbles (`bg-[var(--navy)] text-white`) vs assistant bubbles (`bg-muted/50` with verified internal citation pills + WhatsApp handover button), quick-prompt horizontal chips, and input bar with `Send` icon (`rtl:rotate-180`).

### 7.4 Boundary States (`loading.tsx`, `error.tsx`, `not-found.tsx`)
- **Loading:** Pulsing `bg-muted` skeleton matching `PageIntro` title/subtitle + 3-column `rounded-3xl` card grid.
- **Error Boundary:** Centered alpine obstacle icon (`AlertTriangle` inside `bg-[var(--ice-blue)]` `56px` rounded-2xl), serif heading, calm message, and pill retry button (`bg-[var(--navy)]`).
- **404 Not Found:** Explicit `dir={isHe ? "rtl" : "ltr"}` container, `Mountain` icon in Ice Blue badge, `"Trail Not Found"` / `"המסלול לא נמצא"` serif heading, and `"Return to Base Camp"` / `"חזרה למחנה הבסיס"` pill CTA linking to `/${locale}`.

---

## 8. Public Pages — Specifications, Subsections & AI Prompts

### 8.1 Home Page (`/[locale]` — `src/app/[locale]/page.tsx`)
- **Alternating Rhythm (15 `<section>` Bands):**
  1. **Cinematic Hero (Dark):** Looping `shalomfinal-mobile.mp4` over geometric SVG Himalayan peaks, radial `.home-hero__veil` (direction-aware for RTL), `.home-hero__bottom` mist fade, eyebrow pill (`Sparkles`), two-line serif H1 (white + `--glacier` gradient accent), dual CTAs (`Explore Trips` Glacier pill + `Build Your Trip` Glass pill), embedded **`HomeTripSearch`** glass widget (3 select columns: Destination, Trip Type, Duration + animated conic-gradient border + live count pill + Reset + Navy Submit button).
  2. **Trust Highlights (Light + Panorama):** `himalayan-trekking-panorama.png` subtle multiplied backdrop + 4-column `.trust-grid` with top border hover reveal (`--glacier`) and dark gradient icon tiles.
  3. **Popular Destinations 3D Coverflow (Dark `.sec--dark`):** Centered header + interactive `DestinationCarousel` (`perspective: 1500px`, `rotateY` side cards, active card Glacier glow border, destination pin pill, circular Glacier arrow, prev/next buttons & animated dot indicators).
  4. **Travel Experiences Bento (Light):** 4-column asymmetric bento (`2×2` feature photo card for Trekking, 4 standard pointer-glow tiles for Tours/Transport/Fixed Departures/Private Trips, `4×1` wide photo banner for Custom Builder).
  5. **Featured Trips (Dark `.sec--dark`):** Header + `All Trips ->` link + 3-column `TripCard` grid (4:3 photo, region & difficulty glass pills, serif day count watermark, 2-line summary, altitude/duration meta, USD tabular price, dual ghost/solid pill actions).
  6. **Why Choose Shalom Treks (Light):** 2-column split with tall `khumjungTrail` trail photo + frosted `Hebrew Briefings` overlay badge on one side; 3 horizontal `.why-feature` rows + 2-column checklist on the other.
  7. **Trip Builder Motion Promo (Dark `.sec--dark`):** Left editorial pitch + dual CTAs; Right `BuilderMotion` interactive preview showing route start-to-end arc, floating parameter chips (`Days`, `Travelers`), and live estimate cue.
  8. **How It Works (Light):** Centered header + 4-step numbered card grid (`1`, `2`, `3`, `4`).
  9. **Upcoming Group Departures (Dark `.sec--dark`):** Live uncached `getUpcomingDepartures(4)` list rows with date badge, status + seats-remaining pill, route title, USD rate, and `Join Departure -> /trip-builder?trip=...&departure=...` glass CTA (or `Ask` -> `/enquiry` when `FULL`).
  10. **Photography Gallery (Light `#gallery`):** Asymmetric photo mosaic of the 5 verified Himalayan photos + explicit placeholder/sample disclosure note.
  11. **Traveler Testimonials (Dark `.sec--dark`):** 3-column `.quote` glass cards, each visibly tagged with `Sample` / `לדוגמה` disclosure pill, `Quote` mark, serif/sans quote text, and avatar attribution.
  12. **Travel Guides Highlights (Light):** 3-column `.guide` cards linking directly to `/guides#regions`, `/guides#permits`, and `/guides#packing`.
  13. **FAQ Accordion (Dark `.sec--dark` `#faq`):** Split left title/contact link + right `<details className="faq__item">` expandable cards with `+` rotating icon.
  14. **Final Adventure CTA (Light):** Full-bleed dark-overlaid `cairnFlags` banner card (`.final-cta`) with eyebrow, display heading, supporting text, and dual CTAs (`Explore Trips` Glacier pill + `Build Your Trip` Glass pill).
  15. **Newsletter Subscription (Dark `.sec--dark` `#newsletter`):** Atmospheric dark subscription band (`.nl`) pairing left editorial copy with the inline `NewsletterForm` input and submit action.

**Copy-Paste AI Prompt — Home Page (`/[locale]`):**
> Design the 15-section long-scroll homepage for Shalom Treks following a strict Light (`#f5f7fa`) ↔ Dark (`#0b1628`–`#142640`) alternating cadence with soft vertical gradient fades (`.sec--dark::before/after`, `.home-hero__bottom`) and zero sharp edges. Section 1: full-bleed dark Himalayan hero with video/mountain SVG backdrop, serif display H1 with Glacier Cyan gradient accent line, `Explore Trips` Glacier CTA + `Build Your Trip` Glass CTA, and an integrated frosted white `HomeTripSearch` bar (Destination, Trip Type, Duration, live matching count pill, Submit). Follow with: (2) 4-column Trust strip over faint multiplied `himalayan-trekking-panorama.png`; (3) Dark 3D perspective `DestinationCarousel`; (4) Light 4-column asymmetric Experiences Bento (`2×2` feature photo + 4 tiles + `4×1` wide builder banner); (5) Dark Featured `TripCard` grid; (6) Light split "Why Choose Us" with vertical trail photo + badge; (7) Dark Trip Builder interactive motion preview; (8) Light 4-step "How It Works" grid; (9) Dark live Upcoming Group Departures list with seats remaining; (10) Light 5-photo Gallery with placeholder note; (11) Dark 3-column Testimonials visibly tagged `Sample`; (12) Light 3-card Travel Guides linking to `/guides#regions|permits|packing`; (13) Dark split FAQ accordion; (14) Light-framed dark `cairnFlags` Final Adventure CTA banner with dual CTAs; (15) Dark `.sec--dark` Newsletter subscription band (`#newsletter`). Support full RTL mirroring.

---

### 8.2 Trips Discovery & Interactive Comparison (`/[locale]/trips`)
- **Layout Wireframe:**
  1. **PageIntro Hero (Dark -> Cloud White fade):** Eyebrow (`Treks & Tours`), Serif H1, subtitle, and live matching route count pill.
  2. **Multi-Criteria Filter Surface (`.surface-card` overlapping hero fade):**
     - **Row 1 — Region Pills:** `All Treks`, `Annapurna`, `Everest`, `Langtang` (solid `--navy` active state).
     - **Row 2 — Category & Difficulty Pills:** `Category`, `Difficulty` (`EASY`, `MODERATE`, `CHALLENGING`, `DEMANDING`).
     - **Row 3 — Market-Leading Discovery Filters:** `Elevation` (`All`, `<4,000m`, `4,000–5,000m`, `>5,000m` from `maxAltitudeMeters`), `Season` (`All`, `Spring Mar–May`, `Autumn Sep–Nov`, `Winter Dec–Feb` matched against `bestSeasons`), `Duration` (`All`, `Short <=6d`, `Classic 7–11d`, `Expedition 12+d`), `Budget USD` (`All`, `Under $800`, `$800–$1,200`, `$1,200+` from `basePriceCents`) + `Clear all filters` action.
  3. **Composed `TripCard` Grid (3-column desktop, 2-col tablet, 1-col mobile):** Each card uses `TripCard`'s comparison slot (`Compare` / `Compared ✓` pill toggle) without altering shared `TripCard` layout for Home/Destinations.
  4. **Floating Bottom Comparison Tray (when >=1 trip selected, max 3):** Sticky frosted dark pill bar (`builder-summary-dark` aesthetic) displaying up to 3 selected trek chips, `Compare Now (N/3)` Glacier CTA, and `Clear`.
  5. **Expandable Side-by-Side Comparison Matrix (Modal / Inline Panel):** Compares selected 2–3 treks across: `Region`, `Duration`, `Max Elevation`, `Difficulty`, `Best Seasons`, `Start -> End Points`, `Booking Mode`, `Permit Deposit %`, and `Authoritative USD Base Rate`, with direct `View Details` and `Customize ->` buttons per column.
  6. **Empty State:** Centered `.surface-card` with clear filters + direct link to `/trip-builder`.

**Copy-Paste AI Prompt — Trips Discovery & Comparison (`/[locale]/trips`):**
> Design the `/[locale]/trips` Discovery & Comparison page. Top: dark Himalayan Navy `PageIntro` fading seamlessly into `#f5f7fa`. Overlapping the fade: a rounded-3xl white `.surface-card` filter console organized into crisp pill rows for Region, Trip Category, Difficulty (`EASY`–`DEMANDING`), Elevation Band (`<4,000m`, `4,000–5,000m`, `>5,000m`), Season (`Spring`, `Autumn`, `Winter`), Duration (`<=6d`, `7–11d`, `12+d`), and USD Budget (`<$800`, `$800–$1,200`, `$1,200+`), plus a `Clear all filters` button and live route count. Below: 3-column grid of elevated `TripCard`s, each offering a subtle `Compare` checkbox pill in the header/footer area (Glacier Cyan active ring when selected, max 3). When 1–3 routes are selected, render a floating Himalayan Navy bottom tray showing selected route chips and a `Compare Routes` Glacier CTA that opens a clean side-by-side comparison matrix comparing Duration, Elevation, Difficulty, Seasons, Route Points, Deposit %, and USD Base Rate. Support both LTR and RTL cleanly; zero yellow/amber.

---

### 8.3 Trip Detail & Readiness (`/[locale]/trips/[slug]`)
- **Layout Wireframe & Alternating Sections:**
  1. **Cinematic Bleed Hero (`.page-hero-bleed.trip-detail-hero`):** Blended route photography (`opacity-25 mix-blend-luminosity`), breadcrumbs, Region/Difficulty/BookingMode glass badges, Serif H1, summary, 4-stat grid (`Duration`, `Max Altitude`, `Best Seasons`, `Starting Point`), and right-side Frosted Glass Quick Action Card (`From $X`, `per person`, `Customize This Trek` Glacier button, deposit & group-discount summary).
  2. **Main 8/4 Split Body (Light `#f5f7fa`):**
     - **Left 8 Cols:**
       - *Trek Overview* prose.
       - *Upcoming Group Departures* (uncached live `trip.departures` cards with seat-capacity progress bar `bookedSeats/maxCapacity`, status pill `OPEN|LIMITED|FULL`, date range, USD rate/override, and `Join Departure ->` button).
       - *Day-by-Day Itinerary* cards (`Day N` navy badge, title, `Mountain` altitude badge, description, Lodging & Meals footer).
       - *Inclusions vs Exclusions* 2-column split cards (`--glacier` tint for inclusions, soft `rose` tint for exclusions).
     - **Right 4 Cols (Sticky Dark Sidebar `.builder-summary-dark`):** Authoritative Base Rate, licensed guide & date-flexibility assurances, `Customize` Glacier CTA, and Policies link.
  3. **Readiness Band 1 — Altitude Safety & Elevation Profile (Dark `.sec--dark`):** Visual horizontal/bar elevation profile rendered directly from `ItineraryDay.altitudeMeters` across trek days (showing ascent & acclimatization steps) + 4 alpine safety pillars (`Gradual Ascent`, `Pulse Oximetry & Emergency Kit`, `Evacuation Readiness`, `Hydration & Pace`) from real `guides-content.ts`.
  4. **Readiness Band 2 — Permits, Seasons, Packing & Israeli Traveler Briefing (Light `.sec--light-soft`):**
     - **Permit Breakdown Card:** Destination-grounded permit requirements (Annapurna -> `ACAP + TIMS`; Everest -> `Sagarmatha National Park + Khumbu Pasang Lhamu Rural Municipality`; Langtang -> `Langtang National Park + TIMS`) with an honest notice that official permit fees are confirmed by Nepal authorities and itemized in USD quotes (no invented fee numbers).
     - **Seasonal Weather & Packing Card:** Grounded in `trip.bestSeasons` & `trip.maxAltitudeMeters` with layered gear checklist (`Base/Mid/Shell`, `Footwear`, `Cold-Weather Peak Gear`).
     - **Israeli Traveler & Kosher Readiness Card:** Hebrew briefing availability, vegetarian/kosher-style teahouse coordination, Chabad Kathmandu/Pokhara reference, and Shabbat pacing flexibility.

**Copy-Paste AI Prompt — Trip Detail & Readiness (`/[locale]/trips/[slug]`):**
> Design the `/[locale]/trips/[slug]` route detail page. Top: full-bleed dark navy hero with subtle blended mountain photo, breadcrumb trail, destination/difficulty/booking-mode badges, serif H1, 4-metric bar (`Duration`, `Max Altitude`, `Best Seasons`, `Start Point`), and a frosted glass right-hand pricing card with `Customize This Trek` Glacier CTA. Below in a Light `8/4` grid: Trek Overview, Upcoming Group Departures with live seat-capacity meters (`seats left` + `Join Departure`), Day-by-Day Itinerary cards with altitude tags and lodging/meals metadata, Inclusions (`--glacier` tint) vs Exclusions (`rose` tint), and a sticky dark Himalayan Navy sidebar. Follow with two atmospheric readiness bands: (A) Dark `.sec--dark` Altitude Safety & Elevation Profile visualizing `ItineraryDay.altitudeMeters` per day alongside acclimatization pillars; (B) Soft-light `.sec--light-soft` 3-card Readiness Grid covering destination-specific Nepal Permits (TIMS/ACAP/National Park without invented fees), Seasonal & Packing Guidance, and Israeli Traveler Kosher/Hebrew Briefing Logistics.

---

### 8.4 Destinations Hub (`/[locale]/destinations`) & Region Detail (`/[locale]/destinations/[slug]`)
- **Destinations Hub Specs:**
  - `PageIntro` hero fading into `max-w-7xl` 3-column grid of elevated `.surface-card` region cards (`Annapurna`, `Everest`, `Langtang`).
  - Each card features `208px` regional photo with dark bottom vignette, frosted `MapPin` region pill, Glacier `N routes` pill, serif H2, region description, bulleted available routes list (`--glacier` dot markers), and full-width dark pill CTA (`Explore N routes ->`).
- **Region Detail Specs:**
  - `PageIntro` hero with breadcrumbs (`Home > Destinations > [Region]`) and `rightSlot` Glacier CTA (`Customize Your Trek ->`).
  - Soft eyebrow + serif H2 (`Featured Routes in [Region]`) + 3-column `TripCard` grid.
  - Follow with an atmospheric dark readiness strip linking to `/guides#permits` and `/enquiry`.

**Copy-Paste AI Prompt — Destinations Hub & Detail:**
> Design `/[locale]/destinations` with a dark Himalayan `PageIntro` fading into a 3-column grid of rounded-3xl white region cards (`Annapurna`, `Everest`, `Langtang`), each featuring a `h-52` photo header, frosted location pill, Glacier Cyan route-count pill, serif heading, route preview list, and full-width `#0b1628` pill CTA. For `/[locale]/destinations/[slug]`, include breadcrumb navigation and a `Customize` Glacier CTA in the dark hero, followed by a 3-column `TripCard` grid for that region and a bottom dark readiness strip linking to Permit Guides and Custom Enquiry.

---

### 8.5 Nepal & Israeli Traveler Guides (`/[locale]/guides`)
- **Layout & 6 Alternating Bands (Preserve TOC IDs `regions`, `permits`, `altitude`, `packing`, `kosher`, `faq`):**
  - Centered `PageIntro` with inline frosted anchor jump pills (`6` TOC items).
  - `#regions` (**Light `.sec`**): 3-column regional comparison cards (elevation ceiling, best seasons pill, character, best-for guidance, region link).
  - `#permits` (**Dark `.sec--dark`**): 2×2 `.surface-glass-dark` cards (`TIMS`, `ACAP`, `Sagarmatha / Local Entry`, `Langtang National Park`) + Glacier-bordered verification note.
  - `#altitude` (**Light `.sec`**): 2×2 `.surface-card` acclimatization pillars + Mountain Blue warning callout banner (`AlertTriangle`).
  - `#packing` (**Soft Light `.sec--light-soft`**): 3-column gear checklist cards (`Clothing Layers`, `Footwear & Trekking`, `Health & Documents`) with navy icon boxes + white bottom banner linking to `/trip-builder`.
  - `#kosher` (**Dark `.sec--dark`**): 2×2 `.surface-glass-dark` Israeli traveler & kosher/Shabbat logistics cards.
  - `#faq` (**Light `.sec`**): 2-column FAQ cards + `.builder-summary-dark` bottom action banner (`Build Your Trek` Glacier CTA + `Custom Enquiry` Glass CTA).

**Copy-Paste AI Prompt — Guides Hub (`/[locale]/guides`):**
> Design the 6-section `/[locale]/guides` Preparation & Safety Hub. Centered dark `PageIntro` with breadcrumbs and 6 frosted anchor-jump pills (`Regions`, `Permits`, `Altitude`, `Packing`, `Kosher`, `FAQ`). Alternate sections with smooth `.sec--dark::before/after` fades: (1) Light 3-column Regional Comparison cards; (2) Dark 2×2 Glass Permit cards + Glacier-bordered official fee note; (3) Light 2×2 Altitude Safety cards + Ice-Blue emergency warning callout; (4) Soft-light `#eef2f7` 3-column Packing Checklist cards + Trip Builder CTA bar; (5) Dark 2×2 Glass Kosher & Israeli Traveler Logistics cards; (6) Light 2-column FAQ grid + dark rounded-3xl final Trip Builder / Enquiry banner.

---

### 8.6 About (`/[locale]/about`), Contact (`/[locale]/contact`) & Policies (`/[locale]/policies`)
- **About (`/[locale]/about`):** Centered `PageIntro` (`brand` + motto), editorial mission prose, 2-column light `.surface-card` pillars (`Certified Alpine Safety`, `Tailored for Israeli Travelers`), and a dark `.sec--dark` Official Licensing (`NTB`, `TAAN`, `NMA`) `.surface-glass-dark` band with dual CTAs.
- **Contact (`/[locale]/contact`):** Centered `PageIntro` (`24/7 Hebrew & English Support`), 2-column equal-height split: Left `.builder-summary-dark` **Direct WhatsApp Chat** card (Glacier icon box, Glacier CTA button, `~15 mins` pulse indicator); Right `.surface-card` **Kathmandu Headquarters** details (`Thamel Marg`, support/bookings email with `dir="ltr"`, phone, office hours, Trip Builder link).
- **Policies (`/[locale]/policies`):** Centered `PageIntro`, 2×2 `.surface-card` grid (`Deposit & Authoritative USD Policy`, `14-Day Quotation Snapshots`, `Cancellations & Refunds`, `Traveler Data & Payment Security`), centered dark pill CTA to `/trip-builder`.

**Copy-Paste AI Prompt — About, Contact & Policies:**
> Design `/about`, `/contact`, and `/policies` using the unified dark `PageIntro` -> Cloud White `.surface-card` -> atmospheric `.sec--dark` pattern. On `/about`, pair 2 light pillar cards (`Certified Alpine Safety`, `Tailored for Israeli Travelers`) with a dark glass `Official Licensing (TAAN / NTB)` showcase band. On `/contact`, contrast a dark `.builder-summary-dark` WhatsApp card (with Glacier button and live pulse status) alongside a crisp white Kathmandu Headquarters contact card (`dir="ltr"` emails/phones). On `/policies`, present a balanced 2×2 `.surface-card` grid covering USD Deposits, 14-Day Quote Locks, Refunds, and Data Privacy.

---

### 8.7 Custom Enquiry (`/[locale]/enquiry`)
- **Layout:** `.transaction-page` canvas, centered `PageIntro`, `max-w-5xl` container.
- **Form Surface (`EnquiryFormClient`):** `.surface-card` with Zod-validated fields: Full Name, Email (`dir="ltr"`), Phone (`dir="ltr"`), Preferred Trek selector (including `Custom / Multi-Region`), Travelers Count, Preferred Start Date + Flexible Dates checkbox, Custom Duration Days, Message textarea, and Submit button (`bg-[var(--navy)]`). Success state shows generated `ENQ-...` reference badge + WhatsApp follow-up link.
- **Reassurance Strip:** 3-column `.surface-card` grid (`Alpine Safety & Standards`, `Israeli Trekker Friendly`, `Guaranteed Transparency`).

**Copy-Paste AI Prompt — Custom Enquiry (`/[locale]/enquiry`):**
> Design `/[locale]/enquiry` on a soft radial `.transaction-page` (`#f5f7fa`) canvas below a centered dark `PageIntro`. Place the primary `.surface-card` form (`max-w-5xl`): 2-column grid for traveler details (`dir="ltr"` email/phone), trip/custom route selector, group size, flexible-date toggle, duration, notes textarea, and full-width `#0b1628` pill submit button. Include a crisp `ENQ-...` confirmation state and a 3-column reassurance card row beneath (`Alpine Safety`, `Israeli Trekker Friendly`, `Transparent Pricing`).

---

### 8.8 Traveler Portal & Milestone Timeline (`/[locale]/portal`)
- **Layout & Data Honesty Rules:**
  - Compact centered `PageIntro` (`Track Quote & Booking`).
  - Overlapping `-mt-6` `max-w-6xl` 12-column grid:
    - **Left 6 Cols (`.surface-card` Lookup Form):** Reference code input (`dir="ltr"` `font-mono`, `ST-...` / `BK-...`), Email input (`dir="ltr"`), inline rose error alert, `#0b1628` pill `Check Status` button, privacy lock note.
    - **Right 6 Cols (Verified Summary + Visual Milestone Timeline):**
      - *Idle state:* Crisp white `.surface-card` explaining what travelers can check (quote validity, booking deposit/balance, printable document access).
      - *Verified state:* `.builder-summary-dark` dark card showing Trek Title, Kind badge (`QUOTE` / `BOOKING`), `ST-...` / `BK-...` mono reference, status pill, 2×2 metadata grid (`Travelers`, `Duration`, `Departure Date`, `Valid Until`), **Visual Milestone Progression Timeline** (4–5 step track with completed `--glacier` nodes, active pulse ring, and upcoming muted nodes derived strictly from `result.kind`, `result.status`, `result.paidAmountCents`, `result.balanceDueCents`), USD financial summary (`Total Locked`, `Deposit Required`, `Paid Amount`, `Balance Due`), and full-width Glacier CTA (`Open Full Quotation` / `Open Booking & Payment`).
      - **Strict PII Rule:** Never display `passportDetails`, `emergencyContact`, `rejectionReason`, `notes`, or `specialRequests`.
  - **Bottom Help Strip:** 3-column `.surface-card` row (`WhatsApp Support`, `Start a New Estimate`, `Preparation & Guides`).

**Copy-Paste AI Prompt — Traveler Portal & Timeline (`/[locale]/portal`):**
> Design `/[locale]/portal` with a compact centered dark `PageIntro` and an overlapping 12-column `6/6` split. Left `.surface-card`: Reference (`dir="ltr"` mono `ST-...` / `BK-...`) and Email (`dir="ltr"`) verification inputs, privacy lock notice, and `#0b1628` pill submit button. Right `.builder-summary-dark` result card: trek title, status pill, 2×2 metadata grid, a horizontal/vertical **Milestone Progression Timeline** (Glacier Cyan `#4fc3e0` completed nodes, crisp active state, muted upcoming nodes showing Quote Issued -> Reviewed -> Booking Registered -> Deposit Paid -> Expedition Ready), itemized USD financial totals (`Locked Total`, `Deposit`, `Paid`, `Balance Due`), and a full-width Glacier CTA linking to the full document. Omit all sensitive PII (`passport`, `emergency contact`, `notes`). Below: 3-column help cards.

---

### 8.9 Official Quote Snapshot (`/[locale]/quotes/[reference]`)
- **Layout:** Compact `PageIntro` (hidden in `print:hidden`), `-mt-6` `max-w-5xl` printable `.surface-card` formal document:
  - **Document Header:** Mountain emblem (`--navy` to `--mountain-blue`), `Shalom Treks` + `TAAN & NTB Licensed`, `ST-...` mono reference + `v1` version badge + status pill (`ISSUED`, `ACCEPTED`, `CHANGES_REQUESTED`, `REJECTED`, `SUPERSEDED`, `EXPIRED`) + `Valid Until` & `Issued` dates.
  - **2-Column Metadata Cards:** Customer Details (`name`, `email`, `phone`, `country`) & Route Summary (`tripTitle`, `durationDays`, `travelersCount`, `destination`).
  - **Itemized Breakdown Table:** Columns `Description`, `Type`, `Qty`, `Unit Price`, `Total` (`font-mono tabular-nums`, `text-end` on currency).
  - **Totals Summary Box:** `Base Price`, `Add-ons`, `Group/Promo Discount`, `Custom Adjustment`, bold `Total Payable` (`font-mono text-xl text-[var(--navy)]`), and `Per Person Rate`.
  - **Terms & Notes Card:** 14-day lock terms, custom request notes, and customer change-request note.
  - **Interactive `QuoteActions` Bar (`print:hidden`):** When `ISSUED` or `CHANGES_REQUESTED` and not expired: `Accept Quotation`, `Request Changes` (toggles inline textarea), `Decline Quote` (`rose` outline), `WhatsApp` (`--mountain-blue`), and `Print`. When `ACCEPTED`: Glacier confirmation banner + `Proceed to Booking & Permit Deposit -> /[locale]/booking/[reference]`.

**Copy-Paste AI Prompt — Official Quote Document (`/[locale]/quotes/[reference]`):**
> Design `/[locale]/quotes/[reference]` as a formal, print-ready quotation snapshot (`print:shadow-none`) overlapping a compact dark `PageIntro`. Inside a white `rounded-3xl` document card: brand header with `ST-...` mono reference, version badge (`v1`), status pill, and validity date; 2-column Customer & Route summary cards; clean itemized pricing table with right-aligned (`text-end`) tabular mono USD amounts; subtotal/discount/total card; 14-day lock terms box; and a `print:hidden` action bar supporting `Accept`, inline `Request Changes`, `Decline`, `WhatsApp`, and `Print`, transitioning seamlessly into a Glacier confirmation banner with `Proceed to Booking & Permit Deposit`.

---

### 8.10 Booking & Sandbox Permit Deposit (`/[locale]/booking/[reference]`)
- **Layout:** Compact centered `PageIntro`, `-mt-6` `max-w-6xl` container:
  - **Phase 1 — Booking Registration (`8/4` Split):**
    - *Left 8 Cols (`.surface-card` Form):* Departure Date + Emergency Contact (`name`, `phone`, `relationship`), Official Nepal Permits Registration (`Passport Number`, `Expiry`, `Nationality`), Payment Option cards (`20% Permit Deposit` vs `100% Full Payment` with `--glacier` active border), Special Food/Briefing Notes, and `Lock Booking` `#0b1628` pill submit button.
    - *Right 4 Cols (`.builder-summary-dark`):* Trip title, duration & pax, Total Tour Rate, Permit Deposit %, `Due Today` (`text-[var(--glacier-highlight)]`), `Balance Due`, and `ST-...` lock guarantee.
  - **Phase 2 — Sandbox Payment Authorization (`max-w-2xl` `.surface-card`):**
    - Booking reference (`BK-...`) + `PENDING_PAYMENT` badge.
    - Explicit Ice-Blue **Sandbox Mode Notice Banner** (clearly disclosing no real card charge occurs).
    - 3 radio payment test methods (`Visa Test •••• 4242`, `MasterCard Test •••• 5555`, `Direct Bank Transfer / SWIFT`), Charge Amount Today vs Remaining Balance summary box, and `Authorize $X` `#0b1628` submit button.
  - **Phase 3 — Confirmed Receipt Card:** Centered `CheckCircle2` in dark icon box, `BK-...` & `PAY-...` receipt summary, `WhatsApp Expedition Concierge` dark pill CTA, and `Back to Treks` link.
  - **Bottom Reassurance Grid:** 3-column `.surface-card` (`20% Deposit Guarantee`, `Transparent Terms`, `Direct WhatsApp Support`).

**Copy-Paste AI Prompt — Booking & Sandbox Checkout (`/[locale]/booking/[reference]`):**
> Design `/[locale]/booking/[reference]` on a `.transaction-page` canvas below a compact dark `PageIntro`. Phase 1 (`8/4` split): white `.surface-card` form for departure date, emergency contact, Nepal TIMS passport registration, 2-card Payment Option selector (`20% Permit Deposit` vs `100% Full Payment` with Glacier Cyan active ring), and special dietary/briefing notes, paired with a sticky `.builder-summary-dark` totals sidebar. Phase 2: centered `max-w-2xl` card featuring an explicit Ice Blue `SANDBOX MODE` notice banner, selectable test payment methods, due-today breakdown, and `#0b1628` authorize CTA. Phase 3: confirmation receipt card displaying `BK-...` and `PAY-...` references with WhatsApp concierge CTA.

---

## 9. 4-Step Visual Trip Builder — Specifications & AI Prompts

Route: `/[locale]/trip-builder` (`src/app/[locale]/trip-builder/page.tsx` + `src/features/trip-builder/components/*`)  
Bottom Padding Rule: Preserve `pb-32 lg:pb-16` on `<main>` to clear the mobile bottom summary bar.

### 9.1 Builder Architecture & Shared Chrome
- **Dark Bleed Header:** Title, subtitle, and Frosted Currency Pill Bar (`USD` authoritative active in `--glacier`; `ILS` & `NPR` render display-only warning note in `--glacier-highlight`).
- **`BuilderStepper`:** 4-column interactive step pills (`1: Route`, `2: Party & Dates`, `3: Add-ons`, `4: Review & Quote`). Active step uses solid `bg-[var(--navy)] text-white` with `--glacier` number badge; completed steps show `--glacier/12` tint + checkmark; locked future steps show `Lock` icon. Mobile renders an inline `Step X of 4` progress bar (`from-[var(--mountain-blue)] to-[var(--glacier)]`).
- **Workspace Split (`lg:grid-cols-12`):** `lg:col-span-7` active step panel + prev/next footer buttons; `lg:col-span-5` sticky `.builder-summary-dark` Live Estimate Sidebar (`lg:sticky lg:top-24`).

### 9.2 Step-by-Step Specifications
1. **Step 1 — Route Selection (`StepRouteSelect`):**
   - Region (`ALL` + destinations) and Difficulty filter pill rows inside a cloud-white filter box.
   - 2-column visual route cards: `160px` photo header, destination frosted pill, `Selected` Glacier badge, duration/altitude/USD rate footer overlay, title + difficulty badge, 2-line summary, booking-mode cue (`INSTANT`/`HYBRID`/`ENQUIRY_ONLY`), scheduled departure count pill, and explicit `Select & Continue` button.
2. **Step 2 — Pace, Mode & Departure Calendar (`StepPartyDates`):**
   - **Travel Mode Switcher:** 2 large toggle cards (`Fixed Group Departure` vs `Private Flexible Dates`), active card in solid `bg-[var(--navy)] text-white` with `--glacier` border.
   - **Visual Departure Calendar / Month-Grouped Grid (when `FIXED`):** Group `tripDepartures` by month (`YYYY-MM`) with start -> end date range, live seat-availability progress meter (`seatsRemaining` / total), status pill (`OPEN`, `LIMITED`, `FULL`), and departure `priceOverrideCents` badge when set; displays rose `ShieldAlert` if `travelersCount > seatsRemaining`. When `PRIVATE`, renders flexible date picker.
   - **Party Size & Group Discount Tiers:** `– / +` stepper (`1–50`) + clickable tier grid derived strictly from `deriveGroupDiscountTiers` (`1–N`, `-5%`, `-10%`, `-15%`) highlighting active tier in `--navy` + `--glacier-highlight`.
   - **Pace / Extra Days Tuner:** `– / +` control (`-2` to `+5` days) updating effective duration (`Base + Extra`).
   - **Promo & Local Traveler Row:** Uppercase promo code input with honest status feedback (`APPLIED`, `OUTBID`, `NOT_FOUND` via `validatePromoCodeAgainstRules`) + Local Traveler discount checkbox.
3. **Step 3 — Comfort, Room & Gear Add-ons (`StepAddonsCustomize`):**
   - Category filter pills (`ALL`, `TRANSPORT`, `GEAR`, `LODGING`, `SERVICE`).
   - Interactive full-width option rows displaying category icon (`BusFront`, `Backpack`, `BedDouble`, `Sparkles`), unit price + multiplier cue (`travelers × days`, `per person`, `per group`), live calculated USD impact pill (`+$X`), checkmark toggle, and symmetric incompatibility warning (`findAddonConflict`) disabling conflicting options with an explanation of which selected add-on conflicts.
   - **Open Decision Guardrail:** Room/comfort choices map strictly to configured `TripAddon` rows; never invent odd-numbered room-sharing pricing math.
4. **Step 4 — Review & Official Quote Lock (`StepReviewQuote`) + `BuilderLiveSummary`:**
   - 3-column editable summary tiles (`Route`, `Party & Dates`, `Add-ons`) with `Edit` jump links.
   - Transparent itemized USD breakdown table (`Item`, `Qty`, `Unit`, `Subtotal`), seasonal/discount lines, locked total, per-person rate, and provisional note.
   - Inline customer quote request form (`Full Name`, `Email` `dir="ltr"`, `Phone` `dir="ltr"`, `Notes`, mandatory WhatsApp consent checkbox) submitting to `submitQuoteRequestAction`.
   - Submitted Confirmation State: `ST-...` mono card, locked USD total, 14-day validity date, `Open Official Quote ->`, `Proceed to Booking & Permit Deposit ->` (unless `ENQUIRY_ONLY`), and `Build Another Trip`.
   - **Sticky Dark Live Summary (`BuilderLiveSummary`) & Mobile Collapsible Bottom Bar:** Displays selected trip thumbnail, discount summary pill, itemized line items, subtotals, grand USD total (`--glacier-highlight`), `20% Deposit Preview`, `Jump to Review` Glacier CTA, and mobile fixed bottom bar (`fixed inset-x-0 bottom-0 z-40 lg:hidden`) with expandable drawer.

**Copy-Paste AI Prompt — 4-Step Visual Trip Builder (`/[locale]/trip-builder`):**
> Design the 4-Step Interactive Trip Builder for Shalom Treks. Top: dark `page-hero-bleed` header with frosted currency pill bar (`USD` authoritative active in `#4fc3e0`, `ILS`/`NPR` showing display-only notices). Below: a 4-pill `BuilderStepper` (`1 Route`, `2 Party & Dates`, `3 Add-ons`, `4 Review & Quote`) plus mobile percentage progress bar. Main `7/5` desktop grid (`pb-32 lg:pb-16` for mobile drawer clearance):
> - **Left 7 Cols (White `.surface-card`):**
>   - *Step 1:* Region & Difficulty filter chips + 2-column photo route cards with booking-mode pills, open departure counts, and `Select & Continue`.
>   - *Step 2:* `Fixed Group Departure` vs `Private Flexible Dates` cards; when Fixed, render a **month-grouped Departure Calendar grid** with date ranges, seat-capacity progress bars (`seats left`), status pills, and price overrides; below, party size stepper with live Group Discount Tier progress cards (`-5%`, `-10%`, `-15%`), Pace/Extra Days tuner, Promo code validator, and Local Traveler toggle.
>   - *Step 3:* Category filter chips (`Transport`, `Gear`, `Lodging`, `Service`), selectable add-on rows showing live calculated USD subtotal impact (`+$X`), multiplier math, and symmetric conflict lock banners.
>   - *Step 4:* 3 editable jump tiles, full itemized USD breakdown table, and quote request form with WhatsApp consent -> `ST-...` locked snapshot confirmation card.
> - **Right 5 Cols (Sticky `.builder-summary-dark`):** Selected route thumbnail, active discount banner, live line items, subtotals, large tabular mono USD total (`#9be3f2`), 20% permit deposit preview, and Glacier Cyan CTA. On `<1024px`, dock a compact dark bottom bar with live USD total, `Details` drawer toggle, and `Next Step` Glacier pill.

---

## 10. Admin Operations Workspace (All 9 Pages) — Specifications & AI Prompts

All authenticated admin pages share `.admin-page`, `AdminNav` (`src/components/layout/admin-nav.tsx`), strict server-side RBAC, and zero yellow/amber/emerald/teal tokens.

### 10.1 Admin Navigation Chrome (`AdminNav`)
- Compact `.page-hero-bleed.page-hero-bleed--compact.admin-nav` header:
  - Left: `44px` frosted Glacier-bordered Shield badge, eyebrow, serif title (`Operations & Admin`), and role pill (`ADMIN`, `OPERATIONS`, `FINANCE`, `PRICING_MANAGER`, `CONTENT_MANAGER`, `VIEWER`).
  - Right: `AdminSessionControls` sign-out glass pill with positioned error popover.
  - Bottom: Horizontal scrollable frosted pill bar (`.admin-nav__links`) filtered strictly by `ROLE_ALLOWED_TABS[role]`; active tab renders `bg-[var(--glacier)] text-[var(--navy)]`.

### 10.2 `/admin/login` — Split-Screen Himalayan Auth (`src/app/[locale]/admin/login/page.tsx`)
- **Structure:** Full-bleed `min-h-[100svh]` `1.08fr / 0.92fr` grid hiding public navbar/footer/chat widget.
  - **Left Brand Panel (`.admin-auth-brand`):** Dark navy radial gradient + subtle concentric orbit rings (`::after`), white-inverted `shalom_treks_logo.svg`, Glacier-highlight eyebrow, large serif display headline (`11ch` max), description, 3-path geometric mountain line-art SVG (`#4fc3e0` + `#dce5ef` strokes), and bottom mono coordinates (`27°59'17.9"N · 86°55'31.2"E`).
  - **Right Auth Panel (`.admin-auth-panel`):** Centered `max-w-[28rem]` card with Ice-Blue shield mark, eyebrow, serif H2, `AdminLoginForm` (Email `dir="ltr"`, Password, inline rose error box, full-width `#0b1628 -> #24476b` pill submit button), and security note.

**Copy-Paste AI Prompt — Admin Login (`/admin/login`):**
> Design the split-screen `/[locale]/admin/login` experience (`1.08fr / 0.92fr`, hiding site header/footer). Left panel: deep Himalayan Navy (`#0b1628` to `#142640`) with subtle circular altitude rings, inverted white `Shalom Treks` logo, crisp eyebrow, bold serif headline, clean vector mountain ridge line art in Glacier Cyan (`#4fc3e0`) and Ice Blue (`#dce5ef`), and bottom monospace coordinates (`27°59'17.9"N · 86°55'31.2"E`). Right panel: Cloud White (`#f5f7fa`) canvas with centered sign-in form (`dir="ltr"` email input, password input, rose validation alert, full-width navy gradient pill button, and RBAC security footnote). Support `dir="rtl"` clean column mirroring.

### 10.3 `/admin` — Role-Gated Operational Overview (`src/app/[locale]/admin/page.tsx`)
- **Sections:**
  1. **Denied Banner (conditional `?denied=1`):** Status warning card (`--status-warning-*`).
  2. **Role & Quick Links Card (`.surface-card` overlapping `-mt-8`):** Serif title, Role badge, signed-in email (`font-mono`), and quick-jump pill links gated by RBAC permissions.
  3. **Role-Gated KPI Strip (4-column desktop):** Pending Enquiries, Active Quotes, Confirmed Bookings, Published Trips, Collected Revenue (USD), Outstanding Balance (USD) — each with uppercase label, large mono figure, sub-metric, and Ice-Blue / Navy / Glacier icon tile.
  4. **Role-Gated Operational Queue Panels (`lg:grid-cols-12`, 6-col cards):** Recent Enquiries, Recent Quotes (`v1` badges + USD), Recent Bookings, Catalog & Upcoming Departures (`bookedSeats/maxCapacity`), Reports Funnel Preview, Customer & WhatsApp Directory Links.
  5. **Full-Width Audit Trail (`lg:col-span-12`):** `audit:read`-gated recent admin activity log.

### 10.4 `/admin/enquiries` — Custom Enquiries Queue (`src/app/[locale]/admin/enquiries/page.tsx`)
- **Sections:** 3-card KPI row (`Total Enquiries`, `Pending Review`, `Quoted`), `.admin-table` card with status filter pills (`ALL | PENDING | REVIEWING | QUOTED | CLOSED`), 6-column responsive table (`Ref/Date/Source`, `Lead Traveler` with mono email/phone, `Trek & Party`, `Dates & Duration`, `Status` badge, `Actions`: `AdminEnquiryActions` review/convert-to-quote controls + pre-filled WhatsApp button + linked `ST-...` quote button).

### 10.5 `/admin/quotes` — Versioned Quotations Console (`src/app/[locale]/admin/quotes/page.tsx`)
- **Sections:** 4-card KPI row (`Total Quotes`, `Active Locked`, `Accepted`, `Expired` in rose), `.admin-table` card with status filter pills (`ALL | ISSUED | ACCEPTED | CHANGES_REQUESTED | REJECTED | SUPERSEDED`), 6-column table (`Ref + vN`, `Customer`, `Trek Route`, `Locked USD Total + Per Pax`, `Status`, `Actions`: View + `StaffReviseModal`).
- **`StaffReviseModal`:** Frosted dark overlay (`bg-[var(--navy)]/65 backdrop-blur-xs`), `.surface-card` dialog allowing pricing-authorized staff to set `customAdjustmentCents`, revision notes, and updated terms to issue a new versioned snapshot while marking prior version `SUPERSEDED`.

### 10.6 `/admin/bookings` — Bookings, Permit Deposits & Refunds (`src/app/[locale]/admin/bookings/page.tsx`)
- **Sections:** 4-card KPI row (`Total Bookings`, `Permits Confirmed`, `Pending Deposit`, `Paid Revenue USD`), `.admin-table` card with status filter pills (`ALL | PENDING_PAYMENT | CONFIRMED | CANCELLED`), 6-column table (`Booking Ref + Departure + Payment Option`, `Lead Traveler`, `Trek & Special Requests`, `Paid / Balance / Total / Refunded` mono column, `Status`, `Actions`: WhatsApp, View, `StaffPaymentModal`, `StaffBookingActions`).
- **`StaffPaymentModal` & `StaffBookingActions`:** Modal for recording manual/wire/balance USD payments (`payments:write`) + status/cancellation/refund modal (`bookings:write`, `refunds:write`) inside `.surface-card` dialogs.

### 10.7 `/admin/catalog` — Trips, Departures, Add-ons & Pricing Rules (`src/app/[locale]/admin/catalog/page.tsx`)
- **Sections:** `CatalogManagerClient` tabbed workspace (`Trips`, `Departures`, `Add-ons`, `Pricing Rules`) gated by `catalog:write` and `pricing:write`:
  - *Trips Tab:* Catalog table (title EN/HE, region, duration, difficulty, booking mode, USD base rate, deposit %, published toggle) + Create/Edit trip form grid.
  - *Departures Tab:* Live uncached departure table with seat-capacity progress bar (`bookedSeats / maxCapacity`), status badge (`OPEN|LIMITED|FULL|CANCELLED`), price override, and Create/Update departure form.
  - *Add-ons Tab:* Active/inactive add-ons (`PER_PERSON`, `PER_GROUP`, `PER_DAY`, category, conflict slug) + Create/Edit form.
  - *Pricing Rules Tab:* Active/stackable rules (`GROUP_DISCOUNT`, `SEASONAL_SURCHARGE`, `LOCAL_DISCOUNT`, `PROMO_CODE`) with version numbers and rule editor.

### 10.8 `/admin/customers` — Traveler Directory (`src/app/[locale]/admin/customers/page.tsx`)
- **Sections:** `.admin-table` card with search form (`q` input with `Search` icon + `#0b1628` Filter button) and 6-column directory (`Customer Name/Email/Phone`, `Enquiries`, `Quotes`, `Bookings`, `Total Paid USD`, `Outstanding USD`).

### 10.9 `/admin/messages` — WhatsApp Automation & Audit Log (`src/app/[locale]/admin/messages/page.tsx`)
- **Sections:** 3-card KPI row (`Automated Triggers`, `Active Templates`, `Unique Trekkers`), honest Provider Mode Banner (`AUDIT_MODE` vs `META_CLOUD` using `--status-pending-*`), and 6-column `.admin-table` audit log (`Recipient & Timestamp`, `Trigger Event`, `Template & Preview`, `Provider Mode` badge, `Delivery Status` badge, `Open Chat` WhatsApp button).

### 10.10 `/admin/reports` — Funnel Analytics, Revenue & Audit Trail (`src/app/[locale]/admin/reports/page.tsx`)
- **Sections:**
  1. **Control Card:** Title, subtitle, range pill switcher (`All Time`, `30 Days`, `7 Days`), and `ReportsExportClient` CSV/print export button.
  2. **Top 4 KPI Cards:** Collected Revenue, Outstanding Balance, View-to-Book Funnel %, Quotes Issued.
  3. **5-Step Visual Funnel Card:** 5-column horizontal cards (`01`–`05`) showing step count, step-to-step conversion pill, and Glacier-to-Navy progress bar.
  4. **8/4 Grid:** 8-col Route Performance table (`Trek Route`, `Views`, `Quotes`, `Bookings`, `Collected USD`) + 4-col Add-on Popularity cards.
  5. **Full-Width Audit Log (`lg:col-span-12`):** `audit:read`-gated table (`Timestamp`, `Actor`, `Role`, `Action`, `Entity`).

**Copy-Paste AI Prompt — Admin Workspace (All 9 Pages):**
> Design the Shalom Treks Admin Operations Workspace (`/admin`, `/admin/enquiries`, `/admin/quotes`, `/admin/bookings`, `/admin/catalog`, `/admin/customers`, `/admin/messages`, `/admin/reports`) using the unified Himalayan Navy (`#0b1628`) & Cloud White (`#f5f7fa`) design system. Top: compact `.page-hero-bleed` `AdminNav` containing a frosted Glacier-bordered Shield badge, role pill (`OPERATIONS`, `FINANCE`, etc.), sign-out control, and a horizontal scrollable frosted pill tab bar where the active tab is solid Glacier Cyan (`#4fc3e0`) with `#0b1628` text. Below (`-mt-8` overlap): clean white `.surface-card` KPI cards with tabular monospace USD numbers and Ice Blue/Navy icon tiles; `.admin-table` cards with `#dce5ef` headers, subtle `#f5f7fa` row hover, status filter pills, and clean action buttons/modals (`StaffReviseModal`, `StaffPaymentModal`, `CatalogManagerClient` tabs with departure seat-capacity bars, honest `AUDIT_MODE` WhatsApp banner, and 5-step Funnel Progression + full-width `lg:col-span-12` Audit Log on `/admin/reports`). Strictly zero yellow, amber, emerald, or teal anywhere; full LTR & Hebrew RTL support.

---

## Appendix A — Quick Verification Checklist for Designers & Engineers

- [ ] **Zero Yellow/Amber/Emerald/Teal:** Confirmed `0` occurrences across CSS, TSX, SVGs, and mockups.
- [ ] **Smooth Atmospheric Transitions:** Every dark/light boundary uses `.page-hero-bleed::after`, `.sec--dark::before|after`, `.tone-fade`, or `.home-hero__bottom`.
- [ ] **English (LTR) & Hebrew (RTL):** Tested at `1440×900` and `390×844` with logical spacing, `rtl:rotate-180` icons, and `dir="ltr"` reference/email/phone inputs.
- [ ] **Data Honesty & Minor Units:** USD minor units authoritative; `ILS`/`NPR` display-only; `SANDBOX` & `AUDIT_MODE` & `Sample` tags visible; Portal PII omitted; `departures` uncached.
