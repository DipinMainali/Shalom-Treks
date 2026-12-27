import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getTrustPagesCopy } from "@/features/content/trust-pages-copy";
import { guidePortraitUrl, photoUrl } from "@/features/home/home-images";
import { buildWhatsAppUrl } from "@/lib/config/contact";
import { PageIntro } from "@/components/ui/page-intro";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Building2,
  Check,
  FileText,
  HeartHandshake,
  Info,
  MapPin,
  Plane,
  ShieldCheck,
  Users,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = getTrustPagesCopy(locale as Locale).about;
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const trustCopy = getTrustPagesCopy(validLocale);
  const copy = trustCopy.about;
  const badges = trustCopy.badges;
  const isHe = validLocale === "he";

  const glanceIcons = [FileText, Building2, ShieldCheck, Users];
  const insIcons = [ShieldCheck, Plane, HeartHandshake, ShieldCheck, Award];

  return (
    <main className="w-full bg-[var(--paper)] pb-16">
      <PageIntro
        eyebrow={copy.eyebrow}
        title={`${copy.title} ${copy.titleEm}`}
        description={copy.subtitle}
        backgroundImage={photoUrl("kathmanduStupa", 1800)}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navAbout },
        ]}
        actions={
          <div className="flex flex-wrap gap-3">
            <a href="#verify" className="sd-btn sd-btn--ember sd-btn--lg">
              <span>{copy.ctaCheck}</span>
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </a>
            <a href="#office" className="sd-btn sd-btn--glass sd-btn--lg">
              <MapPin className="size-4" aria-hidden="true" />
              <span>{copy.ctaOffice}</span>
            </a>
          </div>
        }
        rightSlot={
          <div className="sd-card--glass sd-card--pad w-full max-w-md space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="sd-eyebrow">{copy.glanceEyebrow}</span>
              <Badge variant="navy">{copy.glanceBadge}</Badge>
            </div>
            <div className="divide-y divide-white/10">
              {copy.glanceRows.map((row, idx) => {
                const Icon = glanceIcons[idx % glanceIcons.length];
                return (
                  <div
                    key={row.title}
                    className="flex items-center justify-between gap-3 py-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--glacier-500)]/15 text-[var(--glacier-400)]">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div>
                        <b className="block text-xs font-bold text-white">
                          {row.title}
                        </b>
                        <span className="text-[11px] text-white/65">
                          {row.subtitle}
                        </span>
                      </div>
                    </div>
                    <span className="sd-placeholder">{row.placeholder}</span>
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] leading-relaxed text-white/70">
              {copy.glanceFoot}
            </p>
          </div>
        }
      />

      {/* Jump Dock */}
      <div className="sd-container relative z-10 -mt-7">
        <nav
          aria-label={copy.office.navAriaLabel}
          className="sd-card sd-card--elevated flex flex-wrap items-center gap-1.5 rounded-full p-2"
        >
          {copy.jumpLinks.map((lnk, idx) => (
            <a
              key={lnk.id}
              href={`#${lnk.id}`}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                idx === 0
                  ? "bg-[var(--navy-900)] text-white"
                  : "text-[var(--ink-700)] hover:bg-[var(--snow)] hover:text-[var(--navy-900)]"
              }`}
            >
              <bdi dir="ltr" className="sd-mono text-[11px] opacity-75">
                {lnk.num}
              </bdi>
              <span>{lnk.label}</span>
            </a>
          ))}
          <a
            href="#verify"
            className="ms-auto inline-flex items-center gap-1.5 rounded-full bg-[var(--ember-100)] px-4 py-2 text-xs font-bold text-[var(--ember-600)]"
          >
            <Check className="size-3.5" aria-hidden="true" />
            <span>{copy.verifyShortcutLabel}</span>
          </a>
        </nav>
      </div>

      {/* 01 · Licences & Registration */}
      <section id="licences" className="sd-section scroll-mt-24">
        <div className="sd-container space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <span className="sd-eyebrow">{copy.licences.eyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">
                {copy.licences.title}
              </h2>
              <p className="sd-lead">{copy.licences.subtitle}</p>
            </div>
            <div className="sd-card sd-card--pad max-w-xs space-y-2">
              <Badge variant="pend">{copy.licences.statusTitle}</Badge>
              <p className="sd-xs sd-muted">{copy.licences.statusDesc}</p>
            </div>
          </div>

          <div className="sd-grid sd-g-3">
            {copy.licences.cards.map((card) => (
              <article
                key={card.title}
                className="sd-card flex flex-col overflow-hidden"
              >
                <div className="relative flex h-32 items-center justify-center border-b border-dashed border-[var(--stone-300)] bg-[var(--snow)]">
                  <div className="flex h-24 w-24 flex-col gap-1.5 rounded-md border border-[var(--line)] bg-white p-2.5 shadow-sm">
                    <span className="block h-2 w-1/2 rounded bg-[var(--glacier-200)]" />
                    <span className="block h-1.5 w-full rounded bg-[var(--ice-100)]" />
                    <span className="block h-1.5 w-2/3 rounded bg-[var(--ice-100)]" />
                    <span className="mt-auto size-6 self-end rounded-full border-2 border-dashed border-[var(--rhodo-500)]/60" />
                  </div>
                  <Badge
                    variant="pend"
                    className="absolute start-3 top-3"
                  >
                    {card.scanNote}
                  </Badge>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <span className="sd-eyebrow text-[11px]">{card.tag}</span>
                  <h3 className="sd-h4 text-[var(--navy-900)]">{card.title}</h3>
                  <dl className="grid grid-cols-2 gap-y-2 text-xs">
                    <dt className="text-[var(--ink-400)]">{card.issuerLabel}</dt>
                    <dd className="font-semibold text-[var(--ink-900)]">
                      {card.issuer}
                    </dd>
                    <dt className="text-[var(--ink-400)]">{card.noLabel}</dt>
                    <dd>
                      <span className="sd-placeholder">{card.noVal}</span>
                    </dd>
                    <dt className="text-[var(--ink-400)]">{card.dateLabel}</dt>
                    <dd>
                      {card.dateVal.startsWith("[") ? (
                        <span className="sd-placeholder">{card.dateVal}</span>
                      ) : (
                        <span className="font-semibold text-[var(--ink-900)]">
                          {card.dateVal}
                        </span>
                      )}
                    </dd>
                  </dl>
                  <div className="mt-auto border-t border-dashed border-[var(--line)] pt-3 text-xs text-[var(--ink-500)]">
                    {card.footNote}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="space-y-4 pt-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <span className="sd-eyebrow">{copy.licences.assocEyebrow}</span>
                <h3 className="sd-h3 text-[var(--navy-900)]">
                  {copy.licences.assocTitle}
                </h3>
              </div>
              <span className="sd-proposed-flag">
                {copy.licences.assocFlag}
              </span>
            </div>

            <div className="sd-grid sd-g-4">
              {copy.licences.assocItems.map((assoc) => (
                <div
                  key={assoc.name}
                  className="sd-card sd-card--pad flex items-center gap-3.5"
                >
                  <span className="sd-mono flex size-14 shrink-0 items-center justify-center rounded-xl border border-dashed border-[var(--stone-300)] bg-[var(--snow)] text-center text-[10px] font-bold text-[var(--ink-400)]">
                    {copy.office.logoSlotLabel}
                  </span>
                  <div className="space-y-1">
                    <b className="block text-xs font-bold text-[var(--navy-900)]">
                      {assoc.name}
                    </b>
                    <span className="block text-[11px] text-[var(--ink-500)]">
                      {assoc.sub}
                    </span>
                    <span className="sd-placeholder">{assoc.val}</span>
                  </div>
                </div>
              ))}
              <div className="sd-card sd-card--pad flex items-center gap-3.5 border-dashed bg-[var(--snow)]">
                <span className="sd-mono flex size-14 shrink-0 items-center justify-center rounded-xl border border-dashed border-[var(--glacier-500)] text-lg font-bold text-[var(--blue-500)]">
                  +
                </span>
                <div className="space-y-1">
                  <b className="block text-xs font-bold text-[var(--navy-900)]">
                    {copy.licences.assocExtraTitle}
                  </b>
                  <span className="block text-[11px] text-[var(--ink-500)]">
                    {copy.licences.assocExtraDesc}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · Thamel Office & Map */}
      <section id="office" className="sd-section sd-section--sunk scroll-mt-24">
        <div className="sd-container space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="sd-eyebrow">{copy.office.eyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.office.title}</h2>
            <p className="sd-lead">{copy.office.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-3 lg:col-span-7">
              <div className="sd-photo-card relative col-span-2 min-h-64 sm:col-span-1 sm:row-span-2">
                <Image
                  src={photoUrl("kathmanduStupa", 1000)}
                  alt={copy.office.photoMainAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover"
                />
                <div className="sd-photo-card__scrim" />
                <div className="sd-photo-card__top">
                  <Badge variant="navy">{copy.office.photoMainBadge}</Badge>
                </div>
                <div className="sd-photo-card__body p-4">
                  <b className="text-sm text-white">
                    {copy.office.photoMainCaption}
                  </b>
                </div>
              </div>

              <div className="sd-photo-card relative min-h-44">
                <Image
                  src={photoUrl("nepalPrayerFlags", 800)}
                  alt={copy.office.photoSub1Alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-cover"
                />
                <div className="sd-photo-card__scrim" />
                <div className="sd-photo-card__body p-4">
                  <b className="text-sm text-white">
                    {copy.office.photoSub1Title}
                  </b>
                  <span className="text-xs text-white/80">
                    {copy.office.photoSub1Desc}
                  </span>
                </div>
              </div>

              <div className="sd-photo-card relative min-h-44 bg-[var(--navy-800)]">
                <Image
                  src="/images/3d/trek-pack-gear.png"
                  alt={copy.office.photoSub2Alt}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-contain p-4"
                />
                <div className="sd-photo-card__scrim" />
                <div className="sd-photo-card__body p-4">
                  <b className="text-sm text-white">
                    {copy.office.photoSub2Title}
                  </b>
                  <span className="text-xs text-white/80">
                    {copy.office.photoSub2Desc}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              {/* Thamel Map Panel */}
              <div dir="ltr" className="sd-map-box relative h-64">
                <svg
                  viewBox="0 0 520 300"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                  role="img"
                  aria-label={copy.office.mapAriaLabel}
                >
                  <rect width="520" height="300" fill="#dfe8f0" />
                  <path
                    d="M0 210 C120 190 200 230 520 170"
                    stroke="#ffffff"
                    strokeWidth="16"
                    fill="none"
                  />
                  <path d="M160 0 L210 300" stroke="#ffffff" strokeWidth="12" fill="none" />
                  <path
                    d="M330 0 C320 120 360 200 350 300"
                    stroke="#ffffff"
                    strokeWidth="10"
                    fill="none"
                  />
                  <path d="M0 80 L520 110" stroke="#ffffff" strokeWidth="8" fill="none" />
                  <rect x="370" y="22" width="120" height="68" rx="10" fill="#c6eef8" />
                  <rect x="28" y="122" width="104" height="58" rx="10" fill="#e7e2da" />
                </svg>

                <span
                  dir={isHe ? "rtl" : "ltr"}
                  className="sd-map-label absolute left-4 bottom-12"
                >
                  {copy.office.mapStreet}
                </span>
                <span
                  dir={isHe ? "rtl" : "ltr"}
                  className="sd-map-label absolute right-4 top-6"
                >
                  {copy.office.mapLandmark}
                </span>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5">
                  <span
                    dir={isHe ? "rtl" : "ltr"}
                    className="rounded-full bg-[var(--navy-900)] px-3 py-1 text-xs font-bold text-white shadow"
                  >
                    {copy.office.mapTitle}
                  </span>
                  <span className="sd-map-pin" />
                </div>
              </div>

              <div className="sd-card sd-card--pad space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <b className="sd-h4 text-[var(--navy-900)]">
                    {copy.office.deskTitle}
                  </b>
                  <Badge variant="ok">
                    <span className="sd-dot sd-dot--live" />
                    <span>{copy.office.deskStatus}</span>
                  </Badge>
                </div>
                <p className="text-xs text-[var(--ink-500)]">
                  {copy.office.deskAddressPrefix}
                  <span className="sd-placeholder">
                    {copy.office.deskAddressPlaceholder}
                  </span>
                  {copy.office.deskAddressSuffix}
                </p>
                <div className="grid grid-cols-2 gap-y-1.5 text-xs">
                  {copy.office.hours.map((hr) => (
                    <div key={hr.day} className="contents">
                      <span
                        className={
                          hr.highlight
                            ? "font-bold text-[var(--blue-600)]"
                            : "text-[var(--ink-700)]"
                        }
                      >
                        {hr.day}
                      </span>
                      <bdi
                        dir="ltr"
                        className={`sd-mono text-end font-bold ${
                          hr.highlight
                            ? "text-[var(--blue-600)]"
                            : "text-[var(--navy-900)]"
                        }`}
                      >
                        {hr.time}
                      </bdi>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Link
                    href={`/${validLocale}/contact`}
                    className="sd-btn sd-btn--navy sd-btn--sm"
                  >
                    {copy.office.btnVisit}
                  </Link>
                  <Link
                    href={`/${validLocale}/impact`}
                    className="sd-btn sd-btn--outline sd-btn--sm"
                  >
                    {copy.office.btnImpact}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · Named People (Illustrative) */}
      <section id="people" className="sd-section scroll-mt-24">
        <div className="sd-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="sd-eyebrow">{copy.people.eyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">
                {copy.people.title}
              </h2>
              <p className="sd-lead">{copy.people.subtitle}</p>
            </div>
            <Link
              href={`/${validLocale}/guides#guides-directory`}
              className="sd-btn sd-btn--outline"
            >
              <span>{copy.people.meetAllCta}</span>
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          <div className="sd-grid sd-g-4">
            {copy.people.members.map((member) => (
              <article
                key={member.name}
                className="sd-card flex flex-col overflow-hidden"
              >
                <div className="relative h-64 bg-[var(--ice-100)]">
                  <Image
                    src={guidePortraitUrl(member.portraitKey, 600)}
                    alt={`${member.name} — ${badges.illustrative}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top"
                  />
                  <Badge variant="navy" className="absolute start-3 top-3">
                    {member.badge}
                  </Badge>
                </div>
                <div className="flex flex-1 flex-col gap-1.5 p-5">
                  <b className="sd-h4 text-[var(--navy-900)]">{member.name}</b>
                  <span className="text-xs text-[var(--ink-500)]">
                    {member.role}
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-700)]">
                    {member.bio}
                  </p>
                  <span className="mt-auto pt-2 text-[11px] font-semibold text-[var(--ink-500)]">
                    {member.langs}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="sd-sample-banner">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 size-4 shrink-0 text-[var(--blue-600)]" />
              <span className="text-xs">{copy.people.disclaimer}</span>
            </div>
            <span className="sd-proposed-flag">{badges.placeholder}</span>
          </div>
        </div>
      </section>

      {/* 04 · Payment Protection [OPEN DECISION] */}
      <section id="deposit" className="sd-section sd-section--dark scroll-mt-24">
        <div className="sd-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="sd-eyebrow">{copy.deposit.eyebrow}</span>
              <h2 className="sd-h2 text-white">{copy.deposit.title}</h2>
              <p className="sd-lead">{copy.deposit.subtitle}</p>
            </div>
            <span className="sd-proposed-flag">{badges.openDecision}</span>
          </div>

          <div className="sd-grid sd-g-4">
            {copy.deposit.steps.map((st, idx) => (
              <div
                key={st.step}
                className={`flex flex-col gap-2.5 rounded-2xl border p-5 ${
                  idx === 3
                    ? "border-[var(--glacier-400)]/40 bg-[var(--glacier-500)]/10"
                    : "border-white/15 bg-white/5"
                }`}
              >
                <span className="sd-mono text-xs font-bold text-[var(--ember-400)]">
                  {st.step}
                </span>
                <b className="sd-h4 text-white">{st.title}</b>
                <p className="text-xs leading-relaxed text-white/75">
                  {st.text}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex items-start gap-4 rounded-2xl border border-dashed border-[var(--ember-400)]/60 bg-[var(--rhodo-600)]/15 p-6 lg:col-span-7">
              <AlertTriangle className="mt-0.5 size-6 shrink-0 text-[var(--ember-400)]" />
              <div className="space-y-2">
                <b className="block text-sm text-white">
                  {copy.deposit.openDecisionTitle}
                </b>
                <p className="text-xs leading-relaxed text-white/80">
                  {copy.deposit.openDecisionText}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="sd-chip sd-chip--glass text-xs">
                    {copy.deposit.openDecisionOwner}
                  </span>
                  <span className="sd-chip sd-chip--glass text-xs">
                    {copy.deposit.openDecisionBlocks}
                  </span>
                </div>
              </div>
            </div>

            <div className="sd-card--dark sd-card--pad space-y-3 rounded-2xl border border-white/15 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <b className="text-sm text-white">{copy.deposit.cancelTitle}</b>
                <span className="sd-proposed-flag">{badges.proposed}</span>
              </div>
              <div className="space-y-2 text-xs">
                {copy.deposit.cancelRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 border-b border-white/10 pb-1.5 last:border-b-0"
                  >
                    <span className="text-white/75">{row.label}</span>
                    <span className="sd-mono font-bold text-[var(--glacier-400)]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · Rescue Insurance */}
      <section id="insurance" className="sd-section scroll-mt-24">
        <div className="sd-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <span className="sd-eyebrow">{copy.insurance.eyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">
              {copy.insurance.title}
            </h2>
            <p className="sd-lead">{copy.insurance.subtitle}</p>

            <div className="sd-card sd-card--ember-tint sd-card--pad flex items-start gap-3 text-xs leading-relaxed text-[var(--ink-900)]">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-[var(--ember-600)]" />
              <p>
                {copy.insurance.disclaimerPrefix}{" "}
                <span className="sd-placeholder ms-1">
                  {copy.insurance.disclaimerPlaceholder}
                </span>
              </p>
            </div>

            <Link href={`/${validLocale}/safety`} className="sd-btn sd-btn--outline">
              <span>{copy.insurance.ctaSafety}</span>
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          <div className="sd-card sd-card--elevated sd-card--pad-lg space-y-3 lg:col-span-7">
            <div className="flex items-center justify-between gap-2 pb-2">
              <b className="sd-h4 text-[var(--navy-900)]">
                {copy.insurance.cardTitle}
              </b>
              <Badge variant="navy">{copy.insurance.cardBadge}</Badge>
            </div>

            <div className="divide-y divide-dashed divide-[var(--line)]">
              {copy.insurance.rows.map((row, idx) => {
                const Icon = insIcons[idx % insIcons.length];
                return (
                  <div
                    key={row.title}
                    className="flex items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--glacier-100)] text-[var(--blue-600)]">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div>
                        <b className="block text-sm text-[var(--navy-900)]">
                          {row.title}
                        </b>
                        <span className="text-xs text-[var(--ink-500)]">
                          {row.desc}
                        </span>
                      </div>
                    </div>
                    <Badge variant={row.required ? "ok" : "pend"}>
                      {row.badge}
                    </Badge>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 06 · Complaints Process [Proposed] */}
      <section id="complaints" className="sd-section sd-section--stone scroll-mt-24">
        <div className="sd-container space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="sd-eyebrow">{copy.complaints.eyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">
              {copy.complaints.title}
            </h2>
            <p className="sd-lead">{copy.complaints.subtitle}</p>
          </div>

          <div className="sd-grid sd-g-4">
            {copy.complaints.steps.map((st, idx) => {
              const isLast = idx === copy.complaints.steps.length - 1;
              return (
                <article
                  key={st.num}
                  className={`sd-card sd-card--pad flex flex-col gap-3 ${
                    isLast
                      ? "border-0 bg-[var(--navy-900)] text-white"
                      : ""
                  }`}
                >
                  <span
                    className={`sd-mono flex size-9 items-center justify-center rounded-full text-xs font-bold text-white ${
                      isLast
                        ? "bg-[var(--ember-500)]"
                        : "bg-[var(--navy-900)]"
                    }`}
                  >
                    <bdi dir="ltr">{st.num}</bdi>
                  </span>
                  <h3 className={`sd-h4 ${isLast ? "text-white" : "text-[var(--navy-900)]"}`}>
                    {st.title}
                  </h3>
                  <p
                    className={`text-xs leading-relaxed ${
                      isLast ? "text-white/75" : "text-[var(--ink-500)]"
                    }`}
                  >
                    {st.desc}
                  </p>
                  <div className="mt-auto pt-2">
                    <Badge variant={isLast ? "navy" : idx === 2 ? "pend" : "ok"}>
                      {st.badge}
                    </Badge>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--ink-500)]">
            <span className="sd-proposed-flag">{copy.complaints.slaFlag}</span>
            <span>{copy.complaints.statsNote}</span>
          </div>
        </div>
      </section>

      {/* 07 · Transparency Timeline */}
      <section id="timeline" className="sd-section scroll-mt-24">
        <div className="sd-container space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-2">
              <span className="sd-eyebrow">{copy.timeline.eyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">
                {copy.timeline.title}
              </h2>
            </div>
            <span className="sd-xs sd-muted">{copy.timeline.note}</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {copy.timeline.items.map((item) => (
              <div key={item.title} className="sd-card sd-card--pad space-y-2">
                <span
                  className={`inline-block size-3.5 rounded-full border-2 ${
                    item.state === "now"
                      ? "border-[var(--ember-500)] bg-[var(--ember-100)]"
                      : item.state === "next"
                        ? "border-dashed border-[var(--stone-300)] bg-white"
                        : "border-[var(--glacier-500)] bg-[var(--glacier-500)]"
                  }`}
                />
                {item.date.startsWith("[") ? (
                  <span className="sd-placeholder block w-fit">{item.date}</span>
                ) : (
                  <bdi
                    dir="ltr"
                    className="sd-mono block text-xs font-bold text-[var(--ember-600)]"
                  >
                    {item.date}
                  </bdi>
                )}
                <b className="block text-sm text-[var(--navy-900)]">
                  {item.title}
                </b>
                <p className="text-xs leading-relaxed text-[var(--ink-500)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verify Us Yourself 6-Check Checklist */}
      <section id="verify" className="sd-section sd-section--sunk scroll-mt-24">
        <div className="sd-container grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <span className="sd-eyebrow">{copy.verify.eyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.verify.title}</h2>
            <p className="sd-lead">{copy.verify.subtitle}</p>
            <div className="sd-card sd-card--pad space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[var(--navy-900)]">
                <span>{copy.verify.progressLabel}</span>
                <span className="sd-mono text-[var(--blue-600)]">
                  <bdi dir="ltr">{copy.verify.checks.length}</bdi>{" "}
                  {copy.verify.progressCountLabel}
                </span>
              </div>
              <p className="sd-xs sd-muted">{copy.verify.progressHint}</p>
            </div>
            <div className="flex justify-center pt-2">
              <Image
                src="/images/3d/expedition-compass.png"
                alt=""
                width={220}
                height={220}
                unoptimized
                className="art-3d-float art-3d-cutout size-48"
              />
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {copy.verify.checks.map((chk, idx) => (
              <label
                key={chk.title}
                className="sd-card sd-card--pad flex cursor-pointer items-start justify-between gap-4 transition hover:border-[var(--glacier-500)]"
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    defaultChecked={idx < 2}
                    className="mt-1 size-4 shrink-0 accent-[var(--navy-900)]"
                  />
                  <div>
                    <b className="block text-sm text-[var(--navy-900)]">
                      {chk.title}
                    </b>
                    <span className="mt-0.5 block text-xs leading-relaxed text-[var(--ink-500)]">
                      {chk.desc}
                    </span>
                  </div>
                </div>
                <Badge variant="outline" className="shrink-0">
                  {chk.domainLabel}
                </Badge>
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="sd-container pt-6">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--navy-900)] text-white shadow-xl">
          <Image
            src="/himalayan-trekking-panorama.png"
            alt={copy.office.finalCtaAlt}
            fill
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="relative z-10 max-w-2xl space-y-5 p-8 sm:p-14">
            <span className="sd-eyebrow">{copy.finalCta.eyebrow}</span>
            <h2 className="sd-h1 text-white">{copy.finalCta.title}</h2>
            <p className="sd-lead text-white/85">{copy.finalCta.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  isHe
                    ? "שלום שלום טרקס! אשמח לאמת פרטים לפני בחירת מסלול."
                    : "Shalom Treks! I have a question about credentials and booking.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="sd-btn sd-btn--ember sd-btn--lg"
              >
                {copy.finalCta.btnWhatsApp}
              </a>
              <Link
                href={`/${validLocale}/impact`}
                className="sd-btn sd-btn--glass sd-btn--lg"
              >
                <span>{copy.finalCta.btnImpact}</span>
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
