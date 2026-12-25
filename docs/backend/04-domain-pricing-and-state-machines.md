# 04 — Domain Logic, Pricing Engine & State Machines

**Document Status:** `CONFIRMED` core concepts / `PROPOSED` default precedence (flagged where `OPEN DECISION` applies)  
**Crate Location:** `crates/shalom-domain` (pure Rust, zero I/O)

---

## 1. Authoritative Money Representation (`CURR-001`)

- Every authoritative monetary value uses `Money { amount_cents: i64, currency: CurrencyCode }`.
- Binary floating point (`f32`/`f64`) is **banned** inside `shalom-domain`.
- Percentage calculations (group discounts, seasonal surcharges, deposits, future taxes) use `rust_decimal::Decimal` with explicit `RoundingStrategy::MidpointAwayFromZero` and convert back to integer minor units (`i64`) at each documented line-item boundary.
- **Currency & FX (`OPEN DECISION`):**
  - Launch safe default: `AUTHORITATIVE_CURRENCY = USD`.
  - When a real FX provider is configured later, `fx_rate_snapshots` locks the conversion rate onto the quote at issuance. Historical quotes are **never** recalculated when FX rates move.

---

## 2. Authoritative Pricing Engine Pipeline (`PRICE-001`)

Input struct (`PricingInput`):
- `trip_id`, `trip_title`, `base_price_cents` (departure override takes precedence over trip base price), `duration_days`, `travelers_count`, `extra_days`
- `selected_addons: Vec<AddonInput>`
- `departure_start_date: Option<NaiveDate>`
- `is_local_traveler: bool`
- `promo_code: Option<String>`
- `configured_rules: Vec<PricingRule>`
- `currency: CurrencyCode`

### Exact Step-by-Step Calculation Algorithm

1. **Input Guards:**
   - Reject if `travelers_count < 1`, `duration_days < 1`, `base_price_cents < 0`.
   - Compute `effective_duration = duration_days + extra_days`; reject if `< 1`.
2. **Add-on Deduplication & Compatibility Validation:**
   - Deduplicate `selected_addons` by `slug` (prevent double charging on duplicate payloads).
   - Check every add-on's `incompatible_with_slug`; if both slugs are present, return `DomainError::AddonIncompatible` (`400`).
3. **Base Trip + Extra Days Subtotal:**
   - `base_line = base_price_cents * travelers_count`
   - If `extra_days != 0`: `daily_rate = round_half_up(base_price_cents / duration_days)`; `extra_days_line = daily_rate * extra_days * travelers_count`
   - `base_and_duration = max(0, base_line + extra_days_line)`
4. **Filter Active Applicable Rules:**
   - Keep rules where `is_active == true` AND (`trip_id IS NULL` OR `trip_id == input.trip_id`).
   - Track `rule_version = max(rule.version)` (default `1`).
5. **Seasonal Surcharges (`SEASONAL_SURCHARGE`):**
   - Apply rules where `departure_start_date` falls inclusively inside `[start_date, end_date]` *(interpretation on start date vs. per-day remains `OPEN DECISION`)*.
   - `base_with_season = base_and_duration + seasonal_surcharge_total`
6. **Discount Evaluation & Non-Stacking Precedence (`OPEN DECISION` safe default):**
   - Evaluate candidate discounts against `base_with_season`:
     - `GROUP_DISCOUNT`: matches `min_travelers <= travelers_count <= max_travelers` (pick best matching tier). If zero `GROUP_DISCOUNT` rules are configured **and** caller passed no override list, default tiers apply (`2–3: 5%`, `4–7: 10%`, `8+: 15%`).
     - `LOCAL_DISCOUNT`: applies only when `is_local_traveler == true`. *(Eligibility verification remains manual/ID-checked `OPEN DECISION`.)*
     - `PROMO_CODE`: case-insensitive match against `rule.code`.
   - **Precedence rule:**
     - Any rule with `stackable == true` stacks cleanly.
     - Among all `stackable == false` candidates, **select strictly the single highest monetary discount** (never stack non-stackable promos with group/local discounts).
   - Cap `total_discount = min(base_with_season, sum_of_selected_discounts)`.
7. **Add-ons Subtotal:**
   - `PER_PERSON`: `price_cents * travelers_count`
   - `PER_GROUP`: `price_cents`
   - `PER_DAY`: `price_cents * effective_duration * travelers_count`
   - *(Note: Verify per-person vs. per-group day-based porters/guides against client pricing sheet before launch — `OPEN DECISION`.)*
8. **Totals & Snapshot Output:**
   - `gross_subtotal = base_with_season + addons_subtotal`
   - `net_total = max(0, gross_subtotal - total_discount + tax_amount)`
   - `per_person_total = round_half_up(net_total / travelers_count)`
   - Return full `PricingResult` with `line_items[]`, `applied_rules[]`, `rule_version`, and deterministic JSON snapshot persisted into `quotes.pricing_snapshot`.

---

## 3. Domain State Machines (Strict Legal Transitions)

Never collapse enquiry, quote, booking, payment, and departure into one ambiguous `status` field.

### 3.1 `EnquiryStatus`
```mermaid
stateDiagram-v2
    [*] --> PENDING
    PENDING --> REVIEWING
    PENDING --> QUOTED
    PENDING --> CLOSED
    REVIEWING --> QUOTED
    REVIEWING --> CLOSED
    QUOTED --> CLOSED
```

### 3.2 `QuoteStatus` (Immutable & Versioned)
```mermaid
stateDiagram-v2
    [*] --> ISSUED
    ISSUED --> ACCEPTED : Customer accepts (before valid_until)
    ISSUED --> CHANGES_REQUESTED : Customer requests edits
    ISSUED --> REJECTED : Customer declines
    ISSUED --> EXPIRED : Worker past valid_until
    ISSUED --> SUPERSEDED : Staff issues v+1 revision
    CHANGES_REQUESTED --> SUPERSEDED : Staff issues v+1 revision
```
- **Invariant:** Staff revisions **never** mutate an existing quote's monetary totals or line items. They mark the prior quote `SUPERSEDED` and insert a brand-new row (`version = prev.version + 1`, `parent_quote_id = prev.id`).
- **Invariant:** `REJECTED`, `SUPERSEDED`, and `EXPIRED` quotes can **never** be booked.

### 3.3 `BookingStatus`
```mermaid
stateDiagram-v2
    [*] --> PENDING_PAYMENT
    PENDING_PAYMENT --> CONFIRMED : Verified webhook paid >= deposit_amount_cents
    PENDING_PAYMENT --> CANCELLED : Hold expired / Customer or staff cancel
    CONFIRMED --> COMPLETED : Trip finished (post-end_date)
    CONFIRMED --> CANCELLED : Staff/policy cancellation (releases seats)
```

### 3.4 `PaymentStatus`
```mermaid
stateDiagram-v2
    [*] --> PENDING
    PENDING --> COMPLETED : Verified provider webhook
    PENDING --> FAILED : Verified failure webhook
    COMPLETED --> REFUNDED : Full refund processed
```
- Partial refunds are recorded as individual rows in `refunds` while `bookings.refunded_amount_cents` accumulates (`CHECK (refunded_amount_cents <= paid_amount_cents)`).

### 3.5 `DepartureStatus`
- Derived automatically whenever `booked_seats` changes (unless manually set to `CANCELLED`):
  - `remaining = max_capacity - booked_seats`
  - `remaining == 0` -> `FULL`
  - `1 <= remaining <= 3` -> `LIMITED`
  - `remaining > 3` -> `OPEN`
