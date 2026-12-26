"use client";

import { useMemo, useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { AdminCopy } from "@/features/admin/admin-copy";
import {
  evaluateSeoHealth,
  getSiteBaseUrl,
  routeKeyToPublicPath,
  validateStructuredDataJson,
  type SeoEntityType,
} from "@/features/admin-seo/seo-scoring";
import {
  deleteSeoMetadataAction,
  upsertSeoMetadataAction,
} from "@/features/admin-seo/actions";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  ExternalLink,
  Eye,
  EyeOff,
  Globe2,
  Plus,
  Save,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";

export interface SerializedSeoRecord {
  id: string;
  routeKey: string;
  entityType: SeoEntityType;
  entitySlug: string | null;
  metaTitleEn: string;
  metaTitleHe: string;
  metaDescriptionEn: string;
  metaDescriptionHe: string;
  ogTitleEn: string | null;
  ogTitleHe: string | null;
  ogDescriptionEn: string | null;
  ogDescriptionHe: string | null;
  ogImageUrl: string | null;
  canonicalUrl: string | null;
  keywords: string | null;
  robotsIndex: boolean;
  robotsFollow: boolean;
  structuredDataJson: string | null;
  updatedAt: string;
}

export interface UnconfiguredEntityOption {
  routeKey: string;
  entityType: SeoEntityType;
  entitySlug: string;
  labelEn: string;
  labelHe: string;
  defaultTitleEn: string;
  defaultTitleHe: string;
  defaultDescEn: string;
  defaultDescHe: string;
}

interface SeoManagerClientProps {
  locale: Locale;
  copy: AdminCopy;
  canWrite: boolean;
  initialRecords: SerializedSeoRecord[];
  unconfiguredEntities: UnconfiguredEntityOption[];
}

const IMAGE_PRESETS = [
  { label: "Himalayan Panorama", url: "/himalayan-trekking-panorama.png" },
  { label: "3D Peak Diorama", url: "/images/3d/himalayan-peak-diorama.png" },
  { label: "3D Expedition Compass", url: "/images/3d/expedition-compass.png" },
  { label: "3D Trek Pack Kit", url: "/images/3d/trek-pack-gear.png" },
  { label: "3D Portal Pass", url: "/images/3d/alpine-portal-pass.png" },
  { label: "3D Command Globe", url: "/images/3d/ops-command-globe.png" },
];

interface FormState {
  routeKey: string;
  entityType: SeoEntityType;
  entitySlug: string;
  metaTitleEn: string;
  metaTitleHe: string;
  metaDescriptionEn: string;
  metaDescriptionHe: string;
  ogTitleEn: string;
  ogTitleHe: string;
  ogDescriptionEn: string;
  ogDescriptionHe: string;
  ogImageUrl: string;
  canonicalUrl: string;
  keywords: string;
  robotsIndex: boolean;
  robotsFollow: boolean;
  structuredDataJson: string;
}

function recordToForm(record: SerializedSeoRecord): FormState {
  return {
    routeKey: record.routeKey,
    entityType: record.entityType,
    entitySlug: record.entitySlug || "",
    metaTitleEn: record.metaTitleEn,
    metaTitleHe: record.metaTitleHe,
    metaDescriptionEn: record.metaDescriptionEn,
    metaDescriptionHe: record.metaDescriptionHe,
    ogTitleEn: record.ogTitleEn || "",
    ogTitleHe: record.ogTitleHe || "",
    ogDescriptionEn: record.ogDescriptionEn || "",
    ogDescriptionHe: record.ogDescriptionHe || "",
    ogImageUrl: record.ogImageUrl || "",
    canonicalUrl: record.canonicalUrl || "",
    keywords: record.keywords || "",
    robotsIndex: record.robotsIndex,
    robotsFollow: record.robotsFollow,
    structuredDataJson: record.structuredDataJson || "",
  };
}

function emptyForm(): FormState {
  return {
    routeKey: "",
    entityType: "STATIC_PAGE",
    entitySlug: "",
    metaTitleEn: "",
    metaTitleHe: "",
    metaDescriptionEn: "",
    metaDescriptionHe: "",
    ogTitleEn: "",
    ogTitleHe: "",
    ogDescriptionEn: "",
    ogDescriptionHe: "",
    ogImageUrl: "/himalayan-trekking-panorama.png",
    canonicalUrl: "",
    keywords: "",
    robotsIndex: true,
    robotsFollow: true,
    structuredDataJson: "",
  };
}

export function SeoManagerClient({
  locale,
  copy,
  canWrite,
  initialRecords,
  unconfiguredEntities,
}: SeoManagerClientProps) {
  const isHe = locale === "he";
  const [records, setRecords] = useState<SerializedSeoRecord[]>(initialRecords);
  const [filterType, setFilterType] = useState<"ALL" | SeoEntityType>("ALL");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"en" | "he" | "tech">(
    isHe ? "he" : "en",
  );
  const [previewLocale, setPreviewLocale] = useState<"en" | "he">(locale);
  const [isNewMode, setIsNewMode] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string>(
    initialRecords[0]?.routeKey || "",
  );
  const [form, setForm] = useState<FormState>(
    initialRecords[0] ? recordToForm(initialRecords[0]) : emptyForm(),
  );
  const [feedback, setFeedback] = useState<{
    tone: "ok" | "err";
    text: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const summary = useMemo(() => {
    if (records.length === 0) {
      return {
        avgScore: 0,
        indexed: 0,
        noIndex: 0,
        attention: 0,
      };
    }
    let scoreSum = 0;
    let indexed = 0;
    let attention = 0;
    for (const r of records) {
      if (r.robotsIndex) indexed += 1;
      const health = evaluateSeoHealth(r);
      scoreSum += health.score;
      if (health.status !== "OPTIMAL") attention += 1;
    }
    return {
      avgScore: Math.round(scoreSum / records.length),
      indexed,
      noIndex: records.length - indexed,
      attention,
    };
  }, [records]);

  const filteredRecords = useMemo(() => {
    const q = search.trim().toLowerCase();
    return records.filter((rec) => {
      if (filterType !== "ALL" && rec.entityType !== filterType) return false;
      if (!q) return true;
      return (
        rec.routeKey.toLowerCase().includes(q) ||
        rec.metaTitleEn.toLowerCase().includes(q) ||
        rec.metaTitleHe.toLowerCase().includes(q)
      );
    });
  }, [filterType, records, search]);

  const availableUnconfigured = useMemo(() => {
    const existingKeys = new Set(records.map((r) => r.routeKey));
    return unconfiguredEntities.filter((e) => !existingKeys.has(e.routeKey));
  }, [records, unconfiguredEntities]);

  const liveHealth = useMemo(() => evaluateSeoHealth(form), [form]);
  const jsonCheck = useMemo(
    () => validateStructuredDataJson(form.structuredDataJson),
    [form.structuredDataJson],
  );

  const selectRecord = (record: SerializedSeoRecord) => {
    setIsNewMode(false);
    setSelectedKey(record.routeKey);
    setForm(recordToForm(record));
    setFeedback(null);
  };

  const startNewCustom = () => {
    setIsNewMode(true);
    setSelectedKey("__new__");
    setForm(emptyForm());
    setFeedback(null);
  };

  const startFromEntity = (entity: UnconfiguredEntityOption) => {
    setIsNewMode(true);
    setSelectedKey(entity.routeKey);
    setForm({
      ...emptyForm(),
      routeKey: entity.routeKey,
      entityType: entity.entityType,
      entitySlug: entity.entitySlug,
      metaTitleEn: `${entity.defaultTitleEn} | Shalom Treks`,
      metaTitleHe: `${entity.defaultTitleHe} | שלום טרקס`,
      metaDescriptionEn: entity.defaultDescEn.slice(0, 160),
      metaDescriptionHe: entity.defaultDescHe.slice(0, 160),
    });
    setFeedback(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canWrite) return;
    setFeedback(null);

    startTransition(async () => {
      const result = await upsertSeoMetadataAction(
        {
          routeKey: form.routeKey,
          entityType: form.entityType,
          entitySlug: form.entitySlug || null,
          metaTitleEn: form.metaTitleEn,
          metaTitleHe: form.metaTitleHe,
          metaDescriptionEn: form.metaDescriptionEn,
          metaDescriptionHe: form.metaDescriptionHe,
          ogTitleEn: form.ogTitleEn || null,
          ogTitleHe: form.ogTitleHe || null,
          ogDescriptionEn: form.ogDescriptionEn || null,
          ogDescriptionHe: form.ogDescriptionHe || null,
          ogImageUrl: form.ogImageUrl || null,
          canonicalUrl: form.canonicalUrl || null,
          keywords: form.keywords || null,
          robotsIndex: form.robotsIndex,
          robotsFollow: form.robotsFollow,
          structuredDataJson: form.structuredDataJson || null,
        },
        locale,
      );

      if (!result.success || !result.data) {
        setFeedback({
          tone: "err",
          text: result.error || copy.catalog.genericError,
        });
        return;
      }

      const savedRecord: SerializedSeoRecord = {
        id: result.data.id,
        routeKey: result.data.routeKey,
        entityType: form.entityType,
        entitySlug: form.entitySlug || null,
        metaTitleEn: form.metaTitleEn,
        metaTitleHe: form.metaTitleHe,
        metaDescriptionEn: form.metaDescriptionEn,
        metaDescriptionHe: form.metaDescriptionHe,
        ogTitleEn: form.ogTitleEn || null,
        ogTitleHe: form.ogTitleHe || null,
        ogDescriptionEn: form.ogDescriptionEn || null,
        ogDescriptionHe: form.ogDescriptionHe || null,
        ogImageUrl: form.ogImageUrl || null,
        canonicalUrl: form.canonicalUrl || null,
        keywords: form.keywords || null,
        robotsIndex: form.robotsIndex,
        robotsFollow: form.robotsFollow,
        structuredDataJson: form.structuredDataJson || null,
        updatedAt: new Date().toISOString(),
      };

      setRecords((prev) => {
        const exists = prev.some((r) => r.routeKey === savedRecord.routeKey);
        const next = exists
          ? prev.map((r) =>
              r.routeKey === savedRecord.routeKey ? savedRecord : r,
            )
          : [...prev, savedRecord];
        return next.sort((a, b) => a.routeKey.localeCompare(b.routeKey));
      });
      setIsNewMode(false);
      setSelectedKey(savedRecord.routeKey);
      setFeedback({ tone: "ok", text: copy.seo.messages.savedSuccess });
    });
  };

  const handleDelete = () => {
    if (!canWrite || isNewMode || !form.routeKey) return;
    if (!window.confirm(copy.seo.messages.confirmDelete)) return;

    setFeedback(null);
    startTransition(async () => {
      const result = await deleteSeoMetadataAction(
        { routeKey: form.routeKey },
        locale,
      );
      if (!result.success) {
        setFeedback({
          tone: "err",
          text: result.error || copy.catalog.genericError,
        });
        return;
      }

      const remaining = records.filter((r) => r.routeKey !== form.routeKey);
      setRecords(remaining);
      if (remaining[0]) {
        setSelectedKey(remaining[0].routeKey);
        setForm(recordToForm(remaining[0]));
      } else {
        setSelectedKey("");
        setForm(emptyForm());
      }
      setFeedback({ tone: "ok", text: copy.seo.messages.deletedSuccess });
    });
  };

  const baseUrl = getSiteBaseUrl();
  const previewPath = form.routeKey
    ? routeKeyToPublicPath(form.routeKey, previewLocale)
    : `/${previewLocale}`;
  const previewTitle =
    (previewLocale === "he" ? form.metaTitleHe : form.metaTitleEn) ||
    "Shalom Treks";
  const previewDesc =
    (previewLocale === "he"
      ? form.metaDescriptionHe
      : form.metaDescriptionEn) || "";
  const previewOgTitle =
    (previewLocale === "he" ? form.ogTitleHe : form.ogTitleEn) || previewTitle;
  const previewOgDesc =
    (previewLocale === "he" ? form.ogDescriptionHe : form.ogDescriptionEn) ||
    previewDesc;

  return (
    <div className="space-y-6">
      {/* Executive SEO Hero with 3D Radar Beacon */}
      <section className="admin-ops-hero p-6 sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glacier-highlight)]/35 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-[var(--glacier-highlight)]">
              <Sparkles className="size-3.5" aria-hidden="true" />
              {copy.nav.tabs.seo}
            </span>
            <div>
              <h2 className="editorial-heading text-2xl font-semibold text-white sm:text-3xl">
                {copy.seo.heading}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
                {copy.seo.subtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {canWrite && (
                <button
                  type="button"
                  onClick={startNewCustom}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--glacier)] px-4 py-2 text-xs font-bold text-[var(--navy)] shadow-lg transition hover:bg-[var(--glacier-highlight)]"
                >
                  <Plus className="size-3.5" aria-hidden="true" />
                  <span>{copy.seo.actions.newOverride}</span>
                </button>
              )}
              <Link
                href="/sitemap.xml"
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:border-[var(--glacier)]/60 hover:bg-white/18"
              >
                <ExternalLink className="size-3.5" aria-hidden="true" />
                <span>{copy.seo.actions.openSitemap}</span>
              </Link>
              <Link
                href="/robots.txt"
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:border-[var(--glacier)]/60 hover:bg-white/18"
              >
                <Globe2 className="size-3.5" aria-hidden="true" />
                <span>{copy.seo.actions.openRobots}</span>
              </Link>
            </div>
          </div>

          <div className="hidden justify-end lg:col-span-4 lg:flex">
            <div className="relative w-56">
              <Image
                src="/images/3d/seo-radar-beacon.png"
                alt={
                  isHe
                    ? "חיישן SEO תלת־ממדי"
                    : "3D Search Intelligence Crystal Beacon"
                }
                width={260}
                height={260}
                priority
                className="art-3d-float art-3d-cutout aspect-square w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SEO Health KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="admin-kpi-card space-y-2.5">
          <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
            {copy.seo.kpis.avgScore}
          </span>
          <p className="font-mono text-3xl font-black tabular-nums text-[var(--mountain-blue)]">
            {summary.avgScore}%
          </p>
          <div className="admin-kpi-meter">
            <span
              className="admin-kpi-meter__bar"
              style={{ width: `${summary.avgScore}%` }}
            />
          </div>
        </div>

        <div className="admin-kpi-card flex items-center justify-between gap-3">
          <div>
            <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
              {copy.seo.kpis.indexedPages}
            </span>
            <p className="mt-1 font-mono text-3xl font-black tabular-nums text-[var(--navy)]">
              {summary.indexed}
            </p>
          </div>
          <div className="rounded-xl bg-[var(--glacier)]/18 p-2.5 text-[var(--mountain-blue)]">
            <Eye className="size-5" aria-hidden="true" />
          </div>
        </div>

        <div className="admin-kpi-card flex items-center justify-between gap-3">
          <div>
            <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
              {copy.seo.kpis.noIndexPages}
            </span>
            <p className="mt-1 font-mono text-3xl font-black tabular-nums text-[var(--deep-ocean)]">
              {summary.noIndex}
            </p>
          </div>
          <div className="rounded-xl bg-[var(--ice-blue)] p-2.5 text-[var(--deep-ocean)]">
            <EyeOff className="size-5" aria-hidden="true" />
          </div>
        </div>

        <div className="admin-kpi-card flex items-center justify-between gap-3">
          <div>
            <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
              {copy.seo.kpis.needsAttention}
            </span>
            <p className="mt-1 font-mono text-3xl font-black tabular-nums text-[var(--mountain-blue)]">
              {summary.attention}
            </p>
          </div>
          <div className="rounded-xl bg-[var(--status-warning-bg)] p-2.5 text-[var(--status-warning-text)]">
            <AlertTriangle className="size-5" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Master-Detail Editor Grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left List */}
        <section className="surface-card flex flex-col overflow-hidden xl:col-span-4">
          <div className="border-border/70 space-y-3 border-b p-4">
            <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--cloud-white)] px-3 py-2">
              <Search className="size-4 text-[var(--secondary-text)]" aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={copy.seo.filters.searchPlaceholder}
                className="w-full bg-transparent text-xs text-[var(--navy)] outline-none placeholder:text-[var(--secondary-text)]"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(["ALL", "STATIC_PAGE", "TRIP", "DESTINATION"] as const).map(
                (type) => {
                  const active = filterType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFilterType(type)}
                      className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                        active
                          ? "bg-[var(--navy)] text-white"
                          : "border border-[var(--border)] bg-white text-[var(--navy)] hover:bg-[var(--ice-blue)]"
                      }`}
                    >
                      {type === "ALL"
                        ? copy.seo.filters.all
                        : copy.seo.filters[type]}
                    </button>
                  );
                },
              )}
            </div>
          </div>

          <div className="divide-border/60 max-h-[34rem] divide-y overflow-y-auto">
            {filteredRecords.length === 0 ? (
              <p className="text-foreground/60 p-6 text-center text-xs">
                {copy.seo.messages.noMatches}
              </p>
            ) : (
              filteredRecords.map((rec) => {
                const health = evaluateSeoHealth(rec);
                const isSelected = !isNewMode && selectedKey === rec.routeKey;
                return (
                  <button
                    key={rec.routeKey}
                    type="button"
                    onClick={() => selectRecord(rec)}
                    className={`flex w-full items-start justify-between gap-3 px-4 py-3.5 text-start transition ${
                      isSelected
                        ? "border-s-4 border-[var(--glacier)] bg-[var(--ice-blue)]/65"
                        : "hover:bg-[var(--cloud-white)]"
                    }`}
                  >
                    <div className="min-w-0 space-y-1">
                      <p
                        dir="ltr"
                        className="truncate font-mono text-xs font-bold text-[var(--navy)]"
                      >
                        {rec.routeKey}
                      </p>
                      <p className="text-foreground/70 truncate text-[11px]">
                        {isHe ? rec.metaTitleHe : rec.metaTitleEn}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <Badge variant="outline" className="px-1.5 py-0 text-[10px]">
                          {copy.seo.filters[rec.entityType]}
                        </Badge>
                        {!rec.robotsIndex && (
                          <Badge
                            variant="outline"
                            className="border-[var(--status-warning-border)] bg-[var(--status-warning-bg)] px-1.5 py-0 text-[10px] text-[var(--status-warning-text)]"
                          >
                            noindex
                          </Badge>
                        )}
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                        health.status === "OPTIMAL"
                          ? "bg-[var(--glacier)]/20 text-[var(--navy)]"
                          : "bg-[var(--status-pending-bg)] text-[var(--deep-ocean)]"
                      }`}
                    >
                      {health.score}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          {canWrite && availableUnconfigured.length > 0 && (
            <div className="border-border/70 border-t bg-[var(--cloud-white)] p-4">
              <p className="mb-2 text-[10px] font-bold tracking-wider uppercase text-[var(--secondary-text)]">
                {copy.seo.form.unconfiguredHeading}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {availableUnconfigured.map((entity) => (
                  <button
                    key={entity.routeKey}
                    type="button"
                    onClick={() => startFromEntity(entity)}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-white px-2.5 py-1 text-[11px] font-semibold text-[var(--navy)] hover:border-[var(--glacier)] hover:bg-[var(--ice-blue)]"
                  >
                    <Plus className="size-3 text-[var(--mountain-blue)]" />
                    <span>{isHe ? entity.labelHe : entity.labelEn}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Right Editor & Previews */}
        <section className="space-y-6 xl:col-span-8">
          <form onSubmit={handleSave} className="surface-card overflow-hidden">
            <div className="border-border/70 flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-mono text-sm font-bold text-[var(--navy)]">
                    {form.routeKey || copy.seo.actions.newOverride}
                  </h3>
                  <Badge
                    variant={
                      liveHealth.status === "OPTIMAL" ? "success" : "outline"
                    }
                  >
                    {liveHealth.score}/100 •{" "}
                    {copy.seo.statuses[liveHealth.status]}
                  </Badge>
                </div>
                {!canWrite && (
                  <p className="text-foreground/60 mt-1 text-xs">
                    {copy.common.readOnlyNote}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {canWrite && !isNewMode && form.routeKey && (
                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={isPending}
                    className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50 disabled:opacity-60"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                    <span>
                      {isPending
                        ? copy.seo.actions.deleting
                        : copy.seo.actions.deleteOverride}
                    </span>
                  </button>
                )}
                {canWrite && (
                  <button
                    type="submit"
                    disabled={isPending}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--navy)] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[var(--mountain-blue)] disabled:opacity-60"
                  >
                    <Save className="size-3.5" aria-hidden="true" />
                    <span>
                      {isPending
                        ? copy.seo.actions.saving
                        : copy.seo.actions.saveChanges}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {feedback && (
              <div
                role="status"
                className={`mx-6 mt-4 rounded-xl border px-4 py-2.5 text-xs font-semibold ${
                  feedback.tone === "ok"
                    ? "border-[var(--status-confirmed-border)] bg-[var(--status-confirmed-bg)] text-[var(--navy)]"
                    : "border-red-200 bg-red-50 text-red-800"
                }`}
              >
                {feedback.text}
              </div>
            )}

            {/* Health Issue Chips */}
            {liveHealth.issues.length > 0 && (
              <div className="mx-6 mt-4 flex flex-wrap gap-1.5">
                {liveHealth.issues.map((issue) => (
                  <span
                    key={issue.code}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--status-warning-border)] bg-[var(--status-warning-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--status-warning-text)]"
                  >
                    <AlertTriangle className="size-3" aria-hidden="true" />
                    {copy.seo.issues[issue.code] || issue.code}
                  </span>
                ))}
              </div>
            )}

            {/* Route Identity (editable only on new) */}
            <div className="grid grid-cols-1 gap-4 px-6 pt-5 sm:grid-cols-3">
              <label className="space-y-1.5 text-xs">
                <span className="font-bold text-[var(--navy)]">
                  {copy.seo.form.routeKey}
                </span>
                <input
                  dir="ltr"
                  required
                  disabled={!canWrite || !isNewMode}
                  value={form.routeKey}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, routeKey: e.target.value }))
                  }
                  placeholder="trip:poon-hill-sunrise"
                  className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2 font-mono text-xs text-[var(--navy)] outline-none focus:border-[var(--glacier)] disabled:bg-[var(--cloud-white)] disabled:opacity-75"
                />
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="font-bold text-[var(--navy)]">
                  {copy.seo.form.entityType}
                </span>
                <select
                  disabled={!canWrite}
                  value={form.entityType}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      entityType: e.target.value as SeoEntityType,
                    }))
                  }
                  className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--navy)] outline-none focus:border-[var(--glacier)] disabled:bg-[var(--cloud-white)]"
                >
                  <option value="STATIC_PAGE">
                    {copy.seo.filters.STATIC_PAGE}
                  </option>
                  <option value="TRIP">{copy.seo.filters.TRIP}</option>
                  <option value="DESTINATION">
                    {copy.seo.filters.DESTINATION}
                  </option>
                </select>
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="font-bold text-[var(--navy)]">
                  {copy.seo.form.entitySlug}
                </span>
                <input
                  dir="ltr"
                  disabled={!canWrite}
                  value={form.entitySlug}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, entitySlug: e.target.value }))
                  }
                  placeholder="poon-hill-sunrise"
                  className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2 font-mono text-xs text-[var(--navy)] outline-none focus:border-[var(--glacier)] disabled:bg-[var(--cloud-white)]"
                />
              </label>
            </div>

            {/* Editor Sub-Tabs */}
            <div className="mt-5 flex gap-2 border-b border-[var(--border)] px-6">
              {(
                [
                  { id: "en", label: copy.seo.form.tabEn },
                  { id: "he", label: copy.seo.form.tabHe },
                  { id: "tech", label: copy.seo.form.tabTechnical },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`border-b-2 px-3 pb-2.5 text-xs font-bold transition ${
                    activeTab === tab.id
                      ? "border-[var(--glacier)] text-[var(--navy)]"
                      : "border-transparent text-[var(--secondary-text)] hover:text-[var(--navy)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="space-y-4 p-6">
              {activeTab === "en" && (
                <div dir="ltr" className="space-y-4 text-start">
                  <label className="block space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="font-bold text-[var(--navy)]">
                        {copy.seo.form.metaTitleEn}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--secondary-text)]">
                        {form.metaTitleEn.length}/65 {copy.seo.form.charsLabel}
                      </span>
                    </div>
                    <input
                      required
                      disabled={!canWrite}
                      value={form.metaTitleEn}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          metaTitleEn: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[var(--navy)] outline-none focus:border-[var(--glacier)] disabled:bg-[var(--cloud-white)]"
                    />
                  </label>

                  <label className="block space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="font-bold text-[var(--navy)]">
                        {copy.seo.form.metaDescEn}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--secondary-text)]">
                        {form.metaDescriptionEn.length}/165{" "}
                        {copy.seo.form.charsLabel}
                      </span>
                    </div>
                    <textarea
                      required
                      rows={3}
                      disabled={!canWrite}
                      value={form.metaDescriptionEn}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          metaDescriptionEn: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[var(--navy)] outline-none focus:border-[var(--glacier)] disabled:bg-[var(--cloud-white)]"
                    />
                  </label>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5 text-xs">
                      <span className="font-bold text-[var(--navy)]">
                        {copy.seo.form.ogTitleEn}
                      </span>
                      <input
                        disabled={!canWrite}
                        value={form.ogTitleEn}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            ogTitleEn: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--navy)] outline-none focus:border-[var(--glacier)] disabled:bg-[var(--cloud-white)]"
                      />
                    </label>
                    <label className="block space-y-1.5 text-xs">
                      <span className="font-bold text-[var(--navy)]">
                        {copy.seo.form.ogDescEn}
                      </span>
                      <input
                        disabled={!canWrite}
                        value={form.ogDescriptionEn}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            ogDescriptionEn: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--navy)] outline-none focus:border-[var(--glacier)] disabled:bg-[var(--cloud-white)]"
                      />
                    </label>
                  </div>
                </div>
              )}

              {activeTab === "he" && (
                <div dir="rtl" className="space-y-4 text-start">
                  <label className="block space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="font-bold text-[var(--navy)]">
                        {copy.seo.form.metaTitleHe}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--secondary-text)]">
                        {form.metaTitleHe.length}/65 {copy.seo.form.charsLabel}
                      </span>
                    </div>
                    <input
                      required
                      disabled={!canWrite}
                      value={form.metaTitleHe}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          metaTitleHe: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[var(--navy)] outline-none focus:border-[var(--glacier)] disabled:bg-[var(--cloud-white)]"
                    />
                  </label>

                  <label className="block space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="font-bold text-[var(--navy)]">
                        {copy.seo.form.metaDescHe}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--secondary-text)]">
                        {form.metaDescriptionHe.length}/165{" "}
                        {copy.seo.form.charsLabel}
                      </span>
                    </div>
                    <textarea
                      required
                      rows={3}
                      disabled={!canWrite}
                      value={form.metaDescriptionHe}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          metaDescriptionHe: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[var(--navy)] outline-none focus:border-[var(--glacier)] disabled:bg-[var(--cloud-white)]"
                    />
                  </label>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5 text-xs">
                      <span className="font-bold text-[var(--navy)]">
                        {copy.seo.form.ogTitleHe}
                      </span>
                      <input
                        disabled={!canWrite}
                        value={form.ogTitleHe}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            ogTitleHe: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--navy)] outline-none focus:border-[var(--glacier)] disabled:bg-[var(--cloud-white)]"
                      />
                    </label>
                    <label className="block space-y-1.5 text-xs">
                      <span className="font-bold text-[var(--navy)]">
                        {copy.seo.form.ogDescHe}
                      </span>
                      <input
                        disabled={!canWrite}
                        value={form.ogDescriptionHe}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            ogDescriptionHe: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--navy)] outline-none focus:border-[var(--glacier)] disabled:bg-[var(--cloud-white)]"
                      />
                    </label>
                  </div>
                </div>
              )}

              {activeTab === "tech" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5 text-xs">
                      <span className="font-bold text-[var(--navy)]">
                        {copy.seo.form.ogImageUrl}
                      </span>
                      <input
                        dir="ltr"
                        disabled={!canWrite}
                        value={form.ogImageUrl}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            ogImageUrl: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2 font-mono text-xs text-[var(--navy)] outline-none focus:border-[var(--glacier)] disabled:bg-[var(--cloud-white)]"
                      />
                    </label>
                    <label className="block space-y-1.5 text-xs">
                      <span className="font-bold text-[var(--navy)]">
                        {copy.seo.form.canonicalUrl}
                      </span>
                      <input
                        dir="ltr"
                        disabled={!canWrite}
                        value={form.canonicalUrl}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            canonicalUrl: e.target.value,
                          }))
                        }
                        placeholder="https://shalomtreks.com/en/trips"
                        className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2 font-mono text-xs text-[var(--navy)] outline-none focus:border-[var(--glacier)] disabled:bg-[var(--cloud-white)]"
                      />
                    </label>
                  </div>

                  <div>
                    <p className="mb-2 text-[11px] font-bold text-[var(--secondary-text)]">
                      {copy.seo.form.galleryPresets}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {IMAGE_PRESETS.map((preset) => (
                        <button
                          key={preset.url}
                          type="button"
                          disabled={!canWrite}
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              ogImageUrl: preset.url,
                            }))
                          }
                          className={`flex items-center gap-2 rounded-xl border px-2 py-1 text-[11px] font-semibold transition ${
                            form.ogImageUrl === preset.url
                              ? "border-[var(--glacier)] bg-[var(--ice-blue)] text-[var(--navy)]"
                              : "border-[var(--border)] bg-white text-[var(--navy)] hover:border-[var(--mountain-blue)]"
                          }`}
                        >
                          <Image
                            src={preset.url}
                            alt=""
                            width={24}
                            height={24}
                            className="size-6 rounded-md object-cover"
                          />
                          <span>{preset.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="block space-y-1.5 text-xs">
                    <span className="font-bold text-[var(--navy)]">
                      {copy.seo.form.keywords}
                    </span>
                    <input
                      disabled={!canWrite}
                      value={form.keywords}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          keywords: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--navy)] outline-none focus:border-[var(--glacier)] disabled:bg-[var(--cloud-white)]"
                    />
                  </label>

                  <div className="flex flex-wrap gap-6 rounded-2xl border border-[var(--border)] bg-[var(--cloud-white)] p-4 text-xs">
                    <label className="flex cursor-pointer items-center gap-2.5 font-semibold text-[var(--navy)]">
                      <input
                        type="checkbox"
                        disabled={!canWrite}
                        checked={form.robotsIndex}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            robotsIndex: e.target.checked,
                          }))
                        }
                        className="size-4 accent-[var(--navy)]"
                      />
                      <span>{copy.seo.form.robotsIndex}</span>
                    </label>
                    <label className="flex cursor-pointer items-center gap-2.5 font-semibold text-[var(--navy)]">
                      <input
                        type="checkbox"
                        disabled={!canWrite}
                        checked={form.robotsFollow}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            robotsFollow: e.target.checked,
                          }))
                        }
                        className="size-4 accent-[var(--navy)]"
                      />
                      <span>{copy.seo.form.robotsFollow}</span>
                    </label>
                  </div>

                  <label className="block space-y-1.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-bold text-[var(--navy)]">
                        <Code2 className="size-3.5 text-[var(--mountain-blue)]" />
                        {copy.seo.form.structuredData}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          !form.structuredDataJson.trim()
                            ? "bg-[var(--ice-blue)] text-[var(--deep-ocean)]"
                            : jsonCheck.valid
                              ? "bg-[var(--glacier)]/20 text-[var(--navy)]"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        {form.structuredDataJson.trim() && jsonCheck.valid && (
                          <CheckCircle2 className="size-3" />
                        )}
                        {!form.structuredDataJson.trim()
                          ? copy.seo.form.emptyJson
                          : jsonCheck.valid
                            ? copy.seo.form.jsonValid
                            : copy.seo.form.jsonInvalid}
                      </span>
                    </div>
                    <textarea
                      dir="ltr"
                      rows={6}
                      disabled={!canWrite}
                      value={form.structuredDataJson}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          structuredDataJson: e.target.value,
                        }))
                      }
                      placeholder='{"@context":"https://schema.org","@type":"TravelAgency","name":"Shalom Treks"}'
                      className="w-full rounded-xl border border-[var(--border)] bg-[#0f1d33] p-3 font-mono text-xs text-[var(--glacier-highlight)] outline-none focus:border-[var(--glacier)] disabled:opacity-75"
                    />
                  </label>
                </div>
              )}
            </div>
          </form>

          {/* Live Google SERP & OpenGraph Social Card Previews */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="surface-card p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold tracking-wider uppercase text-[var(--secondary-text)]">
                  {copy.seo.preview.serpHeading}
                </h4>
                <div className="flex rounded-full border border-[var(--border)] bg-[var(--cloud-white)] p-0.5 text-[10px] font-bold">
                  {(["en", "he"] as const).map((lng) => (
                    <button
                      key={lng}
                      type="button"
                      onClick={() => setPreviewLocale(lng)}
                      className={`rounded-full px-2.5 py-0.5 ${
                        previewLocale === lng
                          ? "bg-[var(--navy)] text-white"
                          : "text-[var(--secondary-text)]"
                      }`}
                    >
                      {lng === "en"
                        ? copy.seo.preview.previewEn
                        : copy.seo.preview.previewHe}
                    </button>
                  ))}
                </div>
              </div>
              <div
                dir={previewLocale === "he" ? "rtl" : "ltr"}
                className="rounded-2xl border border-[var(--border)] bg-white p-4 text-start shadow-xs"
              >
                <p
                  dir="ltr"
                  className="truncate text-[11px] text-[var(--secondary-text)]"
                >
                  {baseUrl}
                  {previewPath}
                </p>
                <p className="mt-1 line-clamp-2 text-base font-semibold text-[#1a0dab]">
                  {previewTitle}
                </p>
                <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-[#4d5156]">
                  {previewDesc || "—"}
                </p>
              </div>
            </div>

            <div className="surface-card p-5">
              <h4 className="mb-3 text-xs font-bold tracking-wider uppercase text-[var(--secondary-text)]">
                {copy.seo.preview.ogHeading}
              </h4>
              <div
                dir={previewLocale === "he" ? "rtl" : "ltr"}
                className="overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-xs"
              >
                <div className="relative h-32 w-full bg-[var(--navy)]">
                  {form.ogImageUrl ? (
                    <Image
                      src={form.ogImageUrl}
                      alt=""
                      fill
                      sizes="420px"
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div className="p-3 text-start">
                  <p
                    dir="ltr"
                    className="text-[10px] font-bold uppercase text-[var(--secondary-text)]"
                  >
                    {baseUrl.replace(/^https?:\/\//, "")}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-sm font-bold text-[var(--navy)]">
                    {previewOgTitle}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-xs text-[var(--secondary-text)]">
                    {previewOgDesc || "—"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
