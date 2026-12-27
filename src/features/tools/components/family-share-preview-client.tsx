"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Lock, Mail, MessageCircle, Phone, ShieldCheck, WifiOff } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { guidePortraitUrl, photoUrl } from "@/features/home/home-images";
import type { ToolsCopy } from "@/features/tools/tools-copy";
import { splitBdiSegments } from "@/features/tools/data/curated-treks";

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

export function FamilySharePreviewClient({
  initialLocale,
  copyByLocale,
  commonByLocale,
}: {
  initialLocale: Locale;
  copyByLocale: Record<Locale, ToolsCopy["familyShare"]>;
  commonByLocale: Record<Locale, ToolsCopy["common"]>;
}) {
  // Instant preview language state scoped strictly to the preview container
  const [previewLocale, setPreviewLocale] = useState<Locale>(initialLocale);
  const copy = copyByLocale[previewLocale];
  const common = commonByLocale[previewLocale];
  const isHe = previewLocale === "he";

  return (
    <div
      dir={isHe ? "rtl" : "ltr"}
      lang={previewLocale}
      className="w-full pb-14"
      style={{
        background:
          "linear-gradient(180deg, var(--glacier-100) 0%, var(--paper) 36%, var(--snow) 100%)",
      }}
    >
      {/* ================= TOP READ-ONLY BAR & SCOPED EN/HE TOGGLE ================= */}
      <section className="sd-container pt-6">
        <div className="sd-card flex flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="sd-proposed-flag">{common.proposedFlag}</span>
            <span className="text-sm font-bold text-[var(--navy-900)]">
              {copy.readOnlyLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="sd-xs sd-muted">{copy.previewLangLabel}:</span>
            <div
              role="group"
              aria-label={copy.previewLangLabel}
              className="inline-flex rounded-full border border-[var(--stone-300)] bg-[var(--snow)] p-1"
            >
              <button
                type="button"
                onClick={() => setPreviewLocale("en")}
                className="cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition"
                style={{
                  background:
                    previewLocale === "en" ? "var(--navy-900)" : "transparent",
                  color:
                    previewLocale === "en" ? "#ffffff" : "var(--ink-700)",
                }}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setPreviewLocale("he")}
                className="cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition"
                style={{
                  background:
                    previewLocale === "he" ? "var(--navy-900)" : "transparent",
                  color:
                    previewLocale === "he" ? "#ffffff" : "var(--ink-700)",
                }}
              >
                עברית
              </button>
            </div>
            <Link href={`/${initialLocale}/tracker`} className="sd-btn sd-btn--outline sd-btn--sm">
              {isHe ? "מעקב מטיילים (O1)" : "Traveler tracker (O1)"}
            </Link>
          </div>
        </div>

        {/* Proposed concept strip */}
        <div
          className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-full border bg-white px-5 py-2.5 text-sm text-[var(--ink-700)]"
          style={{ borderColor: "#efb9cb" }}
        >
          <div className="flex items-center gap-2.5">
            <span className="sd-proposed-flag">{common.proposedFlag}</span>
            <span>{copy.proposedNotice}</span>
          </div>
          <span className="sd-mono text-xs text-[var(--ink-500)]">
            {common.sampleBadge} · {copy.readOnlyTag}
          </span>
        </div>
      </section>

      {/* ================= LARGE-TYPE CALM REASSURANCE HERO ================= */}
      <section className="sd-container pt-7">
        <div className="grid grid-cols-1 items-center gap-8 rounded-[28px] border border-[var(--glacier-200)] bg-white p-6 shadow-xl sm:p-10 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-5">
            <span
              className="inline-flex items-center gap-3 rounded-full border px-4 py-2 text-sm font-bold text-[var(--blue-600)]"
              style={{
                background: "var(--glacier-100)",
                borderColor: "var(--glacier-200)",
              }}
            >
              <span className="sd-dot sd-dot--live" />
              <span>{copy.safePill}</span>
            </span>

            <h2 className="sd-h1 text-[var(--navy-900)]">
              {copy.heroHeadline}{" "}
              <span className="sd-mono text-2xl font-bold text-[var(--blue-600)] sm:text-3xl">
                <bdi dir="ltr">{copy.heroAlt}</bdi>
              </span>
            </h2>

            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--snow)] px-4 py-3 text-base text-[var(--ink-700)]">
              <Clock className="size-5 text-[var(--blue-600)]" aria-hidden="true" />
              <span>
                {copy.checkedInAt}{" "}
                <strong className="sd-mono text-[var(--navy-900)]">
                  <bdi dir="ltr">16:40 NPT (13:55 IST)</bdi>
                </strong>
              </span>
            </div>

            <div
              className="flex items-start gap-4 rounded-2xl border border-[var(--stone-200)] bg-[var(--paper)] p-5"
              style={{ borderInlineStart: "4px solid var(--glacier-500)" }}
            >
              <Image
                src={guidePortraitUrl("pemba", 160)}
                alt="Pemba S."
                width={52}
                height={52}
                className="sd-avatar shrink-0 object-cover"
              />
              <div className="space-y-1.5">
                <p className="text-base leading-relaxed text-[var(--ink-900)]">
                  {copy.guideQuote}
                </p>
                <div className="sd-small sd-muted">{copy.guideBy}</div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--snow)] shadow-md">
            <div className="relative h-60">
              <Image
                src={photoUrl("nepalPrayerFlags", 900)}
                alt={copy.whereRestingTitle}
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <b className="block text-sm text-[var(--navy-900)]">
                {copy.whereRestingTitle}
              </b>
              <p className="sd-small sd-muted mt-1">{copy.whereRestingDesc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 7-STOP LINEAR ROUTE BAR ================= */}
      <section className="sd-container pt-8">
        <div className="sd-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="sd-eyebrow">{copy.routeSeriesLabel}</span>
              <h3 className="sd-h3 mt-2 text-[var(--navy-900)]">
                {copy.routeTitle}
              </h3>
            </div>
            <span className="sd-badge sd-badge--ok">
              <BdiText text={copy.nextCheckIn} />
            </span>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {copy.stops.map((stop) => {
              const isDone = stop.state === "done";
              const isNow = stop.state === "now";
              return (
                <div
                  key={stop.name}
                  className="flex flex-col items-center gap-2 rounded-2xl border p-3 text-center"
                  style={{
                    borderColor: isNow
                      ? "var(--navy-900)"
                      : isDone
                        ? "var(--glacier-200)"
                        : "var(--line)",
                    background: isNow
                      ? "var(--glacier-100)"
                      : isDone
                        ? "var(--snow)"
                        : "#ffffff",
                  }}
                >
                  <span
                    className="sd-mono grid size-9 place-items-center rounded-full text-xs font-bold"
                    style={{
                      background: isNow
                        ? "var(--navy-900)"
                        : isDone
                          ? "var(--glacier-500)"
                          : "var(--white)",
                      border:
                        !isNow && !isDone
                          ? "2px solid var(--stone-300)"
                          : undefined,
                      color: isNow
                        ? "#ffffff"
                        : isDone
                          ? "var(--navy-900)"
                          : "var(--ink-400)",
                    }}
                  >
                    {stop.badge}
                  </span>
                  <b className="text-sm text-[var(--navy-900)]">{stop.name}</b>
                  <span className="sd-mono text-xs text-[var(--ink-500)]">
                    <bdi dir="ltr">{stop.alt}</bdi>
                  </span>
                  {isNow && (
                    <span className="sd-badge sd-badge--ok">{copy.hereTag}</span>
                  )}
                </div>
              );
            })}
          </div>

          <p className="sd-small sd-muted mt-6 border-t border-dashed border-[var(--line)] pt-4 text-center">
            {copy.routeReturnNote}
          </p>
        </div>
      </section>

      {/* ================= SILENCE IS NORMAL + LEGEND ================= */}
      <section className="sd-container pt-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div
            className="flex flex-col gap-4 rounded-3xl border p-7"
            style={{
              background: "var(--glacier-100)",
              borderColor: "#9fdcee",
            }}
          >
            <div className="flex items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-[var(--blue-600)]">
                <WifiOff className="size-6" aria-hidden="true" />
              </span>
              <div>
                <span className="sd-eyebrow">{copy.noSignalEyebrow}</span>
                <h3 className="sd-h3 mt-1 text-[var(--navy-900)]">
                  {copy.noSignalTitle}
                </h3>
              </div>
            </div>
            <p className="text-base leading-relaxed text-[var(--navy-900)]">
              {copy.noSignalLead}
            </p>
            <div className="space-y-2">
              {copy.quietZones.map((qz) => (
                <div
                  key={qz.leg}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--glacier-200)] bg-white/85 px-4 py-3 text-sm"
                >
                  <b className="text-[var(--navy-900)]">{qz.leg}</b>
                  <span className="sd-mono text-xs font-bold text-[var(--blue-600)]">
                    <BdiText text={qz.status} />
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="sd-card sd-card--pad-lg space-y-4 rounded-3xl">
            <h3 className="sd-h3 text-[var(--navy-900)]">{copy.legendTitle}</h3>
            <div className="divide-y divide-[var(--line)]">
              {copy.legendRows.map((row, idx) => (
                <div
                  key={row.title}
                  className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <span
                    className="mt-1 grid size-6 shrink-0 place-items-center rounded-full"
                    style={{
                      background:
                        idx === 0
                          ? "var(--glacier-500)"
                          : idx === 1
                            ? "var(--glacier-100)"
                            : idx === 2
                              ? "var(--snow)"
                              : "var(--navy-900)",
                      border:
                        idx === 1
                          ? "2px solid var(--blue-500)"
                          : idx === 2
                            ? "2px dashed var(--ink-400)"
                            : undefined,
                    }}
                  >
                    {idx === 3 && (
                      <ShieldCheck
                        className="size-3.5 text-[var(--glacier-400)]"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <div>
                    <b className="block text-sm text-[var(--navy-900)]">
                      {row.title}
                    </b>
                    <span className="sd-small sd-muted">{row.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 24/7 OPS & GUIDE CONTACTS ================= */}
      <section className="sd-container pt-8">
        <div className="mb-4">
          <h3 className="sd-h2 text-[var(--navy-900)]">{copy.contactsTitle}</h3>
        </div>

        <div className="sd-card grid grid-cols-1 overflow-hidden rounded-3xl lg:grid-cols-2">
          <div className="space-y-4 border-b border-[var(--line)] bg-[var(--paper)] p-7 lg:border-b-0 lg:border-e">
            <span className="sd-eyebrow">{copy.guideContactTitle}</span>
            <div className="flex items-center gap-4">
              <Image
                src={guidePortraitUrl("pemba", 180)}
                alt="Pemba S."
                width={64}
                height={64}
                className="sd-avatar sd-avatar--lg object-cover"
              />
              <div>
                <b className="block text-lg text-[var(--navy-900)]">Pemba S.</b>
                <span className="sd-small sd-muted">
                  {isHe ? "מדריך ראשי · 14 שנה בחומבו" : "Lead Guide · 14 yrs Khumbu"}
                </span>
              </div>
            </div>
            <p className="text-base text-[var(--ink-700)]">
              {copy.guideContactBody}
            </p>
            <div className="sd-placeholder text-xs">
              {copy.guideLicencePlaceholder}
            </div>
          </div>

          <div className="space-y-4 bg-white p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="sd-eyebrow">{copy.opsTitle}</span>
              <span className="sd-badge sd-badge--ok">עברית &amp; English</span>
            </div>
            <p className="text-base text-[var(--ink-700)]">{copy.opsSub}</p>

            <div className="space-y-2.5">
              {copy.opsLines.map((line, i) => {
                const Icon = i === 0 ? MessageCircle : i === 1 ? Phone : Mail;
                return (
                  <div
                    key={line.label}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--snow)] px-4 py-3 text-sm"
                  >
                    <span className="inline-flex items-center gap-2 font-bold text-[var(--navy-900)]">
                      <Icon
                        className="size-4 text-[var(--blue-600)]"
                        aria-hidden="true"
                      />
                      <span>{line.label}</span>
                    </span>
                    <span className="sd-placeholder">{line.val}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= PARENT FAQ + PRIVACY CONTROL ================= */}
      <section className="sd-container pt-8">
        <h3 className="sd-h2 mb-5 text-center text-[var(--navy-900)]">
          {copy.faqTitle}
        </h3>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {copy.faqs.map((faq) => (
            <article key={faq.q} className="sd-card sd-card--pad space-y-2 rounded-2xl">
              <h4 className="sd-h3 text-xl text-[var(--navy-900)]">{faq.q}</h4>
              <p className="text-base leading-relaxed text-[var(--ink-700)]">
                <BdiText text={faq.a} />
              </p>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[var(--stone-200)] bg-[var(--paper)] p-6 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Lock className="size-4 text-[var(--blue-600)]" aria-hidden="true" />
            <b className="text-sm text-[var(--navy-900)]">
              {copy.privacyTitle}
            </b>
            <span className="sd-proposed-flag">{common.proposedFlag}</span>
          </div>
          <p className="sd-small sd-muted mt-2">{copy.privacyBody}</p>
        </div>
      </section>
    </div>
  );
}
