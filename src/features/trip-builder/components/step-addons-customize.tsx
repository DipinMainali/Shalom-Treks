"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Backpack,
  BedDouble,
  BusFront,
  Check,
  Info,
  Plane,
  Plus,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Ticket,
  Trash2,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { createMoney, formatMoney } from "@/lib/money/currency";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ISOMETRIC_ART } from "@/features/trip-builder/isometric-art";
import {
  AddonOption,
  TripBuilderCopy,
  computeAddonSubtotalImpactCents,
  findAddonConflict,
} from "@/features/trip-builder/trip-builder-copy";

interface StepAddonsCustomizeProps {
  addons: AddonOption[];
  selectedAddonSlugs: string[];
  travelersCount: number;
  effectiveDurationDays: number;
  pricingError: string | null;
  locale: Locale;
  copy: TripBuilderCopy;
  onToggleAddon: (slug: string) => void;
  onRemoveAddon: (slug: string) => void;
  onSwapAddon: (candidateSlug: string, conflictingSlug: string) => void;
  onClearAddons: () => void;
  onApplyPreset: (slugs: string[]) => void;
  onContinueToReview: () => void;
}

const CATEGORY_ORDER = ["LODGING", "SERVICE", "TRANSPORT", "GEAR"];

function getCategoryIcon(category: string) {
  switch (category) {
    case "LODGING":
      return BedDouble;
    case "TRANSPORT":
      return BusFront;
    case "GEAR":
      return Backpack;
    default:
      return Sparkles;
  }
}

function getAddonIcon(slug: string, category: string) {
  if (slug.includes("heli")) return Plane;
  if (slug.includes("pass") || slug.includes("permit") || slug.includes("wifi")) {
    return Ticket;
  }
  return getCategoryIcon(category);
}

export function StepAddonsCustomize({
  addons,
  selectedAddonSlugs,
  travelersCount,
  effectiveDurationDays,
  pricingError,
  locale,
  copy,
  onToggleAddon,
  onRemoveAddon,
  onSwapAddon,
  onClearAddons,
  onApplyPreset,
  onContinueToReview,
}: StepAddonsCustomizeProps) {
  const isHe = locale === "he";

  const orderedCategories = useMemo(() => {
    const present = Array.from(new Set(addons.map((a) => a.category)));
    present.sort((a, b) => {
      const ia = CATEGORY_ORDER.indexOf(a);
      const ib = CATEGORY_ORDER.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
    return present;
  }, [addons]);

  const [activeCategory, setActiveCategory] = useState<string>(
    () => orderedCategories[0] ?? "ALL",
  );
  const [conflictToast, setConflictToast] = useState<{
    candidateSlug: string;
    candidateName: string;
    conflictingSlug: string;
    conflictingName: string;
  } | null>(null);

  const selectedAddons = useMemo(
    () => addons.filter((a) => selectedAddonSlugs.includes(a.slug)),
    [addons, selectedAddonSlugs],
  );

  const activeCategoryIndex = orderedCategories.indexOf(activeCategory);
  const prevCategory =
    activeCategoryIndex > 0 ? orderedCategories[activeCategoryIndex - 1] : null;
  const nextCategory =
    activeCategoryIndex >= 0 &&
    activeCategoryIndex < orderedCategories.length - 1
      ? orderedCategories[activeCategoryIndex + 1]
      : null;

  const groupedAddons = useMemo(() => {
    const visibleCategories =
      activeCategory === "ALL" ? orderedCategories : [activeCategory];

    return visibleCategories
      .map((cat) => ({
        category: cat,
        label: copy.step3.categoryLabels[cat] ?? cat,
        description: copy.step3.categoryDescriptions[cat] ?? "",
        items: addons.filter((a) => a.category === cat),
      }))
      .filter((g) => g.items.length > 0);
  }, [
    addons,
    activeCategory,
    orderedCategories,
    copy.step3.categoryLabels,
    copy.step3.categoryDescriptions,
  ]);

  const presets = useMemo(() => {
    const findSlug = (candidates: string[]) =>
      candidates.find((s) => addons.some((a) => a.slug === s));

    const porter = findSlug(["private-porter"]);
    const comfortPass = findSlug(["teahouse-comfort-pass"]);
    const gear = findSlug(["alpine-down-gear-kit"]);
    const singleRoom = findSlug(["single-room-supplement"]);
    const jeep = findSlug(["private-jeep-upgrade", "shared-jeep"]);

    const comfortSlugs = [porter, comfortPass].filter(Boolean) as string[];
    const fullSlugs = [porter, comfortPass, gear, singleRoom, jeep].filter(
      Boolean,
    ) as string[];

    return [
      { id: "essential", label: copy.step3.presetEssential, slugs: [] },
      ...(comfortSlugs.length > 0
        ? [
            {
              id: "comfort",
              label: copy.step3.presetComfort,
              slugs: comfortSlugs,
            },
          ]
        : []),
      ...(fullSlugs.length > comfortSlugs.length
        ? [{ id: "full", label: copy.step3.presetFull, slugs: fullSlugs }]
        : []),
    ];
  }, [
    addons,
    copy.step3.presetEssential,
    copy.step3.presetComfort,
    copy.step3.presetFull,
  ]);

  function getTypeLabel(pricingType: string): string {
    switch (pricingType) {
      case "PER_DAY":
        return copy.step3.perDayType;
      case "PER_PERSON":
        return copy.step3.perPersonType;
      case "PER_GROUP":
      default:
        return copy.step3.perGroupType;
    }
  }

  function getMultiplierCue(pricingType: string): string {
    switch (pricingType) {
      case "PER_DAY":
        return `${travelersCount} × ${effectiveDurationDays} ${copy.step2.daysUnit}`;
      case "PER_PERSON":
        return `${travelersCount} ${copy.summary.travelersUnit}`;
      case "PER_GROUP":
      default:
        return `1 ${copy.step3.perGroupType}`;
    }
  }

  function countSelectedInCategory(category: string): number {
    return addons.filter(
      (a) => a.category === category && selectedAddonSlugs.includes(a.slug),
    ).length;
  }

  return (
    <section className="glass-light-card space-y-6 p-6 sm:p-8">
      {/* Header with Custom Isometric SaaS Illustration */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="eyebrow">
              {copy.stepWord} 3 {copy.stepOfTotal}
            </span>
            <Badge className="bg-[var(--ice-blue)] text-[var(--navy)]">
              {selectedAddonSlugs.length} {copy.step3.selectedCountSuffix}
            </Badge>
          </div>
          <h2 className="editorial-heading mt-2 text-2xl font-semibold text-[var(--navy)] sm:text-3xl">
            {copy.steps[3].title}
          </h2>
          <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[var(--secondary-text)] sm:text-sm">
            {copy.steps[3].description}
          </p>
        </div>

        <div className="hidden w-44 shrink-0 sm:block">
          <Image
            src={ISOMETRIC_ART.addonsCustomize}
            alt=""
            width={184}
            height={165}
            unoptimized
            className="h-auto w-full object-contain"
          />
        </div>
      </div>

      {/* Quick Bundle Presets */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)]/75 p-3">
        <span className="inline-flex items-center gap-1.5 px-1 text-[11px] font-bold tracking-wider uppercase text-[var(--mountain-blue)]">
          <Sparkles className="size-3.5 text-[var(--glacier)]" />
          {copy.step3.presetsLabel}:
        </span>
        {presets.map((preset) => {
          const isExactMatch =
            preset.slugs.length === selectedAddonSlugs.length &&
            preset.slugs.every((s) => selectedAddonSlugs.includes(s));
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setConflictToast(null);
                onApplyPreset(preset.slugs);
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                isExactMatch
                  ? "bg-[var(--navy)] text-[var(--glacier-highlight)] shadow-xs"
                  : "border border-[var(--border-color)] bg-white text-[var(--navy)] hover:border-[var(--mountain-blue)] hover:bg-[var(--ice-blue)]/60"
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Active Removable Upgrades Tray */}
      {selectedAddons.length > 0 && (
        <div className="rounded-2xl border border-[var(--glacier)]/40 bg-[var(--glacier)]/[0.08] p-3.5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold tracking-wider uppercase text-[var(--navy)]">
              {copy.step3.selectedItemsBarLabel} ({selectedAddons.length})
            </span>
            <button
              type="button"
              onClick={() => {
                setConflictToast(null);
                onClearAddons();
              }}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-rose-700 transition hover:bg-rose-50"
            >
              <RotateCcw className="size-3" />
              <span>{copy.step3.clearAllAddonsBtn}</span>
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedAddons.map((item) => {
              const impact = computeAddonSubtotalImpactCents(
                item,
                travelersCount,
                effectiveDurationDays,
              );
              const name = isHe ? item.nameHe : item.nameEn;
              const ItemIcon = getAddonIcon(item.slug, item.category);
              return (
                <span
                  key={item.slug}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--navy)]/15 bg-white py-1 ps-2 pe-1.5 text-xs font-semibold text-[var(--navy)] shadow-2xs"
                >
                  <ItemIcon className="size-3.5 shrink-0 text-[var(--mountain-blue)]" />
                  <span className="max-w-[11rem] truncate">{name}</span>
                  <span
                    dir="ltr"
                    className="font-mono text-[11px] font-bold text-[var(--mountain-blue)] tabular-nums"
                  >
                    +{formatMoney(createMoney(impact, "USD"), locale)}
                  </span>
                  <button
                    type="button"
                    aria-label={`${copy.step3.removeItemBtn}: ${name}`}
                    onClick={() => onRemoveAddon(item.slug)}
                    className="flex size-5 items-center justify-center rounded-full bg-[var(--cloud-white)] text-[var(--navy)] transition hover:bg-rose-100 hover:text-rose-700"
                  >
                    <X className="size-3" />
                  </button>
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Guided 4-Station Category Flow Strip */}
      <div className="space-y-2.5">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {orderedCategories.map((cat, idx) => {
            const active = activeCategory === cat;
            const selectedCount = countSelectedInCategory(cat);
            const label = copy.step3.categoryLabels[cat] ?? cat;
            const StationIcon = getCategoryIcon(cat);

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative flex flex-col items-start gap-2.5 rounded-2xl border p-3.5 text-start transition-all ${
                  active
                    ? "border-[var(--glacier)] bg-[var(--navy)] text-white shadow-md ring-2 ring-[var(--glacier)]/30"
                    : "border-[var(--border-color)] bg-white text-[var(--navy)] hover:-translate-y-0.5 hover:border-[var(--mountain-blue)]/45 hover:shadow-xs"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`flex size-9 items-center justify-center rounded-xl transition-colors ${
                      active
                        ? "bg-[var(--glacier)]/20 text-[var(--glacier-highlight)]"
                        : "bg-[var(--ice-blue)] text-[var(--mountain-blue)]"
                    }`}
                  >
                    <StationIcon className="size-4" />
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                      selectedCount > 0
                        ? active
                          ? "bg-[var(--glacier)] text-[var(--navy)]"
                          : "bg-[var(--mountain-blue)] text-white"
                        : active
                          ? "bg-white/15 text-slate-200"
                          : "bg-[var(--cloud-white)] text-[var(--secondary-text)]"
                    }`}
                  >
                    {selectedCount}
                  </span>
                </div>
                <div>
                  <span
                    className={`block text-[10px] font-bold tracking-wider uppercase ${
                      active
                        ? "text-[var(--glacier-highlight)]"
                        : "text-[var(--secondary-text)]"
                    }`}
                  >
                    {copy.step3.substepLabel} 3.{idx + 1}
                  </span>
                  <span className="block text-xs font-extrabold leading-snug">
                    {label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() =>
              setActiveCategory(
                activeCategory === "ALL"
                  ? (orderedCategories[0] ?? "ALL")
                  : "ALL",
              )
            }
            className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
              activeCategory === "ALL"
                ? "bg-[var(--mountain-blue)] text-white"
                : "border border-[var(--border-color)] bg-white text-[var(--navy)] hover:bg-[var(--ice-blue)]"
            }`}
          >
            {activeCategory === "ALL"
              ? copy.step3.allCategories
              : copy.step3.allItemsTab}
          </button>
        </div>
      </div>

      {/* Conflict Toast with 1-Click Swap */}
      {conflictToast && (
        <div
          role="status"
          className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[var(--mountain-blue)]/30 bg-[var(--ice-blue)]/80 p-4 text-xs text-[var(--navy)] shadow-xs"
        >
          <div className="flex min-w-0 flex-1 items-start gap-2.5">
            <ShieldAlert className="mt-0.5 size-4 shrink-0 text-[var(--mountain-blue)]" />
            <div>
              <p className="font-bold">{copy.step3.conflictToastTitle}</p>
              <p className="mt-0.5 text-[var(--deep-ocean)]">
                <strong>{conflictToast.candidateName}</strong> —{" "}
                {copy.step3.conflictExplanation}{" "}
                <span className="underline">
                  {conflictToast.conflictingName}
                </span>
                . {copy.step3.deselectFirstHint}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button
              type="button"
              size="sm"
              onClick={() => {
                onSwapAddon(
                  conflictToast.candidateSlug,
                  conflictToast.conflictingSlug,
                );
                setConflictToast(null);
              }}
              className="h-8 rounded-full bg-[var(--navy)] px-3.5 text-[11px] font-bold text-white hover:bg-[var(--mountain-blue)]"
            >
              <ArrowLeftRight className="size-3" />
              <span>{copy.step3.swapToThisBtn}</span>
            </Button>
            <button
              type="button"
              onClick={() => setConflictToast(null)}
              aria-label={copy.summary.mobileCollapseLabel}
              className="rounded-full p-1 text-[var(--navy)]/70 hover:bg-white/60 hover:text-[var(--navy)]"
            >
              <X className="size-3.5" />
            </button>
          </div>
        </div>
      )}

      {pricingError && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-rose-500/30 bg-rose-50 p-4 text-xs font-medium text-rose-800">
          <ShieldAlert className="size-4 shrink-0" />
          <span>{pricingError}</span>
        </div>
      )}

      {/* Fine-Grained Item Cards */}
      {groupedAddons.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)]/50 p-6 text-center text-xs font-semibold text-[var(--secondary-text)]">
          {copy.step3.noAddonsInCategory}
        </div>
      ) : (
        <div className="space-y-6">
          {groupedAddons.map((group) => {
            const GroupIcon = getCategoryIcon(group.category);
            return (
              <div key={group.category} className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-color)]/75 pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-[var(--ice-blue)] text-[var(--mountain-blue)]">
                      <GroupIcon className="size-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-[var(--navy)]">
                        {group.label}
                      </h3>
                      {group.description && (
                        <p className="text-[11px] text-[var(--secondary-text)]">
                          {group.description}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="rounded-full bg-[var(--cloud-white)] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[var(--mountain-blue)]">
                    {countSelectedInCategory(group.category)}/
                    {group.items.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {group.items.map((addon) => {
                    const active = selectedAddonSlugs.includes(addon.slug);
                    const conflict = findAddonConflict(
                      addon,
                      selectedAddonSlugs,
                      addons,
                    );
                    const isBlocked = !active && conflict !== null;
                    const name = isHe ? addon.nameHe : addon.nameEn;
                    const desc = isHe
                      ? addon.descriptionHe
                      : addon.descriptionEn;
                    const AddonIcon = getAddonIcon(addon.slug, addon.category);
                    const unitFormatted = formatMoney(
                      createMoney(addon.priceCents, "USD"),
                      locale,
                    );
                    const impactCents = computeAddonSubtotalImpactCents(
                      addon,
                      travelersCount,
                      effectiveDurationDays,
                    );
                    const impactFormatted = formatMoney(
                      createMoney(impactCents, "USD"),
                      locale,
                    );
                    const conflictingName = conflict
                      ? isHe
                        ? conflict.conflictingAddon.nameHe
                        : conflict.conflictingAddon.nameEn
                      : "";

                    return (
                      <article
                        key={addon.slug}
                        className={`flex flex-col gap-4 rounded-2xl border p-4 transition-all sm:flex-row sm:items-center sm:justify-between ${
                          active
                            ? "border-[var(--glacier)] bg-[var(--glacier)]/[0.08] ring-1 ring-[var(--glacier)]/40 shadow-xs"
                            : isBlocked
                              ? "border-[var(--border-color)] bg-slate-50/90"
                              : "border-[var(--border-color)] bg-white hover:border-[var(--mountain-blue)]/45 hover:shadow-xs"
                        }`}
                      >
                        <div className="flex min-w-0 flex-1 items-start gap-3.5">
                          <div
                            className={`flex size-12 shrink-0 items-center justify-center rounded-2xl border transition-all ${
                              active
                                ? "border-[var(--glacier)]/50 bg-[var(--navy)] text-[var(--glacier-highlight)] shadow-xs"
                                : isBlocked
                                  ? "border-slate-200 bg-slate-100 text-slate-400"
                                  : "border-[var(--border-color)] bg-[var(--ice-blue)]/65 text-[var(--mountain-blue)]"
                            }`}
                          >
                            <AddonIcon className="size-5" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-sm font-bold text-[var(--navy)] sm:text-[0.95rem]">
                                {name}
                              </h4>
                              {active && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--navy)] px-2 py-0.5 text-[10px] font-bold text-[var(--glacier-highlight)]">
                                  <Check className="size-2.5" />
                                  {copy.step3.includedBadge}
                                </span>
                              )}
                              {isBlocked && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--navy)]/10 px-2 py-0.5 text-[10px] font-bold text-[var(--navy)]">
                                  <ShieldAlert className="size-3 text-[var(--mountain-blue)]" />
                                  {copy.step3.conflictBadge}
                                </span>
                              )}
                            </div>

                            {desc && (
                              <p className="mt-1 text-xs leading-relaxed text-[var(--secondary-text)]">
                                {desc}
                              </p>
                            )}

                            <p className="mt-1.5 text-[11px] font-medium text-[var(--mountain-blue)]">
                              <span
                                dir="ltr"
                                className="font-mono font-bold tabular-nums"
                              >
                                {unitFormatted}
                              </span>{" "}
                              {getTypeLabel(addon.pricingType)} ·{" "}
                              {copy.step3.unitsBreakdownLabel}{" "}
                              {getMultiplierCue(addon.pricingType)}
                            </p>

                            {isBlocked && conflictingName && (
                              <p className="mt-1.5 text-[11px] font-semibold text-[var(--navy)]">
                                {copy.step3.conflictExplanation}{" "}
                                <span className="underline">
                                  {conflictingName}
                                </span>
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex shrink-0 flex-row items-center justify-between gap-3 sm:flex-col sm:items-end sm:justify-center">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-xs font-extrabold tabular-nums ${
                              active
                                ? "bg-[var(--navy)] text-[var(--glacier-highlight)]"
                                : "bg-[var(--ice-blue)]/80 text-[var(--navy)]"
                            }`}
                          >
                            <span>{copy.step3.impactPrefix}</span>
                            <span dir="ltr">+{impactFormatted}</span>
                          </span>

                          {active ? (
                            <button
                              type="button"
                              onClick={() => {
                                setConflictToast(null);
                                onRemoveAddon(addon.slug);
                              }}
                              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-rose-200 bg-white px-3.5 text-xs font-bold text-rose-700 transition hover:bg-rose-50"
                            >
                              <Trash2 className="size-3.5" />
                              <span>{copy.step3.removeItemBtn}</span>
                            </button>
                          ) : isBlocked && conflict ? (
                            <button
                              type="button"
                              onClick={() => {
                                onSwapAddon(
                                  addon.slug,
                                  conflict.conflictingSlug,
                                );
                                setConflictToast(null);
                              }}
                              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--mountain-blue)] px-3.5 text-xs font-bold text-white transition hover:bg-[var(--navy)]"
                            >
                              <ArrowLeftRight className="size-3.5" />
                              <span>{copy.step3.swapToThisBtn}</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setConflictToast(null);
                                onToggleAddon(addon.slug);
                              }}
                              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--navy)] px-4 text-xs font-bold text-white transition hover:bg-[var(--mountain-blue)]"
                            >
                              <Plus className="size-3.5 text-[var(--glacier)]" />
                              <span>{copy.step3.addItemBtn}</span>
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Guided Sub-Step Station Navigation inside Step 3 */}
      {activeCategory !== "ALL" && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)]/80 p-3.5">
          {prevCategory ? (
            <button
              type="button"
              onClick={() => setActiveCategory(prevCategory)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-white px-4 text-xs font-bold text-[var(--navy)] transition hover:bg-[var(--ice-blue)]"
            >
              <ArrowLeft className="size-3.5 rtl:rotate-180" />
              <span>
                {copy.step3.prevCategoryBtn}:{" "}
                {copy.step3.categoryLabels[prevCategory] ?? prevCategory}
              </span>
            </button>
          ) : (
            <span className="text-[11px] font-semibold text-[var(--secondary-text)]">
              {copy.step3.substepLabel} 3.1 / 3.{orderedCategories.length}
            </span>
          )}

          {nextCategory ? (
            <button
              type="button"
              onClick={() => setActiveCategory(nextCategory)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--mountain-blue)] px-4 text-xs font-bold text-white transition hover:bg-[var(--navy)]"
            >
              <span>
                {copy.step3.nextCategoryBtn}:{" "}
                {copy.step3.categoryLabels[nextCategory] ?? nextCategory}
              </span>
              <ArrowRight className="size-3.5 rtl:rotate-180" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onContinueToReview}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--glacier)] px-4 text-xs font-extrabold text-[var(--navy)] transition hover:bg-[var(--glacier-highlight)]"
            >
              <span>{copy.step3.skipCategoryBtn}</span>
              <ArrowRight className="size-3.5 rtl:rotate-180" />
            </button>
          )}
        </div>
      )}

      <div className="space-y-2 border-t border-[var(--border-color)]/70 pt-4 text-xs text-[var(--secondary-text)]">
        <p className="flex items-start gap-2 rounded-xl bg-[var(--cloud-white)]/80 px-3.5 py-2.5 text-[11px] text-[var(--navy)]">
          <Info className="mt-0.5 size-3.5 shrink-0 text-[var(--mountain-blue)]" />
          <span>{copy.step3.lodgingHonestyNote}</span>
        </p>
        <p>{copy.step3.skipOrContinueNote}</p>
      </div>
    </section>
  );
}
