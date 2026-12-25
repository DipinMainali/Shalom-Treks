"use client";

import { useMemo, useState } from "react";
import {
  Backpack,
  BedDouble,
  BusFront,
  Check,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { createMoney, formatMoney } from "@/lib/money/currency";
import { Badge } from "@/components/ui/badge";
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
}: StepAddonsCustomizeProps) {
  const isHe = locale === "he";
  const [addonCategory, setAddonCategory] = useState<string>("ALL");

  const addonCategories = useMemo(() => {
    const cats = Array.from(new Set(addons.map((a) => a.category)));
    return ["ALL", ...cats];
  }, [addons]);

  const filteredAddons = useMemo(() => {
    if (addonCategory === "ALL") return addons;
    return addons.filter((a) => a.category === addonCategory);
  }, [addons, addonCategory]);

  function getAddonIcon(category: string) {
    switch (category) {
      case "TRANSPORT":
        return BusFront;
      case "GEAR":
        return Backpack;
      case "LODGING":
        return BedDouble;
      default:
        return Sparkles;
    }
  }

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

  return (
    <section className="surface-card space-y-6 p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="eyebrow">
            {copy.stepWord} 3 {copy.stepOfTotal}
          </span>
          <h2 className="editorial-heading mt-1.5 text-2xl font-semibold text-[var(--navy)] sm:text-3xl">
            {copy.steps[3].title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[var(--secondary-text)] sm:text-sm">
            {copy.steps[3].description}
          </p>
        </div>
        <Badge className="bg-[var(--ice-blue)] text-[var(--navy)]">
          {selectedAddonSlugs.length} {copy.step3.selectedCountSuffix}
        </Badge>
      </div>

      {/* Category Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {addonCategories.map((cat) => {
          const active = addonCategory === cat;
          const label =
            cat === "ALL"
              ? copy.step3.allCategories
              : (copy.step3.categoryLabels[cat] ?? cat);
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setAddonCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                active
                  ? "bg-[var(--navy)] text-white shadow-sm"
                  : "border border-[var(--border-color)] bg-white text-[var(--navy)] hover:bg-[var(--cloud-white)]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {pricingError && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-rose-500/30 bg-rose-50 p-4 text-xs font-medium text-rose-800">
          <ShieldAlert className="size-4 shrink-0" />
          <span>{pricingError}</span>
        </div>
      )}

      {filteredAddons.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)]/50 p-6 text-center text-xs font-semibold text-[var(--secondary-text)]">
          {copy.step3.noAddonsInCategory}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredAddons.map((addon) => {
            const active = selectedAddonSlugs.includes(addon.slug);
            const conflict = findAddonConflict(
              addon,
              selectedAddonSlugs,
              addons,
            );
            const isBlocked = !active && conflict !== null;
            const AddonIcon = getAddonIcon(addon.category);
            const name = isHe ? addon.nameHe : addon.nameEn;
            const desc = isHe ? addon.descriptionHe : addon.descriptionEn;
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
            const categoryLabel =
              copy.step3.categoryLabels[addon.category] ?? addon.category;
            const conflictingName = conflict
              ? isHe
                ? conflict.conflictingAddon.nameHe
                : conflict.conflictingAddon.nameEn
              : "";

            return (
              <button
                key={addon.slug}
                type="button"
                disabled={isBlocked}
                aria-pressed={active}
                onClick={() => {
                  if (!isBlocked) {
                    onToggleAddon(addon.slug);
                  }
                }}
                className={`flex w-full flex-col gap-3 rounded-2xl border p-4 text-start transition-all sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${
                  active
                    ? "border-[var(--glacier)] bg-[var(--glacier)]/[0.08] ring-1 ring-[var(--glacier)]/40"
                    : isBlocked
                      ? "cursor-not-allowed border-[var(--border-color)] bg-slate-50/90 opacity-75"
                      : "border-[var(--border-color)] bg-white hover:border-[var(--mountain-blue)]/40 hover:bg-[var(--cloud-white)]/40"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      active
                        ? "bg-[var(--navy)] text-[var(--glacier)]"
                        : isBlocked
                          ? "bg-slate-200 text-slate-500"
                          : "bg-[var(--ice-blue)] text-[var(--mountain-blue)]"
                    }`}
                  >
                    <AddonIcon className="size-4" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[var(--navy)]">
                        {name}
                      </span>
                      <span className="rounded-md bg-[var(--cloud-white)] px-2 py-0.5 text-[10px] font-semibold text-[var(--mountain-blue)]">
                        {categoryLabel}
                      </span>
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
                      {unitFormatted} {getTypeLabel(addon.pricingType)} ·{" "}
                      {copy.step3.unitsBreakdownLabel}{" "}
                      {getMultiplierCue(addon.pricingType)}
                    </p>

                    {isBlocked && conflictingName && (
                      <p className="mt-1.5 text-[11px] font-semibold text-[var(--navy)]">
                        {copy.step3.conflictExplanation}{" "}
                        <span className="underline">{conflictingName}</span>.{" "}
                        {copy.step3.deselectFirstHint}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
                  <div className="text-start sm:text-end">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-xs font-extrabold ${
                        active
                          ? "bg-[var(--navy)] text-[var(--glacier-highlight)]"
                          : "bg-[var(--ice-blue)]/80 text-[var(--navy)]"
                      }`}
                    >
                      {copy.step3.impactPrefix} +{impactFormatted}
                    </span>
                  </div>

                  <span
                    className={`flex size-6 items-center justify-center rounded-lg border transition-colors ${
                      active
                        ? "border-[var(--navy)] bg-[var(--navy)] text-[var(--glacier)]"
                        : isBlocked
                          ? "border-slate-300 bg-slate-200"
                          : "border-slate-300 bg-white"
                    }`}
                  >
                    {active && <Check className="size-3.5" />}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <p className="text-xs text-[var(--secondary-text)]">
        {copy.step3.skipOrContinueNote}
      </p>
    </section>
  );
}
