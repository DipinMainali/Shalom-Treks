"use client";

import { useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { TrustPagesCopy } from "@/features/content/trust-pages-copy";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Check,
  HeartPulse,
  Info,
  Lock,
  MessageSquare,
  Mountain,
  PhoneCall,
  Plane,
  Radio,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react";

interface SafetyCenterClientProps {
  locale: Locale;
  copy: TrustPagesCopy["safety"];
  badges: TrustPagesCopy["badges"];
}

const BDI_TOKEN_RE =
  /((?:~?\+?\$[\d,]+(?:[–-]~?\$?[\d,]+)?)|NPR\s[\d,]+|\d[\d,.]*(?:[–-]\d[\d,.]*)?\s?(?:m|kg)\b|SpO₂|Lake Louise|e-TIMS|ACAP|TIMS)/g;

function renderBdiText(text: string) {
  const parts = text.split(BDI_TOKEN_RE);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <bdi key={`${idx}-${part}`} dir="ltr">
        {part}
      </bdi>
    ) : (
      part
    ),
  );
}

export function SafetyCenterClient({
  locale,
  copy,
  badges,
}: SafetyCenterClientProps) {
  const [checkedIns, setCheckedIns] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const item of copy.kitInsurance.insChecks) {
      initial[item.id] = item.defaultChecked;
    }
    return initial;
  });

  const toggleInsuranceCheck = (id: string) => {
    setCheckedIns((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const rescueIcons = [
    Users,
    Radio,
    PhoneCall,
    Plane,
    HeartPulse,
    ShieldCheck,
    MessageSquare,
  ];

  const kitIcons = [Activity, Radio, Shield, HeartPulse, Mountain];

  return (
    <div className="space-y-16 pb-16">
      {/* Quick Jump Dock */}
      <div className="sd-container relative z-10 -mt-7">
        <nav
          aria-label={copy.navAriaLabel}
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
        </nav>
      </div>

      {/* 01 · 3-Tier AMS Symptoms Ladder */}
      <section id="ams-ladder" className="sd-container scroll-mt-24 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="sd-eyebrow">{copy.ams.eyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.ams.title}</h2>
            <p className="sd-lead">{copy.ams.subtitle}</p>
          </div>
          <Badge variant="pend">{copy.ams.disclaimerBadge}</Badge>
        </div>

        <div className="space-y-5">
          {copy.ams.tiers.map((tier) => {
            const boxTone =
              tier.tone === "mild"
                ? "border-[var(--ok-bd)] border-s-8 border-s-[var(--glacier-500)] bg-[var(--glacier-100)]"
                : tier.tone === "mod"
                  ? "border-[var(--warn-bd)] border-s-8 border-s-[var(--ember-500)] bg-[var(--ember-100)]"
                  : "border-[var(--err-bd)] border-s-8 border-s-[var(--err-fg)] bg-[var(--err-bg)]";

            const labelTone =
              tier.tone === "mild"
                ? "text-[var(--blue-600)]"
                : tier.tone === "mod"
                  ? "text-[var(--ember-600)]"
                  : "text-[var(--err-fg)]";

            return (
              <article
                key={tier.level}
                className={`grid grid-cols-1 gap-6 rounded-3xl border p-6 shadow-sm lg:grid-cols-12 lg:p-7 ${boxTone}`}
              >
                <div className="space-y-2.5 lg:col-span-3">
                  <span
                    className={`sd-mono block text-xs font-bold uppercase tracking-wider ${labelTone}`}
                  >
                    {tier.level}
                  </span>
                  <h3 className="sd-h3 text-[var(--navy-900)]">{tier.title}</h3>
                  <div>
                    <Badge
                      variant={
                        tier.tone === "mild"
                          ? "ok"
                          : tier.tone === "mod"
                            ? "warn"
                            : "err"
                      }
                    >
                      <bdi dir="ltr">{tier.badge}</bdi>
                    </Badge>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--ink-700)]">
                    {renderBdiText(tier.context)}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <div
                    className={`mb-2.5 text-[11px] font-extrabold uppercase tracking-wider ${labelTone}`}
                  >
                    {tier.symptomsHeading}
                  </div>
                  {tier.subgroups && tier.subgroups.length > 0 ? (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {tier.subgroups.map((sg) => (
                        <div
                          key={sg.title}
                          className="rounded-xl border border-[var(--err-bd)] bg-white/80 p-3.5"
                        >
                          <b className="mb-1.5 block text-xs font-bold text-[var(--err-fg)]">
                            {sg.title}
                          </b>
                          <ul className="list-disc space-y-1 ps-4 text-xs text-[var(--ink-900)]">
                            {sg.items.map((it) => (
                              <li key={it}>{it}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="list-disc space-y-1.5 ps-5 text-sm text-[var(--ink-900)]">
                      {tier.symptoms.map((sym) => (
                        <li key={sym}>{sym}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-white p-5 lg:col-span-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      {tier.tone === "mild" ? (
                        <ShieldCheck className="size-4 text-[var(--blue-600)]" />
                      ) : tier.tone === "mod" ? (
                        <AlertTriangle className="size-4 text-[var(--ember-600)]" />
                      ) : (
                        <ShieldAlert className="size-4 text-[var(--err-fg)]" />
                      )}
                      <b className="text-sm font-bold text-[var(--navy-900)]">
                        {tier.actionTitle}
                      </b>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--ink-500)]">
                      {renderBdiText(tier.actionDesc)}
                    </p>
                  </div>
                  <div
                    className={`sd-mono mt-4 border-t border-dashed border-[var(--line)] pt-2.5 text-[11px] font-bold ${labelTone}`}
                  >
                    {tier.rule}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 02 · Acclimatisation Golden Rule Inline SVG Chart */}
      <section id="golden-rule" className="sd-section sd-section--sunk scroll-mt-24">
        <div className="sd-container space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="sd-eyebrow">{copy.chart.eyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.chart.title}</h2>
            <p className="sd-lead">{copy.chart.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
            <div className="sd-card sd-card--pad-lg lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <b className="sd-h4 text-[var(--navy-900)]">
                    {copy.chart.cardTitle}
                  </b>
                  <p className="sd-xs sd-muted">{copy.chart.cardSub}</p>
                </div>
                <Badge variant="ok">
                  <bdi dir="ltr">{copy.chart.cardBadge}</bdi>
                </Badge>
              </div>

              <div dir="ltr" className="w-full overflow-x-auto">
                <svg
                  viewBox="0 0 760 375"
                  className="block min-w-[540px] w-full"
                  role="img"
                  aria-label={copy.chartAriaLabel}
                >
                  <defs>
                    <linearGradient id="t2AltFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4fc3e0" stopOpacity="0.30" />
                      <stop offset="100%" stopColor="#e6f7fc" stopOpacity="0.04" />
                    </linearGradient>
                  </defs>

                  <rect x="148" y="32" width="52" height="294" rx="6" fill="#e6f7fc" />
                  <rect x="356" y="32" width="52" height="294" rx="6" fill="#e6f7fc" />
                  <rect
                    x="668"
                    y="32"
                    width="52"
                    height="294"
                    rx="6"
                    fill="#fde8e1"
                    fillOpacity="0.6"
                    stroke="#f08566"
                    strokeDasharray="4 4"
                  />

                  <text x="174" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#24476b">
                    REST DAY
                  </text>
                  <text x="382" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#24476b">
                    REST DAY
                  </text>
                  <text x="694" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#c94a2a">
                    BUFFER
                  </text>

                  <g stroke="#e3e7ee" strokeWidth="1">
                    <line x1="58" y1="58" x2="734" y2="58" />
                    <line x1="58" y1="101" x2="734" y2="101" />
                    <line x1="58" y1="144" x2="734" y2="144" />
                    <line x1="58" y1="188" x2="734" y2="188" />
                    <line x1="58" y1="231" x2="734" y2="231" />
                    <line x1="58" y1="317" x2="734" y2="317" />
                  </g>

                  <line
                    x1="58"
                    y1="274"
                    x2="734"
                    y2="274"
                    stroke="#e8603c"
                    strokeWidth="1.6"
                    strokeDasharray="6 5"
                  />
                  <rect x="260" y="254" width="212" height="17" rx="4" fill="#fde8e1" />
                  <text x="366" y="266" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#c94a2a">
                    3,000 m · GOLDEN RULE STARTS
                  </text>

                  <g fontSize="10.5" fill="#5d6878" textAnchor="end">
                    <text x="50" y="61">5,500</text>
                    <text x="50" y="104">5,000</text>
                    <text x="50" y="147">4,500</text>
                    <text x="50" y="191">4,000</text>
                    <text x="50" y="234">3,500</text>
                    <text x="50" y="277" fill="#c94a2a" fontWeight="700">3,000</text>
                    <text x="50" y="320">2,500</text>
                  </g>

                  <path
                    d="M58,308 L110,236 L162,236 L214,200 L266,194 L318,152 L370,152 L422,109 L474,87 L526,167 L578,236 L630,286 L682,286 L734,326 L58,326 Z"
                    fill="url(#t2AltFill)"
                  />

                  <polyline
                    points="162,236 174,198 186,236"
                    fill="none"
                    stroke="#e8603c"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                  <polyline
                    points="370,152 382,94 394,152"
                    fill="none"
                    stroke="#e8603c"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                  <polyline
                    points="474,87 492,70 500,87 510,46 526,167"
                    fill="none"
                    stroke="#e8603c"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />

                  <circle cx="174" cy="198" r="3.5" fill="#e8603c" />
                  <text x="174" y="189" textAnchor="middle" fontSize="9" fill="#c94a2a">3,880 m</text>
                  <circle cx="382" cy="94" r="3.5" fill="#e8603c" />
                  <text x="382" y="84" textAnchor="middle" fontSize="9" fill="#c94a2a">5,083 m</text>
                  <circle cx="510" cy="46" r="4" fill="#e8603c" />
                  <text x="526" y="44" fontSize="9.5" fontWeight="700" fill="#c94a2a">
                    Kala Patthar 5,644 m
                  </text>
                  <circle cx="492" cy="70" r="3.2" fill="#c2416b" />
                  <text x="454" y="65" textAnchor="end" fontSize="9" fill="#a3304f">
                    EBC 5,364 m
                  </text>

                  <polyline
                    points="58,308 110,236 162,236 214,200 266,194 318,152 370,152 422,109 474,87 526,167 578,236 630,286 682,286"
                    fill="none"
                    stroke="#0b1628"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />

                  <rect x="266" y="128" width="66" height="19" rx="5" fill="#0b1628" />
                  <text x="299" y="141" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7fd6ec">
                    +480 m ✓
                  </text>

                  <g fill="#ffffff" stroke="#0b1628" strokeWidth="2.5">
                    <circle cx="58" cy="308" r="4.5" />
                    <circle cx="110" cy="236" r="4.5" />
                    <circle cx="162" cy="236" r="4.5" fill="#4fc3e0" />
                    <circle cx="214" cy="200" r="4.5" />
                    <circle cx="266" cy="194" r="4.5" />
                    <circle cx="318" cy="152" r="4.5" />
                    <circle cx="370" cy="152" r="4.5" fill="#4fc3e0" />
                    <circle cx="422" cy="109" r="4.5" />
                    <circle cx="474" cy="87" r="4.5" />
                    <circle cx="526" cy="167" r="4.5" />
                    <circle cx="578" cy="236" r="4.5" />
                    <circle cx="630" cy="286" r="4.5" />
                    <circle cx="682" cy="286" r="4.5" fill="#e8603c" stroke="#c94a2a" />
                  </g>

                  <g fontSize="9.5" fontWeight="600" fill="#34404f" textAnchor="middle">
                    <text x="136" y="254">Namche</text>
                    <text x="214" y="218">Teng.</text>
                    <text x="268" y="213">Pang.</text>
                    <text x="344" y="170">Dingboche</text>
                    <text x="432" y="119" textAnchor="start">Lobuche</text>
                    <text x="540" y="172" textAnchor="start">Pheriche</text>
                    <text x="630" y="308">Lukla</text>
                  </g>

                  <line x1="58" y1="326" x2="734" y2="326" stroke="#d6cfc4" strokeWidth="1.2" />
                  <g fontSize="10" fill="#5d6878" textAnchor="middle">
                    <text x="58" y="346">D1</text>
                    <text x="110" y="346">D2</text>
                    <text x="162" y="346">D3</text>
                    <text x="214" y="346">D4</text>
                    <text x="266" y="346">D5</text>
                    <text x="318" y="346">D6</text>
                    <text x="370" y="346">D7</text>
                    <text x="422" y="346">D8</text>
                    <text x="474" y="346">D9</text>
                    <text x="526" y="346">D10</text>
                    <text x="578" y="346">D11</text>
                    <text x="630" y="346">D12</text>
                    <text x="682" y="346">D13</text>
                    <text x="728" y="346">D14</text>
                  </g>
                </svg>
              </div>

              <p className="mt-2 text-xs text-[var(--ink-500)]">
                {renderBdiText(copy.chart.note)}
              </p>

              <div className="mt-4 flex flex-wrap gap-4 border-t border-dashed border-[var(--line)] pt-3 text-xs text-[var(--ink-500)]">
                {copy.chart.legend.map((item) => (
                  <span key={item.label} className="inline-flex items-center gap-2">
                    {item.kind === "line" && (
                      <span className="inline-block h-0.5 w-4 bg-[var(--navy-900)]" />
                    )}
                    {item.kind === "dash" && (
                      <span className="inline-block h-0 w-4 border-t-2 border-dashed border-[var(--ember-500)]" />
                    )}
                    {item.kind === "rest" && (
                      <span className="inline-block h-3 w-3.5 rounded-sm border border-[var(--glacier-400)] bg-[var(--glacier-100)]" />
                    )}
                    {item.kind === "buffer" && (
                      <span className="inline-block h-0.5 w-4 bg-[var(--ember-400)]" />
                    )}
                    <span>{item.label}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              {copy.chart.rules.map((r) => (
                <div key={r.num} className="sd-card sd-card--pad flex items-start gap-4">
                  <span
                    className={`sd-mono flex size-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                      r.ember
                        ? "bg-[var(--ember-100)] text-[var(--ember-600)]"
                        : "bg-[var(--glacier-100)] text-[var(--blue-600)]"
                    }`}
                  >
                    <bdi dir="ltr">{r.num}</bdi>
                  </span>
                  <div className="space-y-1">
                    <b className="text-sm font-bold text-[var(--navy-900)]">
                      {renderBdiText(r.title)}
                    </b>
                    <p className="text-xs leading-relaxed text-[var(--ink-500)]">
                      {renderBdiText(r.text)}
                    </p>
                  </div>
                </div>
              ))}

              <div className="sd-card sd-card--tint sd-card--pad space-y-2.5">
                <span className="sd-mono text-[11px] font-bold uppercase tracking-wider text-[var(--blue-600)]">
                  {copy.chart.highPointsTitle}
                </span>
                {copy.chart.highPoints.map((hp) => (
                  <div
                    key={hp.label}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="text-[var(--ink-700)]">{hp.label}</span>
                    <b className="sd-mono font-bold text-[var(--navy-900)]">
                      <bdi dir="ltr">{hp.alt}</bdi>
                    </b>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · Daily SpO₂ & Lake Louise Routine */}
      <section id="spo2-routine" className="sd-container scroll-mt-24">
        <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-2">
              <span className="sd-eyebrow">{copy.spo2.eyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">{copy.spo2.title}</h2>
              <p className="sd-lead">{copy.spo2.subtitle}</p>
            </div>

            <div className="space-y-3">
              {copy.spo2.steps.map((st) => (
                <div
                  key={st.num}
                  className={`flex items-start gap-3.5 rounded-2xl border p-4 ${
                    st.proposed
                      ? "border-[var(--ok-bd)] bg-[var(--glacier-100)]"
                      : "border-[var(--line)] bg-[var(--snow)]"
                  }`}
                >
                  <span
                    className={`sd-mono flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                      st.proposed ? "bg-[var(--blue-600)]" : "bg-[var(--navy-900)]"
                    }`}
                  >
                    <bdi dir="ltr">{st.num}</bdi>
                  </span>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <b className="text-sm text-[var(--navy-900)]">{st.title}</b>
                      {st.proposed && (
                        <span className="sd-proposed-flag">{badges.proposed}</span>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--ink-500)]">
                      {st.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="sd-card overflow-hidden lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[var(--navy-900)] px-6 py-4 text-white">
              <div>
                <b className="block text-sm font-bold">{copy.spo2.logTitle}</b>
                <span className="text-xs text-white/70">{copy.spo2.logSub}</span>
              </div>
              <Badge variant="sample">{copy.spo2.logBadge}</Badge>
            </div>

            <div className="overflow-x-auto">
              <table className="sd-table">
                <thead>
                  <tr>
                    {copy.spo2.columns.map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {copy.spo2.rows.map((row) => (
                    <tr key={row.day}>
                      <td className="font-semibold text-[var(--navy-900)]">
                        {row.day}
                      </td>
                      <td className="sd-mono text-xs">
                        <bdi dir="ltr">{row.alt}</bdi>
                      </td>
                      <td className="sd-mono font-bold text-[var(--navy-900)]">
                        <bdi dir="ltr">{row.spo2}</bdi>
                      </td>
                      <td className="sd-mono text-xs">
                        <bdi dir="ltr">{row.pulse}</bdi>
                      </td>
                      <td className="sd-mono">
                        <bdi dir="ltr">{row.lls}</bdi>
                      </td>
                      <td>
                        <Badge variant={row.tone}>{row.decision}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-t border-[var(--line)] bg-[var(--snow)] px-6 py-3.5 text-xs leading-relaxed text-[var(--ink-500)]">
              {copy.spo2.footnote}
            </div>
          </div>
        </div>
      </section>

      {/* 04 · 7-Step Emergency Rescue Chain */}
      <section
        id="rescue-chain"
        className="sd-section sd-section--dark scroll-mt-24"
      >
        <div className="sd-container space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="sd-eyebrow">{copy.rescue.eyebrow}</span>
            <h2 className="sd-h2 text-white">{copy.rescue.title}</h2>
            <p className="sd-lead">{copy.rescue.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.rescue.steps.slice(0, 4).map((st, idx) => {
              const Icon = rescueIcons[idx % rescueIcons.length];
              return (
                <article
                  key={st.num}
                  className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/5 p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--glacier-500)]/15 text-[var(--glacier-400)]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <bdi
                      dir="ltr"
                      className="sd-mono text-xs font-bold text-[var(--ember-400)]"
                    >
                      {st.num}
                    </bdi>
                  </div>
                  <h3 className="sd-h4 text-white">{st.title}</h3>
                  <p className="text-xs leading-relaxed text-white/75">
                    {st.text}
                  </p>
                  <div className="mt-auto border-t border-dashed border-white/15 pt-2.5 text-xs text-[var(--glacier-400)]">
                    {st.backup}{" "}
                    {st.placeholder && (
                      <span className="sd-placeholder ms-1">
                        {badges.toSupply}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="flex items-center justify-end gap-3 text-xs font-bold text-[var(--glacier-400)]">
            <span className="h-0.5 max-w-md flex-1 border-t-2 border-dashed border-[var(--glacier-400)]/40" />
            <span className="sd-mono uppercase tracking-wider">
              {copy.rescue.turnLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {copy.rescue.steps.slice(4).map((st, idx) => {
              const Icon = rescueIcons[(idx + 4) % rescueIcons.length];
              return (
                <article
                  key={st.num}
                  className={`flex flex-col gap-3 rounded-2xl border p-5 ${
                    st.isFinal
                      ? "border-[var(--glacier-400)]/50 bg-[var(--glacier-500)]/15"
                      : "border-white/15 bg-white/5"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex size-10 items-center justify-center rounded-xl ${
                        st.isFinal
                          ? "bg-[var(--glacier-500)] text-[var(--navy-900)]"
                          : "bg-[var(--glacier-500)]/15 text-[var(--glacier-400)]"
                      }`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <bdi
                      dir="ltr"
                      className={`sd-mono text-xs font-bold ${
                        st.isFinal
                          ? "text-[var(--glacier-400)]"
                          : "text-[var(--ember-400)]"
                      }`}
                    >
                      {st.num}
                    </bdi>
                  </div>
                  <h3 className="sd-h4 text-white">{st.title}</h3>
                  <p className="text-xs leading-relaxed text-white/75">
                    {st.text}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-dashed border-white/15 pt-2.5 text-xs text-[var(--glacier-400)]">
                    {st.proposed && (
                      <span className="sd-proposed-flag text-[10px]">
                        {badges.proposed}
                      </span>
                    )}
                    <span>{st.backup}</span>
                    {st.placeholder && (
                      <span className="sd-placeholder">{badges.toSupply}</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/5 px-6 py-4">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 size-5 shrink-0 text-[var(--ember-400)]" />
              <p className="max-w-3xl text-xs leading-relaxed text-white/85 sm:text-sm">
                <strong>{copy.rescue.weatherRuleTitle}</strong>{" "}
                {copy.rescue.weatherRuleText}
              </p>
            </div>
            <Badge variant="navy">{copy.rescue.weatherRuleBadge}</Badge>
          </div>
        </div>
      </section>

      {/* 05 · First-Aid Kit & Interactive Insurance Checklist */}
      <section id="insurance" className="sd-container scroll-mt-24 space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="sd-eyebrow">{copy.kitInsurance.eyebrow}</span>
          <h2 className="sd-h2 text-[var(--navy-900)]">
            {copy.kitInsurance.title}
          </h2>
          <p className="sd-lead">{copy.kitInsurance.subtitle}</p>
        </div>

        <div className="sd-grid sd-g-2">
          {/* Kit Card */}
          <div className="sd-card sd-card--pad-lg flex flex-col gap-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="sd-h3 text-[var(--navy-900)]">
                  {copy.kitInsurance.kitTitle}
                </h3>
                <p className="sd-xs sd-muted">{copy.kitInsurance.kitSub}</p>
              </div>
              <Badge variant="ok">{copy.kitInsurance.kitBadge}</Badge>
            </div>

            <div className="space-y-2.5">
              {copy.kitInsurance.kitRows.map((row, idx) => {
                const Icon = kitIcons[idx % kitIcons.length];
                return (
                  <div
                    key={row.title}
                    className="flex items-start justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--snow)] p-3.5"
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[var(--glacier-100)] text-[var(--blue-600)]">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div>
                        <b className="block text-xs font-bold text-[var(--navy-900)]">
                          {row.title}
                        </b>
                        <span className="text-xs text-[var(--ink-500)]">
                          {row.desc}
                        </span>
                      </div>
                    </div>
                    <Badge variant={row.tone} className="shrink-0">
                      {row.badge}
                    </Badge>
                  </div>
                );
              })}
            </div>

            <div className="mt-auto flex items-start gap-3 rounded-xl border border-[var(--warn-bd)] bg-[var(--ember-100)] p-4 text-xs leading-relaxed text-[var(--ink-900)]">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-[var(--ember-600)]" />
              <div>
                <strong>{copy.kitInsurance.medDisclaimerTitle}</strong>{" "}
                {copy.kitInsurance.medDisclaimerText}
              </div>
            </div>
          </div>

          {/* Interactive Insurance Checklist */}
          <div className="sd-card sd-card--pad-lg flex flex-col gap-5 border-t-4 border-t-[var(--navy-900)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="sd-h3 text-[var(--navy-900)]">
                  {copy.kitInsurance.insTitle}
                </h3>
                <p className="sd-xs sd-muted mt-1">
                  {copy.kitInsurance.insPartnerLabel}{" "}
                  <span className="sd-placeholder">
                    {badges.partnerToSupply}
                  </span>
                </p>
              </div>
              <Badge variant="warn">{copy.kitInsurance.insBadge}</Badge>
            </div>

            <div className="space-y-2.5">
              {copy.kitInsurance.insChecks.map((item) => {
                const isOn = !!checkedIns[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleInsuranceCheck(item.id)}
                    className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-start transition ${
                      isOn
                        ? "border-[var(--ok-bd)] bg-[var(--glacier-100)]/60"
                        : "border-[var(--line)] bg-white hover:border-[var(--navy-900)]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border ${
                        isOn
                          ? "border-[var(--navy-900)] bg-[var(--navy-900)] text-white"
                          : "border-[var(--stone-300)] bg-white"
                      }`}
                    >
                      {isOn && <Check className="size-3.5" />}
                    </span>
                    <div>
                      <b className="block text-xs font-bold text-[var(--navy-900)]">
                        {renderBdiText(item.title)}
                      </b>
                      <span className="mt-0.5 block text-xs leading-relaxed text-[var(--ink-500)]">
                        {renderBdiText(item.desc)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-auto border-t border-dashed border-[var(--line)] pt-3 text-xs text-[var(--ink-500)]">
              {copy.kitInsurance.insFooterNote}
            </div>
          </div>
        </div>
      </section>

      {/* 06 · Lukla Protocol & Solo / Women's Safety */}
      <section id="lukla-solo" className="sd-section sd-section--sunk scroll-mt-24">
        <div className="sd-container">
          <div className="sd-grid sd-g-2">
            {/* Lukla Protocol */}
            <div className="sd-card sd-card--pad-lg flex flex-col gap-5">
              <div className="space-y-2">
                <span className="sd-eyebrow">{copy.luklaSolo.luklaEyebrow}</span>
                <h3 className="sd-h3 text-[var(--navy-900)]">
                  {copy.luklaSolo.luklaTitle}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--ink-500)]">
                  {copy.luklaSolo.luklaSub}
                </p>
              </div>

              <div className="sd-timeline">
                {copy.luklaSolo.luklaSteps.map((st, idx) => (
                  <div
                    key={st.title}
                    className={`sd-tl-item ${
                      idx === 0 ? "is-done" : idx === 1 ? "is-now" : ""
                    }`}
                  >
                    <span className="sd-tl-item__dot" />
                    <b className="text-sm text-[var(--navy-900)]">{st.title}</b>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-500)]">
                      {st.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-auto rounded-xl border border-[var(--ok-bd)] bg-[var(--glacier-100)] p-4 text-xs leading-relaxed text-[var(--navy-900)]">
                {copy.luklaSolo.luklaTip}
              </div>
            </div>

            {/* Solo & Women's Safety */}
            <div className="sd-card sd-card--pad-lg flex flex-col gap-5">
              <div className="space-y-2">
                <span className="sd-eyebrow">{copy.luklaSolo.soloEyebrow}</span>
                <h3 className="sd-h3 text-[var(--navy-900)]">
                  {copy.luklaSolo.soloTitle}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--ink-500)]">
                  {copy.luklaSolo.soloSub}
                </p>
              </div>

              <div className="divide-y divide-dashed divide-[var(--line)]">
                {copy.luklaSolo.soloItems.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--rhodo-100)] text-[var(--rhodo-600)]">
                      <Lock className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <b className="text-sm text-[var(--navy-900)]">
                          {item.title}
                        </b>
                        {item.proposed && (
                          <span className="sd-proposed-flag">
                            {badges.proposed}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-500)]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07 · Safety FAQ (No Email Wall) */}
      <section id="safety-faq" className="sd-section sd-section--stone scroll-mt-24">
        <div className="sd-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="sd-eyebrow">{copy.faq.eyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">{copy.faq.title}</h2>
              <p className="sd-lead">{copy.faq.subtitle}</p>
            </div>
            <Badge variant="verified">{copy.faq.badge}</Badge>
          </div>

          <div className="sd-grid sd-g-2">
            {copy.faq.items.map((item) => (
              <article key={item.q} className="sd-card sd-card--pad space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="sd-mono text-xs font-bold text-[var(--blue-600)]">
                    {item.tag}
                  </span>
                  {item.proposedRef && (
                    <span className="sd-proposed-flag">{badges.proposed}</span>
                  )}
                </div>
                <h3 className="sd-h4 text-[var(--navy-900)]">{item.q}</h3>
                <p className="text-xs leading-relaxed text-[var(--ink-700)] sm:text-sm">
                  {renderBdiText(item.a)}
                </p>
              </article>
            ))}
          </div>

          <div className="sd-card sd-card--pad-lg flex flex-wrap items-center justify-between gap-6 border-0 bg-[var(--navy-900)] text-white">
            <div className="space-y-1.5">
              <h3 className="sd-h3 text-white">{copy.faq.ctaTitle}</h3>
              <p className="text-xs text-white/75 sm:text-sm">
                {copy.faq.ctaSub}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={`/${locale}/contact`} className="sd-btn sd-btn--ember">
                {copy.faq.ctaWa}
              </Link>
              <Link
                href={`/${locale}/guides#guides-directory`}
                className="sd-btn sd-btn--glass"
              >
                <span>{copy.faq.ctaGuides}</span>
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
