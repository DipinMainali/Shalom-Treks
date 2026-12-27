"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Activity, ArrowRight, Check, Play } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { photoUrl } from "@/features/home/home-images";
import type { ToolsCopy } from "@/features/tools/tools-copy";
import {
  splitBdiSegments,
  STORY_GALLERY_ITEMS,
} from "@/features/tools/data/curated-treks";

function BdiText({ text }: { text: string }) {
  return (
    <>
      {splitBdiSegments(text).map((seg, idx) =>
        seg.isLtr ? (
          <bdi key={idx} dir="ltr">
            {seg.text}
          </bdi>
        ) : (
          <span key={idx}>{seg.text}</span>
        ),
      )}
    </>
  );
}

type StoryCategoryFilter =
  | "all"
  | "everest"
  | "annapurna"
  | "langtang"
  | "first-timers"
  | "shabbat"
  | "photo";

export function StoriesJournalClient({
  locale,
  copy,
  common,
}: {
  locale: Locale;
  copy: ToolsCopy["stories"];
  common: ToolsCopy["common"];
}) {
  const isHe = locale === "he";
  const [filter, setFilter] = useState<StoryCategoryFilter>("all");

  const filteredItems = useMemo(() => {
    if (filter === "all") return STORY_GALLERY_ITEMS;
    return STORY_GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const filterKeys: StoryCategoryFilter[] = [
    "all",
    "everest",
    "annapurna",
    "langtang",
    "first-timers",
    "shabbat",
    "photo",
  ];

  const dispatches = [
    {
      badgeEn: "Porter stories",
      badgeHe: "סיפורי סבלים",
      tone: "sd-badge--ok",
      readTimeEn: "5 MIN READ",
      readTimeHe: "5 דק׳ קריאה",
      titleEn: "What a capped 20 kg pack feels like over 14 days",
      titleHe: "איך מרגיש תיק מוגבל ל-20 ק״ג לאורך 14 יום",
      bodyEn:
        "Two Khumbu porters walk us through hanging-scale checks at Lukla and why strict weight caps protect knees over ten seasons.",
      bodyHe:
        "שני סבלים מחומבו מספרים על שקילות התיקים בלוקלה ומדוע מגבלת המשקל שומרת על הבריאות לאורך שנים.",
      href: `/${locale}/impact`,
      ctaEn: "Impact & Porters",
      ctaHe: "השפעה וסבלים",
    },
    {
      badgeEn: "First-timers · 50+",
      badgeHe: "טרק ראשון · 50+",
      tone: "sd-badge--pend",
      readTimeEn: "4 MIN READ",
      readTimeHe: "4 דק׳ קריאה",
      titleEn: "I was 54 and dreaded staircases — here's week 3 of training",
      titleHe: "בגיל 54 פחדתי ממדרגות — כך נראה שבוע 3 של ההכנה",
      bodyEn:
        "How David & Ruth used our free 8-week stair-and-walk plan to arrive in Pokhara calm and sleep cleanly at 4,130 m.",
      bodyHe:
        "איך דוד ורות השתמשו בתוכנית 8 השבועות החינמית שלנו כדי להגיע לפוקהרה מוכנים ולישון היטב ב-4,130 מ׳.",
      href: `/${locale}/readiness`,
      ctaEn: "8-Week Plan",
      ctaHe: "תוכנית המוכנות",
    },
    {
      badgeEn: "Local guide",
      badgeHe: "מדריך שטח",
      tone: "sd-badge--warn",
      readTimeEn: "6 MIN READ",
      readTimeHe: "6 דק׳ קריאה",
      titleEn: "48 hours in Kathmandu before you lace up",
      titleHe: "48 שעות בקטמנדו לפני שעולים לשביל",
      bodyEn:
        "Where to rent a clean down jacket in Thamel, how e-TIMS and Khumbu permits differ, and pre-trek briefing tips.",
      bodyHe:
        "איפה לשכור מעיל פוך נקי בתאמל, מה ההבדל בין אישורי e-TIMS לחומבו, וטיפים לתדריך שלפני הטרק.",
      href: `/${locale}/guides`,
      ctaEn: "Trekking Guides",
      ctaHe: "מדריכי הכנה",
    },
  ];

  const videoBoards = [
    {
      tagEn: "Everest",
      tagHe: "אוורסט",
      duration: "03:42",
      titleEn: "What 5,364 m actually feels like",
      titleHe: "איך מרגיש גובה 5,364 מ׳ באמת",
      descEn: "Unfiltered wind, tent zippers at 5 am, and our evening SpO₂ routine.",
      descHe: "רוח הרים אמיתית, בוקר מוקדם ומדידת הסטורציה בערב.",
      photo: photoUrl("expeditionCampTent", 800),
    },
    {
      tagEn: "Porter voices",
      tagHe: "קולות הסבלים",
      duration: "05:18",
      titleEn: "Two porters, one valley",
      titleHe: "שני סבלים, עמק אחד",
      descEn: "Tea before dawn, weighing duffels at the gate, and warm lodge meals.",
      descHe: "תה לפני הזריחה, שקילת דאפלים בשער השמורה וארוחות חמות.",
      photo: photoUrl("snowyMountains", 800),
    },
    {
      tagEn: "First-timers",
      tagHe: "טרק ראשון",
      duration: "02:55",
      titleEn: "What stayed in the duffel (Annapurna)",
      titleHe: "מה נשאר בדאפל ומה היה חיוני (אנפורנה)",
      descEn: "Three things trekkers overpacked and two essentials used daily.",
      descHe: "שלושה פריטים מיותרים ושני פריטים שכולם השתמשו בהם כל יום.",
      photo: photoUrl("blueSkyPeak", 800),
    },
  ];

  return (
    <div className="w-full">
      {/* ================= FILTER BAR ================= */}
      <div className="border-b border-[var(--line)] bg-white py-4">
        <div className="sd-container flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {filterKeys.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`sd-chip cursor-pointer ${filter === key ? "sd-chip--active" : ""}`}
              >
                {copy.filterLabels[key]}
              </button>
            ))}
          </div>
          <span className="sd-sample-tag">{common.sampleBadge}</span>
        </div>
      </div>

      {/* ================= FEATURED MAGAZINE STORY ================= */}
      <section className="sd-section">
        <div className="sd-container">
          <article className="sd-card overflow-hidden rounded-[28px] shadow-xl lg:grid lg:grid-cols-[1.15fr_0.85fr]">
            <div className="relative min-h-[24rem]">
              <Image
                src={photoUrl("summitHiker", 1200)}
                alt={copy.featuredTitle}
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: "var(--scrim-bottom)" }}
              />
              <div className="absolute inset-x-5 top-5 z-10 flex flex-wrap items-center justify-between gap-2">
                <span className="sd-badge sd-badge--dark">{copy.featuredBadge}</span>
                <span className="sd-sample-tag">{common.sampleBadge}</span>
              </div>
              <div className="sd-mono absolute inset-x-5 bottom-5 z-10 flex justify-between text-xs font-bold text-white">
                <span>{copy.featuredLocLabel}</span>
                <span>
                  <bdi dir="ltr">{copy.featuredTurnaroundAlt}</bdi>
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-5 p-7 sm:p-10">
              <div className="space-y-4">
                <span className="sd-eyebrow">
                  {isHe ? "בטיחות וכנות · 8 דק׳ קריאה" : "Safety & Honesty · 8 min read"}
                </span>
                <h2 className="sd-h2 text-[var(--navy-900)]">
                  {copy.featuredTitle}
                </h2>
                <p className="sd-lead">
                  <BdiText text={copy.featuredBody} />
                </p>
                <div
                  className="flex items-start gap-3 rounded-xl border p-3.5 text-xs"
                  style={{
                    background: "var(--glacier-100)",
                    borderColor: "var(--glacier-200)",
                  }}
                >
                  <Activity
                    className="mt-0.5 size-4 shrink-0 text-[var(--blue-600)]"
                    aria-hidden="true"
                  />
                  <span>
                    <BdiText text={copy.featuredNote} />
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--line)] pt-4">
                <div className="flex items-center gap-3">
                  <span className="sd-avatar sd-avatar-initials">YT</span>
                  <div>
                    <b className="block text-sm text-[var(--navy-900)]">
                      {isHe ? "יעל ותום מ." : "Yael & Tom M."}
                    </b>
                    <span className="sd-xs sd-muted">
                      {isHe ? "תל אביב · דוגמת כתבה" : "Tel Aviv · Sample story"}
                    </span>
                  </div>
                </div>
                <Link href={`/${locale}/safety`} className="sd-btn sd-btn--navy sd-btn--sm">
                  {isHe ? "מרכז הבטיחות" : "Safety Center"}
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ================= 3-COLUMN MASONRY PHOTO JOURNAL ================= */}
      <section className="sd-section sd-section--sunk">
        <div className="sd-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="sd-section-head mb-0">
              <span className="sd-eyebrow">{copy.galleryEyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">{copy.galleryTitle}</h2>
              <p className="sd-lead">{copy.gallerySub}</p>
            </div>
            <span className="sd-sample-tag">
              {common.sampleBadge} · {isHe ? "הסכמה מראש" : "Consent-first"}
            </span>
          </div>

          <div className="columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
            {filteredItems.map((item) => {
              const heightPx =
                item.heightClass === "tall"
                  ? "22rem"
                  : item.heightClass === "med"
                    ? "16.5rem"
                    : "13rem";
              return (
                <article
                  key={item.id}
                  className="sd-card break-inside-avoid overflow-hidden rounded-2xl"
                >
                  <div className="relative w-full" style={{ height: heightPx }}>
                    <Image
                      src={photoUrl(item.photoKey, 800)}
                      alt={isHe ? item.titleHe : item.titleEn}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                    <span className="absolute start-3 top-3 rounded-full border border-white/25 bg-[var(--navy-950)]/75 px-3 py-1 text-[11px] font-bold text-white">
                      {isHe ? item.tagHe : item.tagEn}
                    </span>
                  </div>
                  <div className="space-y-2 p-4">
                    <h3 className="text-base font-bold text-[var(--navy-900)]">
                      <BdiText text={isHe ? item.titleHe : item.titleEn} />
                    </h3>
                    <p className="sd-xs sd-muted">
                      <BdiText text={isHe ? item.excerptHe : item.excerptEn} />
                    </p>
                    <div className="sd-mono flex items-center justify-between border-t border-dashed border-[var(--line)] pt-2 text-[11px] text-[var(--ink-500)]">
                      <span>
                        <BdiText text={isHe ? item.creditHe : item.creditEn} />
                      </span>
                      <span>
                        <BdiText text={isHe ? item.dateHe : item.dateEn} />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FIELD DISPATCHES & PORTER STORIES ================= */}
      <section className="sd-section">
        <div className="sd-container">
          <div className="sd-section-head">
            <span className="sd-eyebrow">{copy.dispatchesEyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.dispatchesTitle}</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {dispatches.map((d) => (
              <article
                key={d.titleEn}
                className="sd-card sd-card--pad flex flex-col gap-3 rounded-2xl"
              >
                <div className="flex items-center justify-between">
                  <span className={`sd-badge ${d.tone}`}>
                    {isHe ? d.badgeHe : d.badgeEn}
                  </span>
                  <span className="sd-mono text-[11px] text-[var(--ink-500)]">
                    {isHe ? d.readTimeHe : d.readTimeEn}
                  </span>
                </div>
                <h3 className="sd-h3 text-xl text-[var(--navy-900)]">
                  <BdiText text={isHe ? d.titleHe : d.titleEn} />
                </h3>
                <p className="sd-small sd-muted flex-1">
                  <BdiText text={isHe ? d.bodyHe : d.bodyEn} />
                </p>
                <div className="flex items-center justify-between border-t border-dashed border-[var(--line)] pt-3">
                  <span className="sd-xs sd-muted">{common.illustrativeBadge}</span>
                  <Link href={d.href} className="sd-btn sd-btn--ghost sd-btn--sm">
                    <span>{isHe ? d.ctaHe : d.ctaEn}</span>
                    <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= VIDEO STORYBOARDS ================= */}
      <section className="sd-section sd-section--dark">
        <div className="sd-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="sd-section-head mb-0">
              <span className="sd-eyebrow">{copy.videoEyebrow}</span>
              <h2 className="sd-h2 text-white">{copy.videoTitle}</h2>
              <p className="sd-lead text-white/75">{copy.videoSub}</p>
            </div>
            <span className="sd-placeholder">{copy.reelsPlaceholder}</span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {videoBoards.map((v) => (
              <div key={v.titleEn} className="flex flex-col gap-3">
                <div className="relative h-56 overflow-hidden rounded-2xl border border-white/15 bg-[var(--navy-800)]">
                  <Image
                    src={v.photo}
                    alt={isHe ? v.titleHe : v.titleEn}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgb(7 15 29 / 15%) 0%, rgb(7 15 29 / 60%) 100%)",
                    }}
                  />
                  <span className="sd-mono absolute start-3 top-3 rounded-full bg-[var(--ember-500)] px-2.5 py-1 text-[10.5px] font-bold uppercase text-white">
                    {isHe ? v.tagHe : v.tagEn}
                  </span>
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="grid size-14 place-items-center rounded-full border border-white/75 bg-white/20 text-white backdrop-blur-md">
                      <Play className="size-6" aria-hidden="true" />
                    </span>
                  </div>
                  <span className="sd-mono absolute bottom-3 end-3 rounded-full bg-[var(--navy-950)]/85 px-2.5 py-1 text-xs font-bold text-white">
                    <bdi dir="ltr">{v.duration}</bdi>
                  </span>
                </div>
                <h3 className="sd-h4 text-white">
                  {isHe ? v.titleHe : v.titleEn}
                </h3>
                <p className="sd-xs text-white/70">
                  {isHe ? v.descHe : v.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SHARE STORY + NEWSLETTER LINK ================= */}
      <section className="sd-section sd-section--stone">
        <div className="sd-container grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="sd-card sd-card--pad-lg flex flex-col justify-between gap-5 rounded-3xl">
            <div className="space-y-3">
              <span className="sd-eyebrow">{copy.shareEyebrow}</span>
              <h2 className="sd-h3 text-[var(--navy-900)]">{copy.shareTitle}</h2>
              <p className="sd-small sd-muted">{copy.shareDesc}</p>
            </div>
            <div className="flex items-start gap-2.5 rounded-xl border border-[var(--glacier-200)] bg-[var(--glacier-100)] p-3.5 text-xs text-[var(--navy-900)]">
              <Check className="mt-0.5 size-4 shrink-0 text-[var(--blue-600)]" aria-hidden="true" />
              <span>
                {isHe
                  ? "פרסום בהסכמה מפורשת בלבד — תמיד תוכלו לבקש עריכה או הסרה."
                  : "Published only with explicit consent — editable or removable anytime."}
              </span>
            </div>
            <Link href={`/${locale}/contact`} className="sd-btn sd-btn--navy self-start">
              {isHe ? "צרו קשר לשיתוף סיפור" : "Contact team to share"}
            </Link>
          </div>

          <div className="sd-card sd-card--pad-lg flex flex-col justify-between gap-5 rounded-3xl">
            <div className="space-y-3">
              <span className="sd-eyebrow">
                {isHe ? "דיוור חודשי רגוע" : "Monthly digest"}
              </span>
              <h2 className="sd-h3 text-[var(--navy-900)]">{copy.digestTitle}</h2>
              <p className="sd-small sd-muted">{copy.digestDesc}</p>
            </div>
            <Link href={`/${locale}#newsletter`} className="sd-btn sd-btn--ember self-start">
              {copy.digestCta}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
