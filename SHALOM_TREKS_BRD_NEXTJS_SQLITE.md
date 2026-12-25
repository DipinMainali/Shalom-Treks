# Shalom Treks — BRD and Next.js + SQLite Agent Build Specification

**Document type:** Business Requirements Document (BRD), technical starting architecture, and coding-agent instructions  
**Product:** Shalom Treks travel and trekking platform  
**Version:** 0.2  
**Status:** Discovery in progress; implementation should begin with foundation and MVP planning  
**Motto:** “Choice of yours” — follow a recommended trip or customize your own.

## 1. Mission

Build a modern, fast, mobile-friendly travel and trekking platform for Shalom Treks, primarily serving Israeli travelers. Customers can discover treks and tours, compare options, build customized itineraries, see transparent live price estimates, request quotations, communicate with Shalom Treks, and book/pay online when a trip's policy allows it.

Existing brand reference: https://www.shalomtreks.com/  
Competitor/reference: https://www.magicalnepal.com/  
Additional supplied reference: https://flighttours.com/ (recheck availability; it was not accessible as an active travel site during initial review).

Use competitor sites for inspiration, not copying. Do not copy proprietary text, images, code, or distinctive design.

## 2. Coding-agent rules

1. Read this document before implementing.
2. The project is new and the intended stack is Next.js + TypeScript + SQLite. Use the current stable, mutually compatible versions at setup time and document the versions selected.
3. Use Next.js App Router. Do not introduce a separate backend service unless a clear need is identified and approved.
4. Keep code modular by business domain. Avoid one giant page, giant API route, or generic catch-all service.
5. Do not implement the entire product in one pass. Work in small phases and keep the application runnable.
6. Do not invent business policies. Label each requirement as CONFIRMED, PROPOSED, or OPEN DECISION.
7. Do not fake live exchange rates, successful payments, inventory availability, WhatsApp delivery, AI answers, or analytics.
8. Do not replace the database, ORM, UI library, or architecture without explaining the reason and obtaining approval.
9. Before coding, report the initial architecture, folder structure, setup commands, open decisions that block implementation, and phase plan.
10. Use server-side validation for every mutation. Validate inputs with Zod or equivalent.
11. Keep business/domain logic separate from UI components, route handlers, and database-specific queries.
12. Use environment variables for secrets. Commit only `.env.example` with placeholder values.
13. Add migrations and tests. Never rely on manually editing the production database schema.
14. After each phase, report files changed, commands run, tests, limitations, and the next recommended phase.
15. If a requirement cannot be implemented safely without a business decision, build a clear extension point or ask one focused question rather than guessing.

## 3. Confirmed business requirements

### 3.1 Market, languages, currencies

**CONFIRMED**

- Primary target market: Israeli travelers.
- Launch languages: Hebrew and English.
- Display currencies: USD, ILS, NPR.
- Hebrew must support correct right-to-left (RTL) layout.
- The platform should be extensible to additional languages.

**OPEN DECISIONS**

- Default language and language selection behavior.
- Whether all admin screens need Hebrew.
- Independent configured prices per currency vs a base currency with exchange rates.
- Accounting and settlement currency, exchange-rate source, update frequency, markup, and rounding.
- Payment gateway and the currencies/payment methods it supports.

### 3.2 Trip formats

**CONFIRMED**

- Fixed departure dates with group bookings.
- Private trips with flexible dates.
- Custom trips starting with an enquiry.
- Services include trekking, tours, transport, and custom trips.

**PROPOSED**

- Trip discovery by destination, category, duration, difficulty, season, price, and trip type.
- Trip pages with itinerary by day, duration, gallery, price basis, inclusions/exclusions, FAQs, and relevant policies.
- Fixed departures may have capacity and availability state.
- Private trip prices can be estimated before staff confirms availability.
- Custom requests can be reviewed and revised by staff into formal quotations.

### 3.3 Booking and payments

**CONFIRMED**

- Hybrid booking model: online enquiry/quotation and online booking where appropriate.
- Full payment or deposit depending on trip rules.

**OPEN DECISIONS**

- Which trips allow immediate booking.
- Deposit amount/percentage and balance deadlines.
- Quote expiry, availability hold, cancellations, refunds, and payment-failure policy.
- Customer account vs guest checkout.
- Tax, invoice, and receipt requirements.

### 3.4 Pricing and customization

**CONFIRMED**

- Customers see live prices as they customize.
- Price components may include base trips, add-ons, shared services, rooms, food, private jeep, seasonal charges, extra days, and discounts.
- Group and local-traveler discounts are desired.

**TECHNICAL REQUIREMENTS**

- Frontend estimates are provisional; the server recalculates and validates all prices before quote issuance and payment.
- Return itemized costs, quantities, unit prices, subtotals, discounts, fees/taxes where applicable, and totals.
- Save a quote snapshot including currency, selected options, pricing rules/versions, terms, validity period, and total.
- Never silently change an already issued quote when a pricing rule changes.
- Use precise money representation (integer minor units or a suitable decimal approach), not binary floating point for authoritative calculations.
- Add unit tests for pricing calculations, precedence, date boundaries, discounts, invalid combinations, and rounding.
- Avoid unrestricted rule-language engines initially. Use explicit, typed pricing rule kinds and documented precedence.

**OPEN DECISIONS**

- Per-person vs per-group vs per-day price basis.
- Group discount thresholds and whether they stack with promotions.
- Local-traveler eligibility and verification.
- Room-sharing and odd-numbered group calculations.
- Seasonal surcharge date interpretation.
- Extra-day pricing behavior.
- Price override permissions and approval.

## 4. Website, engagement, and reporting

### Public website

**PROPOSED**

- Home page, trip listings/search, trip detail, destination/activity guides, about/contact, policies, FAQs, reviews, custom trip builder, enquiry/quote views, booking/payment flow.
- SEO metadata and localized URL strategy.
- Optimized images and accessible, responsive UI.
- Content publishing workflow and structured itinerary data.

### Website chat and RAG

**CONFIRMED**

- Website chat about trips.
- Retrieval-augmented generation (RAG).
- English and Hebrew at launch, with future language expansion.

**PROPOSED**

- Retrieve only from approved trip content, FAQs, policies, and other authorized sources.
- Link to relevant content where possible.
- Ask clarifying questions and hand over to staff when uncertain.
- Do not invent pricing, availability, policies, or booking/payment success.
- Test Hebrew, RTL rendering, mixed-language terms, and numeric content.

**OPEN DECISIONS**

- AI provider, RAG sources, data retention, staff handover channel, and whether chat may create enquiries or draft itineraries.

### WhatsApp automation

**CONFIRMED**

- WhatsApp automation is required.

**PROPOSED**

- Use the official WhatsApp Business Platform or an approved provider.
- Candidate flows: enquiry acknowledgement, quote ready/reminder, incomplete booking reminder, payment receipt, departure reminder, and staff handover.
- Track provider status where available; respect consent, templates, opt-outs, and applicable messaging rules.
- Make sending retry-safe and idempotent.

**OPEN DECISIONS**

- Provider, exact triggers, message timing, language templates, consent capture, and whether staff can reply from the admin system.

### Analytics and reporting

**CONFIRMED**

- Website engagement analytics and report generation are required.

**PROPOSED**

- Track trip views, search, trip-builder steps, enquiries, quote outcomes, booking starts, payment outcomes, and marketing source.
- Reports: enquiries, quotes, quote-to-booking conversion, bookings by trip/departure, revenue, outstanding balances, cancellations/refunds, discounts, add-on usage, and message outcomes.
- Define event schema, report date basis, currency conversion, permissions, and privacy/consent requirements before implementation.

**OPEN DECISIONS**

- Analytics provider, cookie/consent behavior, exports, scheduled reports, and business targets.

## 5. Recommended technical architecture

### 5.1 Stack

- Next.js App Router.
- TypeScript with `strict: true`.
- Tailwind CSS and shadcn/ui for reusable accessible UI.
- SQLite for local development and initial low-volume deployment.
- Prisma ORM for schema modeling and migrations, unless repository assessment identifies a strong reason to use another maintained ORM.
- Zod for request/form/environment validation.
- React Hook Form for complex forms where helpful.
- Vitest for unit/integration tests and Playwright for end-to-end tests.
- Use a maintained authentication solution appropriate to the chosen session model; do not invent cryptography or store plaintext passwords.
- Use a Node.js-compatible deployment environment with persistent disk if SQLite is used.

**SQLite deployment warning:** SQLite is appropriate for local development and a controlled early deployment, but deployment must guarantee durable persistent storage, backups, and a single-writer/concurrency strategy. Do not deploy a SQLite file on ephemeral serverless storage or a shared network filesystem without verifying that the platform supports SQLite locking and durability. If high concurrent booking writes, multi-instance scaling, or managed database operations become necessary, plan a migration to PostgreSQL. Keep repository and domain layers modular so this transition is feasible.

### 5.2 Architecture principles

- Prefer server components for read-heavy public pages and SEO-friendly content.
- Use client components only for interactive UI such as the trip builder, filters, and forms.
- Route Handlers or Server Actions may handle mutations, but every mutation must be authorized and validated on the server.
- Do not expose privileged database access in client components.
- Do not treat hiding a button as authorization.
- Separate domain services from database access.
- Use transactions for multi-step operations such as quote/booking creation and payment state updates where supported.
- Use database constraints for uniqueness and referential integrity.
- Keep provider integrations behind adapters/interfaces so payment, AI, analytics, and WhatsApp providers can be replaced.
- Do not cache personalized quotes, payment status, customer data, or private booking data in shared caches.
- Keep API/database calls out of presentational components.

## 6. Suggested folder structure

Adapt to the chosen Next.js version and conventions; do not create empty folders for every possible future feature.

```text
shalom-treks/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── public/
│   ├── images/
│   └── icons/
├── messages/
│   ├── en.json
│   └── he.json
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── (marketing)/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── trips/
│   │   │   │   ├── destinations/
│   │   │   │   ├── about/
│   │   │   │   └── contact/
│   │   │   ├── (booking)/
│   │   │   │   ├── trip-builder/
│   │   │   │   ├── enquiries/
│   │   │   │   ├── quotes/
│   │   │   │   └── bookings/
│   │   │   ├── (admin)/
│   │   │   │   └── admin/
│   │   │   ├── layout.tsx
│   │   │   └── not-found.tsx
│   │   └── api/
│   │       └── webhooks/
│   │           └── payments/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── shared/
│   ├── features/
│   │   ├── trips/
│   │   │   ├── components/
│   │   │   ├── schemas/
│   │   │   ├── types/
│   │   │   └── queries/
│   │   ├── trip-builder/
│   │   ├── pricing/
│   │   ├── enquiries/
│   │   ├── quotes/
│   │   ├── bookings/
│   │   ├── payments/
│   │   ├── customers/
│   │   ├── content/
│   │   ├── notifications/
│   │   ├── ai-assistant/
│   │   ├── analytics/
│   │   └── admin/
│   ├── server/
│   │   ├── db/
│   │   │   ├── client.ts
│   │   │   └── repositories/
│   │   ├── services/
│   │   ├── auth/
│   │   ├── integrations/
│   │   │   ├── payments/
│   │   │   ├── whatsapp/
│   │   │   ├── ai/
│   │   │   └── analytics/
│   │   └── security/
│   ├── lib/
│   │   ├── env.ts
│   │   ├── i18n/
│   │   ├── money/
│   │   └── utils/
│   └── styles/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── .env.example
├── AGENTS.md
├── SHALOM_TREKS_BRD.md
├── README.md
└── package.json
```

Notes:

- This is a starting point, not a mandate to create every folder immediately.
- Keep `src/server` imports server-only. Do not import server/database modules into client components.
- Use feature-local types, schemas, and components where they belong to a domain; keep truly reusable UI in `components/ui`.
- Decide the locale routing/i18n implementation before creating the localized route tree.
- If using a database-backed CMS later, integrate through a content service rather than tightly coupling page components to the database.

## 7. Database modeling guidelines

Do not build the full schema in one unreviewed pass. Start with a minimal set, review relationships, then migrate incrementally.

Likely domains:

- Localized content and locale.
- Destination, Trip, TripCategory, ItineraryDay.
- Departure, capacity/availability.
- Service, AddOn, ServiceOption, Season.
- PricingRule, Discount, Promotion.
- Customer/Traveler/Party.
- TripBuilderDraft/SelectedOption.
- Enquiry/Lead.
- Quote/QuoteVersion/QuoteLineItem.
- Booking/BookingTraveler.
- Payment/PaymentAttempt/Refund.
- Conversation/Message/Consent.
- User/Role/Permission/AuditEvent.
- AI knowledge source metadata if RAG is implemented.
- Analytics event definition (actual event delivery may use an external service).

Database guidelines:

- Use stable primary keys and explicit foreign keys.
- Add uniqueness constraints and indexes based on query patterns.
- Store timestamps consistently (UTC recommended) and display in the selected locale/time zone.
- Define deletion/retention behavior for customer and financial records.
- Do not store raw payment card details.
- Do not store passwords in plaintext.
- Use migrations for every schema change.
- Seed only synthetic demo content; never seed production credentials.
- Keep quote and payment history auditable.
- Use a transaction for multi-record state changes.

## 8. Performance requirements

**CONFIRMED GOAL:** The existing site is slow and the new site should load quickly.

Implementation guidance:

- Use responsive image sizes, modern formats, and lazy loading below the fold.
- Avoid unnecessary client-side JavaScript and hydration.
- Prefer static generation/server rendering for public trip content where appropriate.
- Cache public content with a clear invalidation strategy.
- Never shared-cache private customer or quote data.
- Avoid API waterfalls.
- Provide loading, empty, error, and retry states.
- Measure before setting numeric performance promises.
- Establish performance budgets and monitor Core Web Vitals before launch.

## 9. Security and reliability

- Validate all user input on the server.
- Enforce authentication and authorization at every protected mutation/read.
- Use secure sessions/cookies and a maintained authentication library.
- Rate-limit sensitive endpoints such as login, enquiries, and AI chat where appropriate.
- Use CSRF protection when applicable to the chosen auth/mutation pattern.
- Protect against XSS, injection, SSRF, broken access control, and unsafe file uploads.
- Do not leak stack traces, secrets, or personal data in user-facing errors or logs.
- Keep API keys server-only.
- Use payment provider signatures to verify webhooks.
- Make webhooks idempotent.
- Keep backups and test restore procedures for the SQLite database.
- Separate development, staging, and production settings.
- Create an `.env.example` with names and placeholders only.

## 10. Testing requirements

At minimum:

- Unit tests for pricing calculations, discounts, currency formatting, seasonal boundaries, and invalid option combinations.
- Validation tests for forms and API inputs.
- Integration tests for repositories and quote/booking state changes.
- Payment webhook tests with simulated signed provider events (never real payment success in tests).
- E2E tests for browsing a trip, customizing it, requesting a quote, and a sandbox payment flow when provider integration is approved.
- Localization tests for English and Hebrew RTL.
- Accessibility checks for key customer journeys.
- Performance checks on representative pages.
- Test duplicate submissions, retries, and race conditions around limited departure capacity.

## 11. Implementation phases

### Phase 0 — Project foundation

- Create Next.js App Router + TypeScript project.
- Configure linting, formatting, strict type checking, tests, environment validation, and error handling.
- Configure SQLite and Prisma with first migration and safe development seed.
- Add initial design tokens and accessible UI primitives.
- Decide and configure localization/RTL approach.
- Write setup documentation.

### Phase 1 — Public website

- Header/footer, language switcher, home page, trip listing/detail, destination pages.
- Seed clearly labeled sample content.
- SEO metadata, responsive imagery, loading/error states.
- Measure baseline performance.

### Phase 2 — Trip builder and pricing

- Trip/service option types and schemas.
- Dedicated pricing domain service.
- Itemized live estimate and backend recalculation.
- Add pricing unit tests before accepting real payments.

### Phase 3 — Enquiries and quotations

- Custom trip enquiry.
- Staff review workflow.
- Versioned quotations and quote snapshots.
- Email integration only after provider/configuration approval.

### Phase 4 — Booking and payments

- Availability rules and booking states.
- Deposit/full-payment policies.
- Provider integration, verified webhooks, idempotency, receipt/payment records.
- Use sandbox mode until tested and approved.

### Phase 5 — WhatsApp and AI

- Approved WhatsApp Business integration and consent handling.
- Approved content ingestion and RAG.
- Multilingual evaluation, staff handover, and failure handling.

### Phase 6 — Analytics and reports

- Documented event schema and consent configuration.
- Funnel and operational reports.
- Exports/scheduled reports if approved.

### Phase 7 — Launch readiness

- Security and accessibility review.
- Load/performance tests.
- Backup/restore drill, monitoring, SEO validation, UAT, and deployment checklist.

## 12. Definition of done

A feature is done only when:

- Its requirements and assumptions are documented.
- Loading, empty, success, error, and retry states are handled.
- Validation and authorization are enforced server-side.
- Relevant tests pass.
- English/Hebrew behavior is checked where relevant, including RTL.
- Accessibility basics are checked.
- No secrets or real customer data are committed.
- Database changes have migrations.
- Documentation/environment examples are updated.
- The agent reports what it implemented, what it tested, and what remains incomplete.

## 13. Open decision register

Keep this list current:

1. Default language and translation workflow.
2. Multi-currency strategy and payment settlement currency.
3. Payment gateway, methods, deposits, due dates, refunds, cancellations.
4. Instant-bookable trips versus staff-confirmed trips.
5. Availability and supplier inventory model.
6. Group discounts, local eligibility, discount stacking, and price overrides.
7. Seasonal rule semantics and extra-day pricing.
8. Tax/invoice/legal requirements.
9. Guest checkout vs customer accounts.
10. AI provider, RAG sources, retention, and permitted actions.
11. WhatsApp provider, triggers, consent, and opt-out policy.
12. Analytics provider, consent behavior, attribution, and reporting goals.
13. Staff roles and approval workflows.
14. SQLite hosting durability, backup/restore, and concurrency strategy.
15. MVP scope, budget, launch date, and success metrics.

## 14. First instruction to the coding agent

Do not implement the entire platform immediately.

First:

1. Confirm the repository is new or inspect its existing contents.
2. Create a Next.js App Router + TypeScript project if needed.
3. Recommend and configure SQLite + Prisma.
4. Propose localization/RTL, UI component, testing, and environment-validation setup.
5. Provide the folder structure and explain responsibilities.
6. List open decisions that block the MVP.
7. Implement Phase 0 only, unless the user explicitly approves proceeding further.

After Phase 0, report setup commands, files created, migrations, tests, known limitations, and the next phase.

---

## Appendix A — Copy/paste coding-agent prompt

You are the senior software architect and implementation agent for Shalom Treks. Read `SHALOM_TREKS_BRD.md` in full. The intended new stack is Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, SQLite, and Prisma ORM.

First inspect the repository and identify whether it is empty. If it is empty, scaffold the app using maintained compatible versions and document the choices. Do not add every possible feature at once.

Your first deliverable:

1. Proposed architecture and folder structure.
2. Exact setup commands.
3. Database setup and migration strategy.
4. English/Hebrew localization and RTL plan.
5. Confirmed/proposed/open decision matrix.
6. MVP plan and risks, especially SQLite persistence/concurrency and multi-currency payments.

Then implement Phase 0 only:

- Next.js App Router + strict TypeScript.
- Tailwind CSS and accessible UI primitives.
- SQLite + Prisma with initial migration and synthetic seed data only.
- Environment variable validation and `.env.example`.
- Localization foundation for English and Hebrew with RTL handling.
- Lint/type-check/test scripts and README setup instructions.

Keep domain logic separate from UI and database-specific code. Never expose database access or secrets to client components. Do not fake payment, availability, exchange rates, WhatsApp, AI, or analytics integrations. Add tests for setup-critical behavior and keep the project runnable.

After implementation, report changed files, commands run, test results, unresolved decisions, and the next recommended phase. Do not implement phases 1–7 until the foundation is reviewed or the user explicitly asks you to continue.
