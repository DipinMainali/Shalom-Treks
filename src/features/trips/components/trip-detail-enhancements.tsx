import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { createMoney, formatMoney } from "@/lib/money/currency";
import {
  guidePortraitUrl,
  photoUrl,
  type GuidePortraitKey,
} from "@/features/home/home-images";
import type { TripsCopy } from "@/features/trips/trips-copy";
import { Badge } from "@/components/ui/badge";
import {
  AlertCircle,
  ArrowRight,
  Check,
  GitCompareArrows,
  HelpCircle,
  ShieldCheck,
  Sliders,
  Utensils,
} from "lucide-react";

interface TripEnhancementsProps {
  locale: Locale;
  tripSlug: string;
  destinationSlug: string;
  durationDays: number;
  maxAltitudeMeters: number | null;
  basePriceCents: number;
  depositPercent: number;
  copy: TripsCopy["detail"];
}

const GUIDE_BY_CORRIDOR: Record<
  string,
  {
    slug: string;
    nameEn: string;
    nameHe: string;
    portrait: GuidePortraitKey;
    years: string;
    languagesEn: string;
    languagesHe: string;
    quoteEn: string;
    quoteHe: string;
  }
> = {
  everest: {
    slug: "pemba-s",
    nameEn: "Pemba S.",
    nameHe: "פמבה ס.",
    portrait: "pemba",
    years: "14",
    languagesEn: "EN · NE · HE basics",
    languagesHe: "אנגלית · נפאלית · עברית בסיסית",
    quoteEn:
      "Namche isn't just a stopover — it is where your breathing settles and the valley opens up.",
    quoteHe:
      "נמצ׳ה היא לא רק תחנת ביניים — שם הנשימה מתייצבת ומתחילים להרגיש את ההר.",
  },
  annapurna: {
    slug: "sita-g",
    nameEn: "Sita G.",
    nameHe: "סיטה ג.",
    portrait: "sita",
    years: "9",
    languagesEn: "EN · NE · HE basics",
    languagesHe: "אנגלית · נפאלית · עברית בסיסית",
    quoteEn:
      "Steady steps and honest afternoon hydration turn big mountain passes into calm days.",
    quoteHe:
      "צעדים יציבים ושתייה מספקת הופכים מעברי הרים גבוהים לימי הליכה רגועים.",
  },
  langtang: {
    slug: "ram-t",
    nameEn: "Ram T.",
    nameHe: "ראם ט.",
    portrait: "ram",
    years: "8",
    languagesEn: "EN · NE · Tamang",
    languagesHe: "אנגלית · נפאלית · טמאנג",
    quoteEn:
      "Langtang rewards unhurried mornings, warm yak cheese, and quiet ridge views above Kyanjin.",
    quoteHe:
      "לנגטנג מתגמל בבקרים רגועים, אירוח מקומי חם ותצפיות שקטות מעל קיאנג׳ין.",
  },
};

const SHABBAT_STOP_BY_CORRIDOR: Record<
  string,
  {
    stopEn: string;
    stopHe: string;
    alt: string;
    noteEn: string;
    noteHe: string;
  }
> = {
  everest: {
    stopEn: "Namche Bazaar · Khumbu Hub",
    stopHe: "נמצ׳ה בזאר · מרכז ח׳ומבו",
    alt: "3,440 m",
    noteEn:
      "Aligns naturally with your first mandatory acclimatization rest day — peaceful village walks without carrying packs.",
    noteHe:
      "משתלב באופן טבעי עם יום ההתאקלמות הראשון — שיטוט רגלי רגוע בכפר ללא סחיבת תרמילים.",
  },
  annapurna: {
    stopEn: "Manang or Chomrong Valley",
    stopHe: "מנאנג או עמק צ׳ומרונג",
    alt: "3,540 m",
    noteEn:
      "Friday early arrival into Manang (Circuit) or Chomrong (ABC) lets you settle into teahouse dining before sundown.",
    noteHe:
      "הגעה מוקדמת בשישי למנאנג (סובב) או לצ׳ומרונג (ABC) מאפשרת להתמקם בנחת לפני כניסת שבת.",
  },
  langtang: {
    stopEn: "Kyanjin Gompa Alpine Hub",
    stopHe: "קיאנג׳ין גומפה",
    alt: "3,870 m",
    noteEn:
      "A quiet two-night alpine base surrounded by snow peaks — ideal for a calm Shabbat rest day before descending.",
    noteHe:
      "בסיס אלפיני שקט לשני לילות מול פסגות שלג — אידיאלי למנוחת שבת רגועה לפני הירידה.",
  },
};

export function TripJumpBar({
  copy,
}: {
  copy: TripsCopy["detail"]["jumpBar"];
}) {
  const links = [
    { href: "#overview", label: copy.overview },
    { href: "#self-check", label: copy.selfCheck },
    { href: "#altitude", label: copy.altitude },
    { href: "#itinerary", label: copy.itinerary },
    { href: "#receipt", label: copy.receipt },
    { href: "#guide", label: copy.guide },
    { href: "#fears", label: copy.fears },
    { href: "#teahouses", label: copy.teahouses },
    { href: "#israeli", label: copy.israeli },
    { href: "#reviews", label: copy.reviews },
  ];

  return (
    <div className="sticky top-[5.3rem] z-30 border-b border-[var(--line)] bg-white/95 backdrop-blur-md">
      <div className="sd-container flex items-center gap-5 overflow-x-auto py-3">
        {links.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 text-xs font-bold text-[var(--ink-500)] transition hover:text-[var(--navy-900)]"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}

export function TripDetailEnhancements({
  locale,
  tripSlug,
  destinationSlug,
  durationDays,
  maxAltitudeMeters,
  basePriceCents,
  copy,
}: TripEnhancementsProps) {
  const isHe = locale === "he";
  const isHighAltitude = (maxAltitudeMeters ?? 0) >= 4500;

  const goodPoints = isHighAltitude
    ? copy.selfCheck.highPoints
    : copy.selfCheck.lowPoints;
  const altPoints = isHighAltitude
    ? copy.selfCheck.altHighPoints
    : copy.selfCheck.altLowPoints;

  // Deterministic proportional USD breakdown summing strictly to basePriceCents
  const guideCents = Math.round(basePriceCents * 0.24);
  const porterCents = Math.round(basePriceCents * 0.14);
  const permitsCents = Math.round(basePriceCents * 0.08);
  const safetyCents = Math.round(basePriceCents * 0.06);
  const lodgingMealsCents =
    basePriceCents - guideCents - porterCents - permitsCents - safetyCents;

  const receiptLines = [
    { label: copy.receipt.guideLine, cents: guideCents, pct: 24, color: "#0b1628" },
    { label: copy.receipt.lodgingMealsLine, cents: lodgingMealsCents, pct: 48, color: "#4fc3e0" },
    { label: copy.receipt.porterLine, cents: porterCents, pct: 14, color: "#24476b" },
    { label: copy.receipt.permitsLine, cents: permitsCents, pct: 8, color: "#e8603c" },
    { label: copy.receipt.safetyLine, cents: safetyCents, pct: 6, color: "#c2416b" },
  ];

  const guide = GUIDE_BY_CORRIDOR[destinationSlug] ?? GUIDE_BY_CORRIDOR.annapurna;
  const shabbatStop =
    SHABBAT_STOP_BY_CORRIDOR[destinationSlug] ??
    SHABBAT_STOP_BY_CORRIDOR.annapurna;

  const teahousePhotos = [
    photoUrl("nepalPrayerFlags", 800),
    photoUrl("khumjungTrail", 800),
    photoUrl("alpineLake", 800),
  ];

  return (
    <div className="space-y-12">
      {/* 1. Honest Self-Check (D5) */}
      <section id="self-check" className="scroll-mt-36">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="sd-eyebrow">{copy.selfCheck.eyebrow}</span>
            <h2 className="sd-h2 mt-2 text-[var(--navy-900)]">
              {copy.selfCheck.title}
            </h2>
          </div>
          <Link
            href={`/${locale}/readiness`}
            className="sd-btn sd-btn--outline sd-btn--sm"
          >
            {copy.selfCheck.readinessCta}
          </Link>
        </div>

        <p className="sd-lead mb-6">{copy.selfCheck.lead}</p>

        <div className="sd-grid sd-g-2">
          <div className="rounded-3xl border border-[var(--glacier-200)] bg-[var(--glacier-100)] p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="sd-h4 text-[var(--navy-900)]">
                {copy.selfCheck.goodFitTitle}
              </h3>
              <Badge variant="ok">{copy.selfCheck.goodFitBadge}</Badge>
            </div>
            <ul className="space-y-3 text-sm text-[var(--ink-900)]">
              {goodPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-[var(--blue-600)]"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[var(--warn-bd)] bg-[var(--ember-100)] p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="sd-h4 text-[var(--navy-900)]">
                {copy.selfCheck.altFitTitle}
              </h3>
              <Badge variant="warn">
                {isHighAltitude
                  ? copy.selfCheck.altFitBadgeHigh
                  : copy.selfCheck.altFitBadgeLow}
              </Badge>
            </div>
            <ul className="space-y-3 text-sm text-[var(--ink-900)]">
              {altPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <ArrowRight
                    className="mt-0.5 size-4 shrink-0 text-[var(--ember-600)] rtl:rotate-180"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <Link
              href={`/${locale}/compare?slugs=${tripSlug}`}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ember-600)] hover:underline"
            >
              <GitCompareArrows className="size-3.5" aria-hidden="true" />
              <span>{copy.selfCheck.compareLink}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Honest Price Receipt & Allocation (D5) */}
      <section id="receipt" className="scroll-mt-36">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="sd-eyebrow">{copy.receipt.eyebrow}</span>
            <h2 className="sd-h2 mt-2 text-[var(--navy-900)]">
              {copy.receipt.title}
            </h2>
            <p className="sd-small sd-muted mt-1">{copy.receipt.subtitle}</p>
          </div>
          <span className="sd-sample-tag">{copy.receipt.sampleNotice}</span>
        </div>

        <div className="sd-receipt">
          <div className="sd-receipt__head">
            <b className="text-sm font-bold text-white">
              <bdi dir="ltr">{durationDays}</bdi> {isHe ? "ימים" : "days"} ·{" "}
              <bdi dir="ltr">
                {formatMoney(createMoney(basePriceCents, "USD"), locale)}
              </bdi>
            </b>
            <Link
              href={`/${locale}/honest-pricing`}
              className="text-xs font-bold text-[var(--glacier-400)] hover:underline"
            >
              {copy.receipt.honestPricingLink} →
            </Link>
          </div>

          <div className="sd-receipt__body">
            {/* Visual Allocation Bar */}
            <div className="mb-4 flex h-3.5 overflow-hidden rounded-full bg-[var(--ice-100)]">
              {receiptLines.map((item) => (
                <span
                  key={item.label}
                  style={{
                    width: `${item.pct}%`,
                    backgroundColor: item.color,
                  }}
                  title={`${item.label} (${item.pct}%)`}
                />
              ))}
            </div>

            <div className="sd-receipt__group">{copy.receipt.includedGroup}</div>
            {receiptLines.map((item) => (
              <div
                key={item.label}
                className="sd-receipt__line sd-receipt__line--inc"
              >
                <span className="flex items-center gap-2">
                  <span
                    className="size-2.5 shrink-0 rounded-xs"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </span>
                <span className="sd-mono" dir="ltr">
                  {formatMoney(createMoney(item.cents, "USD"), locale)}
                </span>
              </div>
            ))}

            <div className="sd-receipt__group">{copy.receipt.optionalGroup}</div>
            <div className="sd-receipt__line sd-receipt__line--opt">
              <span>{copy.receipt.privateRoomLine}</span>
              <span className="sd-mono">{isHe ? "זמין בבונה" : "In builder"}</span>
            </div>
            <div className="sd-receipt__line sd-receipt__line--opt">
              <span>{copy.receipt.tipsLine}</span>
              <span className="sd-mono">{isHe ? "ישירות לצוות" : "Paid direct"}</span>
            </div>
          </div>

          <div className="sd-receipt__total">
            <div>
              <b className="block text-sm text-[var(--navy-900)]">
                {copy.receipt.totalLabel}
              </b>
              <span className="sd-xs sd-muted">{copy.receipt.totalSub}</span>
            </div>
            <span className="sd-mono" dir="ltr">
              {formatMoney(createMoney(basePriceCents, "USD"), locale)}
            </span>
          </div>
          <div className="sd-receipt__edge" aria-hidden="true" />
        </div>
      </section>

      {/* 3. Your Guide on This Trip (Illustrative, D5) */}
      <section id="guide" className="scroll-mt-36">
        <div className="sd-card sd-card--pad-lg">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="relative h-44 w-40 shrink-0 overflow-hidden rounded-2xl bg-[var(--navy-900)]">
              <Image
                src={guidePortraitUrl(guide.portrait, 360)}
                alt={isHe ? guide.nameHe : guide.nameEn}
                fill
                sizes="160px"
                className="object-cover object-top"
              />
            </div>

            <div className="min-w-0 flex-1 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="sd-eyebrow">{copy.guideCard.eyebrow}</span>
                <span className="sd-sample-tag">
                  {copy.guideCard.sampleBadge}
                </span>
              </div>
              <h2 className="sd-h3 text-[var(--navy-900)]">
                {isHe ? guide.nameHe : guide.nameEn} — {copy.guideCard.title}
              </h2>
              <p className="text-sm italic text-[var(--ink-700)]">
                “{isHe ? guide.quoteHe : guide.quoteEn}”
              </p>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <div className="rounded-xl border border-[var(--line)] bg-[var(--snow)] p-2.5">
                  <span className="block text-[11px] text-[var(--ink-500)]">
                    {copy.guideCard.yearsLabel}
                  </span>
                  <b className="sd-mono text-sm text-[var(--navy-900)]" dir="ltr">
                    {guide.years}
                  </b>
                </div>
                <div className="rounded-xl border border-[var(--line)] bg-[var(--snow)] p-2.5">
                  <span className="block text-[11px] text-[var(--ink-500)]">
                    {copy.guideCard.languagesLabel}
                  </span>
                  <b className="text-xs text-[var(--navy-900)]">
                    {isHe ? guide.languagesHe : guide.languagesEn}
                  </b>
                </div>
                <div className="rounded-xl border border-[var(--line)] bg-[var(--snow)] p-2.5">
                  <span className="block text-[11px] text-[var(--ink-500)]">
                    {copy.guideCard.firstAidLabel}
                  </span>
                  <b className="text-xs text-[var(--navy-900)]">
                    {isHe ? "חילוץ וגובה" : "WFR / Altitude"}
                  </b>
                </div>
                <div className="rounded-xl border border-[var(--line)] bg-[var(--snow)] p-2.5">
                  <span className="block text-[11px] text-[var(--ink-500)]">
                    {copy.guideCard.licenceLabel}
                  </span>
                  <span className="sd-placeholder text-[11px]">
                    [to supply]
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="sd-xs sd-muted">
                  {copy.guideCard.placeholderNote}
                </span>
                <Link
                  href={`/${locale}/guides/${guide.slug}`}
                  className="sd-btn sd-btn--outline sd-btn--sm"
                >
                  <span>{copy.guideCard.cta}</span>
                  <ArrowRight className="size-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. The Honest Fears FAQ (D5) */}
      <section id="fears" className="scroll-mt-36">
        <div className="mb-5">
          <span className="sd-eyebrow">{copy.fearsFaq.eyebrow}</span>
          <h2 className="sd-h2 mt-2 text-[var(--navy-900)]">
            {copy.fearsFaq.title}
          </h2>
        </div>

        <div className="sd-grid sd-g-3">
          {copy.fearsFaq.items.map((item, idx) => (
            <article
              key={item.q}
              className="sd-card sd-card--pad flex flex-col gap-3"
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-lg ${
                    idx % 2 === 0
                      ? "bg-[var(--ember-100)] text-[var(--ember-600)]"
                      : "bg-[var(--glacier-100)] text-[var(--blue-600)]"
                  }`}
                  aria-hidden="true"
                >
                  <HelpCircle className="size-4" />
                </span>
                <h3 className="text-sm font-bold leading-snug text-[var(--navy-900)]">
                  {item.q}
                </h3>
              </div>
              <p className="sd-small sd-muted">{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Teahouse Comfort Levels (D5) */}
      <section id="teahouses" className="scroll-mt-36">
        <div className="mb-5">
          <span className="sd-eyebrow">{copy.teahouses.eyebrow}</span>
          <h2 className="sd-h2 mt-2 text-[var(--navy-900)]">
            {copy.teahouses.title}
          </h2>
          <p className="sd-small sd-muted mt-1">{copy.teahouses.subtitle}</p>
        </div>

        <div className="sd-grid sd-g-3">
          {copy.teahouses.tiers.map((tier, idx) => (
            <article
              key={tier.title}
              className={`sd-card overflow-hidden ${
                idx === 0 ? "border-[var(--navy-900)]" : ""
              }`}
            >
              <div className="relative h-40 bg-[var(--navy-900)]">
                <Image
                  src={teahousePhotos[idx] ?? teahousePhotos[0]}
                  alt={tier.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <span className="sd-badge sd-badge--dark absolute start-3 top-3">
                  {tier.badge}
                </span>
              </div>
              <div className="space-y-3 p-5">
                <h3 className="sd-h4 text-[var(--navy-900)]">{tier.title}</h3>
                <p className="sd-xs sd-muted">{tier.summary}</p>
                <div className="space-y-2 border-t border-[var(--line)] pt-3">
                  {tier.specs.map((sp) => (
                    <div
                      key={sp.k}
                      className="flex justify-between gap-2 text-xs"
                    >
                      <span className="text-[var(--ink-500)]">
                        <bdi dir="auto">{sp.k}</bdi>
                      </span>
                      <b className="text-end text-[var(--navy-900)]">
                        <bdi dir="auto">{sp.v}</bdi>
                      </b>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. R-C1 Israeli & Kosher Trail Logistics */}
      <section id="israeli" className="scroll-mt-36">
        <div className="sd-card sd-card--pad-lg space-y-6 border-[var(--glacier-200)]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="sd-eyebrow">{copy.israeliTrail.eyebrow}</span>
              <h2 className="sd-h2 mt-2 text-[var(--navy-900)]">
                {copy.israeliTrail.title}
              </h2>
              <p className="sd-small sd-muted mt-1">
                {copy.israeliTrail.subtitle}
              </p>
            </div>
            <Link
              href={`/${locale}/guides#kosher`}
              className="sd-btn sd-btn--navy sd-btn--sm"
            >
              <span>{copy.israeliTrail.chabadLink}</span>
              <ArrowRight className="size-3.5 rtl:rotate-180" />
            </Link>
          </div>

          <div className="sd-grid sd-g-2">
            {/* Shabbat stop */}
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <b className="text-xs font-bold uppercase tracking-wider text-[var(--blue-600)]">
                  {copy.israeliTrail.shabbatTitle}
                </b>
                <span className="sd-mono sd-badge sd-badge--ok" dir="ltr">
                  {shabbatStop.alt}
                </span>
              </div>
              <h3 className="sd-h4 text-[var(--navy-900)]">
                {isHe ? shabbatStop.stopHe : shabbatStop.stopEn}
              </h3>
              <p className="sd-small sd-muted mt-2">
                {isHe ? shabbatStop.noteHe : shabbatStop.noteEn}
              </p>
            </div>

            {/* Chabad proximity */}
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <b className="text-xs font-bold uppercase tracking-wider text-[var(--blue-600)]">
                  {copy.israeliTrail.chabadTitle}
                </b>
                <span className="sd-placeholder">[to verify]</span>
              </div>
              <p className="sd-small text-[var(--ink-700)]">
                {copy.israeliTrail.chabadDisclaimer}
              </p>
            </div>
          </div>

          {/* 3-Tier Kosher Reality */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Utensils
                className="size-4 text-[var(--ember-600)]"
                aria-hidden="true"
              />
              <h3 className="sd-h4 text-[var(--navy-900)]">
                {copy.israeliTrail.kosherTitle}
              </h3>
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--warn-bd)] bg-[var(--ember-100)] p-4 text-xs leading-relaxed text-[var(--ink-900)]">
              <AlertCircle
                className="mt-0.5 size-4 shrink-0 text-[var(--ember-600)]"
                aria-hidden="true"
              />
              <span>{copy.israeliTrail.kosherDisclaimer}</span>
            </div>

            <div className="sd-grid sd-g-3">
              {copy.israeliTrail.kosherTiers.map((tier) => (
                <div
                  key={tier.tier}
                  className="rounded-2xl border border-[var(--line)] bg-white p-4"
                >
                  <b className="block text-sm text-[var(--navy-900)]">
                    {tier.tier}
                  </b>
                  <p className="sd-xs sd-muted mt-1.5">{tier.detail}</p>
                </div>
              ))}
            </div>
            <p className="sd-xs sd-muted">{copy.israeliTrail.builderNote}</p>
          </div>
        </div>
      </section>

      {/* 7. Sample Reviews Preview (D5) */}
      <section id="reviews" className="scroll-mt-36">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="sd-eyebrow">{copy.reviewsPreview.eyebrow}</span>
            <h2 className="sd-h2 mt-2 text-[var(--navy-900)]">
              {copy.reviewsPreview.title}
            </h2>
          </div>
          <Link
            href={`/${locale}/reviews`}
            className="sd-btn sd-btn--outline sd-btn--sm"
          >
            <span>{copy.reviewsPreview.cta}</span>
            <ArrowRight className="size-3.5 rtl:rotate-180" />
          </Link>
        </div>

        <div className="sd-grid sd-g-3">
          {copy.reviewsPreview.items.map((rev) => (
            <article
              key={rev.name}
              className="sd-card sd-card--pad flex flex-col justify-between gap-4"
            >
              <span className="sd-sample-tag self-start">
                {copy.reviewsPreview.sampleBadge}
              </span>
              <p className="text-sm leading-relaxed text-[var(--ink-900)]">
                {rev.quote}
              </p>
              <div className="flex items-center gap-3">
                <span className="sd-avatar sd-avatar-initials">
                  {rev.initials}
                </span>
                <div>
                  <b className="block text-xs text-[var(--navy-900)]">
                    {rev.name}
                  </b>
                  <span className="sd-xs sd-muted">{rev.meta}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function TripMobileStickyBar({
  locale,
  tripSlug,
  basePriceCents,
  copy,
}: {
  locale: Locale;
  tripSlug: string;
  basePriceCents: number;
  copy: TripsCopy["detail"]["mobileSticky"];
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-white/95 px-4 py-3 shadow-2xl backdrop-blur-md lg:hidden">
      <div className="flex items-center justify-between gap-3">
        <div>
          <span className="block text-[11px] font-semibold text-[var(--ink-500)]">
            {copy.fromLabel}
          </span>
          <span
            className="sd-mono text-lg font-bold text-[var(--navy-900)]"
            dir="ltr"
          >
            {formatMoney(createMoney(basePriceCents, "USD"), locale)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1 text-xs text-[var(--blue-600)] sm:inline-flex">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            <span>USD</span>
          </span>
          <Link
            href={`/${locale}/trip-builder?trip=${tripSlug}`}
            className="sd-btn sd-btn--ember sd-btn--sm"
          >
            <Sliders className="size-3.5" aria-hidden="true" />
            <span>{copy.customizeCta}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
