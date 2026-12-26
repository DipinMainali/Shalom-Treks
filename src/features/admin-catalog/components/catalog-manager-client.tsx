"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Locale } from "@/lib/i18n/config";
import { formatMoney, createMoney } from "@/lib/money/currency";
import { getAdminCopy } from "@/features/admin/admin-copy";
import {
  adminCreateTripAction,
  adminToggleTripPublishAction,
  adminDeleteTripAction,
  adminCreateDepartureAction,
  adminUpdateDepartureStatusAction,
  adminDeleteDepartureAction,
  adminCreateAddonAction,
  adminToggleAddonAction,
  adminDeleteAddonAction,
  adminCreatePricingRuleAction,
  adminTogglePricingRuleAction,
  adminDeletePricingRuleAction,
} from "@/features/admin-catalog/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertCircle,
  CalendarDays,
  Mountain,
  Percent,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";

interface CatalogManagerProps {
  locale: Locale;
  canWriteCatalog?: boolean;
  canWritePricing?: boolean;
  trips: Array<{
    id: string;
    slug: string;
    titleEn: string;
    titleHe: string;
    durationDays: number;
    difficulty: string;
    basePriceCents: number;
    bookingMode: string;
    depositPercent: number;
    isPublished: boolean;
    destination: { nameEn: string; nameHe?: string };
  }>;
  destinations: Array<{ id: string; nameEn: string; nameHe?: string }>;
  categories: Array<{ id: string; nameEn: string; nameHe?: string }>;
  departures: Array<{
    id: string;
    startDate: string;
    endDate: string;
    maxCapacity: number;
    bookedSeats: number;
    priceOverrideCents: number | null;
    status: string;
    trip: { titleEn: string; titleHe?: string; basePriceCents: number };
  }>;
  addons: Array<{
    id: string;
    slug: string;
    nameEn: string;
    nameHe?: string;
    priceCents: number;
    pricingType: string;
    category: string;
    isActive: boolean;
  }>;
  pricingRules: Array<{
    id: string;
    name: string;
    ruleType: string;
    calcMethod: string;
    value: number;
    code: string | null;
    minTravelers?: number | null;
    maxTravelers?: number | null;
    startDate?: string | null;
    endDate?: string | null;
    stackable: boolean;
    isActive: boolean;
    version: number;
  }>;
}

export function CatalogManagerClient({
  locale,
  canWriteCatalog = true,
  canWritePricing = true,
  trips,
  destinations,
  categories,
  departures,
  addons,
  pricingRules,
}: CatalogManagerProps) {
  const router = useRouter();
  const isHe = locale === "he";
  const copy = getAdminCopy(locale);
  const c = copy.catalog;

  const [tab, setTab] = useState<"trips" | "departures" | "addons" | "rules">(
    "trips",
  );
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Trip form state
  const [tripSlug, setTripSlug] = useState("");
  const [tripTitleEn, setTripTitleEn] = useState("");
  const [tripTitleHe, setTripTitleHe] = useState("");
  const [tripSummaryEn, setTripSummaryEn] = useState("");
  const [tripSummaryHe, setTripSummaryHe] = useState("");
  const [tripDays, setTripDays] = useState("10");
  const [tripDifficulty, setTripDifficulty] = useState<
    "EASY" | "MODERATE" | "CHALLENGING" | "DEMANDING"
  >("MODERATE");
  const [tripPriceUsd, setTripPriceUsd] = useState("950");
  const [tripDestId, setTripDestId] = useState(destinations[0]?.id || "");
  const [tripCatId, setTripCatId] = useState(categories[0]?.id || "");

  // Departure form state
  const [depTripId, setDepTripId] = useState(trips[0]?.id || "");
  const [depStart, setDepStart] = useState("2027-05-10");
  const [depEnd, setDepEnd] = useState("2027-05-20");
  const [depCap, setDepCap] = useState("12");
  const [depOverrideUsd, setDepOverrideUsd] = useState("");

  // Addon form state
  const [addonSlug, setAddonSlug] = useState("");
  const [addonNameEn, setAddonNameEn] = useState("");
  const [addonNameHe, setAddonNameHe] = useState("");
  const [addonPriceUsd, setAddonPriceUsd] = useState("35");
  const [addonType, setAddonType] = useState<
    "PER_PERSON" | "PER_GROUP" | "PER_DAY"
  >("PER_PERSON");
  const [addonCategory, setAddonCategory] = useState<
    "TRANSPORT" | "GEAR" | "LODGING" | "SERVICE"
  >("SERVICE");

  // Rule form state
  const [ruleName, setRuleName] = useState("");
  const [ruleType, setRuleType] = useState<
    "GROUP_DISCOUNT" | "SEASONAL_SURCHARGE" | "LOCAL_DISCOUNT" | "PROMO_CODE"
  >("PROMO_CODE");
  const [ruleMethod, setRuleMethod] = useState<
    "PERCENTAGE" | "FIXED_CENTS" | "PER_PERSON_CENTS"
  >("PERCENTAGE");
  const [ruleValue, setRuleValue] = useState("10");
  const [ruleCode, setRuleCode] = useState("");
  const [ruleMinTravelers, setRuleMinTravelers] = useState("");
  const [ruleMaxTravelers, setRuleMaxTravelers] = useState("");
  const [ruleStartDate, setRuleStartDate] = useState("");
  const [ruleEndDate, setRuleEndDate] = useState("");
  const [ruleStackable, setRuleStackable] = useState(false);

  function runAction(fn: () => Promise<{ success: boolean; error?: string }>) {
    setError(null);
    startTransition(async () => {
      const res = await fn();
      if (res.success) {
        router.refresh();
      } else {
        setError(res.error || c.genericError);
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="admin-panel inline-flex flex-wrap gap-1.5 p-2">
        {(
          [
            ["trips", `${c.tabs.trips} (${trips.length})`, Mountain],
            [
              "departures",
              `${c.tabs.departures} (${departures.length})`,
              CalendarDays,
            ],
            ["addons", `${c.tabs.addons} (${addons.length})`, Sparkles],
            ["rules", `${c.tabs.rules} (${pricingRules.length})`, Percent],
          ] as const
        ).map(([key, label, Icon]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setError(null);
              setTab(key);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all ${
              tab === key
                ? "bg-[var(--navy)] text-[var(--glacier-highlight)] shadow-sm"
                : "text-[var(--navy)]/75 hover:bg-[var(--ice-blue)]/65 hover:text-[var(--navy)]"
            }`}
          >
            <Icon className="size-3.5 shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-2xl border border-rose-500/25 bg-rose-500/10 p-4 text-xs text-rose-700">
          <AlertCircle className="size-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {tab === "trips" && (
        <div className="space-y-6">
          {canWriteCatalog && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runAction(async () => {
                  const res = await adminCreateTripAction(
                    {
                      slug: tripSlug,
                      titleEn: tripTitleEn,
                      titleHe: tripTitleHe,
                      summaryEn: tripSummaryEn,
                      summaryHe: tripSummaryHe,
                      descriptionEn: tripSummaryEn,
                      descriptionHe: tripSummaryHe,
                      durationDays: Number(tripDays),
                      difficulty: tripDifficulty,
                      bestSeasons: "Spring, Autumn",
                      basePriceCents: Math.round(Number(tripPriceUsd) * 100),
                      bookingMode: "HYBRID",
                      depositPercent: 20,
                      featured: false,
                      destinationId: tripDestId,
                      categoryId: tripCatId,
                    },
                    locale,
                  );
                  if (res.success) {
                    setTripSlug("");
                    setTripTitleEn("");
                    setTripTitleHe("");
                    setTripSummaryEn("");
                    setTripSummaryHe("");
                  }
                  return res;
                });
              }}
              className="admin-panel grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              <h3 className="editorial-heading text-base font-semibold text-[var(--navy)] sm:col-span-3">
                {c.tripsForm.heading}
              </h3>
              <input
                dir="ltr"
                required
                placeholder={c.tripsForm.slugPlaceholder}
                value={tripSlug}
                onChange={(e) => setTripSlug(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <input
                dir="ltr"
                required
                placeholder={c.tripsForm.titleEnPlaceholder}
                value={tripTitleEn}
                onChange={(e) => setTripTitleEn(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <input
                dir="rtl"
                required
                placeholder={c.tripsForm.titleHePlaceholder}
                value={tripTitleHe}
                onChange={(e) => setTripTitleHe(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <input
                dir="ltr"
                required
                placeholder={c.tripsForm.summaryEnPlaceholder}
                value={tripSummaryEn}
                onChange={(e) => setTripSummaryEn(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs sm:col-span-2"
              />
              <input
                dir="rtl"
                required
                placeholder={c.tripsForm.summaryHePlaceholder}
                value={tripSummaryHe}
                onChange={(e) => setTripSummaryHe(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <select
                value={tripDestId}
                onChange={(e) => setTripDestId(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              >
                {destinations.map((d) => (
                  <option key={d.id} value={d.id}>
                    {isHe && d.nameHe ? d.nameHe : d.nameEn}
                  </option>
                ))}
              </select>
              <select
                value={tripCatId}
                onChange={(e) => setTripCatId(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {isHe && cat.nameHe ? cat.nameHe : cat.nameEn}
                  </option>
                ))}
              </select>
              <select
                value={tripDifficulty}
                onChange={(e) =>
                  setTripDifficulty(e.target.value as typeof tripDifficulty)
                }
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              >
                <option value="EASY">{c.difficulties.EASY}</option>
                <option value="MODERATE">{c.difficulties.MODERATE}</option>
                <option value="CHALLENGING">{c.difficulties.CHALLENGING}</option>
                <option value="DEMANDING">{c.difficulties.DEMANDING}</option>
              </select>
              <input
                type="number"
                min="1"
                required
                placeholder={c.tripsForm.daysPlaceholder}
                value={tripDays}
                onChange={(e) => setTripDays(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <input
                type="number"
                min="1"
                required
                placeholder={c.tripsForm.baseUsdPlaceholder}
                value={tripPriceUsd}
                onChange={(e) => setTripPriceUsd(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <Button
                type="submit"
                disabled={isPending}
                className="rounded-xl bg-[var(--navy)] text-xs text-white hover:bg-[var(--deep-ocean)]"
              >
                <Plus className="size-3.5 ltr:mr-1 rtl:ml-1" />
                {c.tripsForm.createBtn}
              </Button>
            </form>
          )}

          <div className="admin-table overflow-x-auto rounded-3xl border">
            <table className="w-full text-start text-xs">
              <thead className="border-b text-xs font-semibold tracking-wider uppercase">
                <tr>
                  <th scope="col" className="px-5 py-3.5 text-start">
                    {c.tripsTable.trip}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-start">
                    {c.tripsTable.region}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-start">
                    {c.tripsTable.duration}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-start">
                    {c.tripsTable.baseUsd}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-start">
                    {c.tripsTable.status}
                  </th>
                  {canWriteCatalog && (
                    <th scope="col" className="px-5 py-3.5 text-end">
                      {c.tripsTable.actions}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-border/60 divide-y">
                {trips.length === 0 ? (
                  <tr>
                    <td
                      colSpan={canWriteCatalog ? 6 : 5}
                      className="text-foreground/60 px-6 py-10 text-center"
                    >
                      {copy.common.noRecords}
                    </td>
                  </tr>
                ) : (
                  trips.map((t) => (
                    <tr key={t.id}>
                      <td className="px-5 py-3.5 font-bold text-[var(--navy)]">
                        {isHe ? t.titleHe : t.titleEn}
                        <span
                          dir="ltr"
                          className="text-foreground/55 block font-mono text-[11px] font-normal"
                        >
                          {t.slug} • {t.bookingMode} ({t.depositPercent}%{" "}
                          {c.tripsTable.depositSuffix})
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        {isHe && t.destination.nameHe
                          ? t.destination.nameHe
                          : t.destination.nameEn}
                      </td>
                      <td className="px-4 py-3.5 tabular-nums">
                        {t.durationDays} {copy.common.days}
                      </td>
                      <td
                        dir="ltr"
                        className="px-4 py-3.5 font-mono font-bold tabular-nums text-[var(--navy)]"
                      >
                        {formatMoney(createMoney(t.basePriceCents, "USD"), locale)}
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge variant={t.isPublished ? "success" : "secondary"}>
                          {t.isPublished ? c.statuses.published : c.statuses.draft}
                        </Badge>
                      </td>
                      {canWriteCatalog && (
                        <td className="px-5 py-3.5 text-end">
                          <div className="flex justify-end gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              disabled={isPending}
                              onClick={() =>
                                runAction(() =>
                                  adminToggleTripPublishAction(
                                    t.id,
                                    !t.isPublished,
                                    locale,
                                  ),
                                )
                              }
                              className="h-7 text-xs"
                            >
                              {t.isPublished
                                ? c.tripsTable.unpublish
                                : c.tripsTable.publish}
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              disabled={isPending}
                              onClick={() =>
                                runAction(() => adminDeleteTripAction(t.id, locale))
                              }
                              className="h-7 text-rose-600"
                            >
                              <Trash2 className="size-3.5" aria-hidden="true" />
                            </Button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "departures" && (
        <div className="space-y-6">
          {canWriteCatalog && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runAction(() =>
                  adminCreateDepartureAction(
                    {
                      tripId: depTripId,
                      startDate: depStart,
                      endDate: depEnd,
                      maxCapacity: Number(depCap),
                      priceOverrideCents: depOverrideUsd
                        ? Math.round(Number(depOverrideUsd) * 100)
                        : undefined,
                      status: "OPEN",
                    },
                    locale,
                  ),
                );
              }}
              className="admin-panel grid grid-cols-1 gap-3 sm:grid-cols-6"
            >
              <select
                value={depTripId}
                onChange={(e) => setDepTripId(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs sm:col-span-2"
              >
                {trips.map((t) => (
                  <option key={t.id} value={t.id}>
                    {isHe ? t.titleHe : t.titleEn}
                  </option>
                ))}
              </select>
              <input
                type="date"
                required
                value={depStart}
                onChange={(e) => setDepStart(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <input
                type="date"
                required
                value={depEnd}
                onChange={(e) => setDepEnd(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <input
                type="number"
                min="1"
                required
                placeholder={c.departuresForm.seatsPlaceholder}
                value={depCap}
                onChange={(e) => setDepCap(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <Button
                type="submit"
                disabled={isPending}
                className="rounded-xl bg-[var(--navy)] text-xs text-white hover:bg-[var(--deep-ocean)]"
              >
                <Plus className="size-3.5 ltr:mr-1 rtl:ml-1" />
                {c.departuresForm.addBtn}
              </Button>
              <input
                type="number"
                placeholder={c.departuresForm.overridePlaceholder}
                value={depOverrideUsd}
                onChange={(e) => setDepOverrideUsd(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs sm:col-span-2"
              />
            </form>
          )}

          <div className="admin-table overflow-x-auto rounded-3xl border">
            <table className="w-full text-start text-xs">
              <thead className="border-b text-xs font-semibold tracking-wider uppercase">
                <tr>
                  <th scope="col" className="px-5 py-3.5 text-start">
                    {c.departuresTable.trip}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-start">
                    {c.departuresTable.dates}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-start">
                    {c.departuresTable.capacity}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-start">
                    {c.departuresTable.price}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-start">
                    {c.departuresTable.status}
                  </th>
                  {canWriteCatalog && (
                    <th scope="col" className="px-5 py-3.5 text-end">
                      {c.departuresTable.actions}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-border/60 divide-y">
                {departures.length === 0 ? (
                  <tr>
                    <td
                      colSpan={canWriteCatalog ? 6 : 5}
                      className="text-foreground/60 px-6 py-10 text-center"
                    >
                      {copy.common.noRecords}
                    </td>
                  </tr>
                ) : (
                  departures.map((d) => {
                    const remainingSeats = Math.max(
                      0,
                      d.maxCapacity - d.bookedSeats,
                    );
                    const fillPercent = Math.min(
                      100,
                      Math.round(
                        (d.bookedSeats / Math.max(1, d.maxCapacity)) * 100,
                      ),
                    );
                    const tone =
                      d.status === "FULL" || fillPercent >= 100
                        ? "full"
                        : d.status === "LIMITED" || fillPercent >= 75
                          ? "limited"
                          : "open";

                    return (
                      <tr key={d.id}>
                        <td className="px-5 py-3.5 font-bold text-[var(--navy)]">
                          {isHe && d.trip.titleHe
                            ? d.trip.titleHe
                            : d.trip.titleEn}
                        </td>
                        <td dir="ltr" className="px-4 py-3.5 font-mono tabular-nums">
                          {d.startDate.slice(0, 10)} → {d.endDate.slice(0, 10)}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="capacity-meter min-w-32">
                            <div className="flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums">
                              <span className="font-bold text-[var(--navy)]">
                                {d.bookedSeats}/{d.maxCapacity}
                              </span>
                              <span className="text-foreground/60">
                                {remainingSeats} {c.departuresTable.seatsLeft}
                              </span>
                            </div>
                            <div className="capacity-meter__track">
                              <span
                                className="capacity-meter__fill"
                                data-tone={tone}
                                style={{ width: `${fillPercent}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td
                          dir="ltr"
                          className="px-4 py-3.5 font-mono font-bold tabular-nums text-[var(--navy)]"
                        >
                          {formatMoney(
                            createMoney(
                              d.priceOverrideCents ?? d.trip.basePriceCents,
                              "USD",
                            ),
                            locale,
                          )}
                        </td>
                        <td className="px-4 py-3.5">
                          {canWriteCatalog ? (
                            <select
                              value={d.status}
                              disabled={isPending}
                              onChange={(e) =>
                                runAction(() =>
                                  adminUpdateDepartureStatusAction(
                                    d.id,
                                    e.target.value as
                                      | "OPEN"
                                      | "LIMITED"
                                      | "FULL"
                                      | "CANCELLED",
                                    locale,
                                  ),
                                )
                              }
                              className="border-border rounded-lg border bg-[var(--cloud-white)] px-2 py-1 text-xs font-semibold"
                            >
                              <option value="OPEN">
                                {c.departureStatuses.OPEN}
                              </option>
                              <option value="LIMITED">
                                {c.departureStatuses.LIMITED}
                              </option>
                              <option value="FULL">
                                {c.departureStatuses.FULL}
                              </option>
                              <option value="CANCELLED">
                                {c.departureStatuses.CANCELLED}
                              </option>
                            </select>
                          ) : (
                            <Badge variant="outline">
                              {c.departureStatuses[
                                d.status as keyof typeof c.departureStatuses
                              ] || d.status}
                            </Badge>
                          )}
                        </td>
                        {canWriteCatalog && (
                          <td className="px-5 py-3.5 text-end">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              disabled={isPending}
                              onClick={() =>
                                runAction(() =>
                                  adminDeleteDepartureAction(d.id, locale),
                                )
                              }
                              className="h-7 text-rose-600"
                            >
                              <Trash2 className="size-3.5" aria-hidden="true" />
                            </Button>
                          </td>
                        )}
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "addons" && (
        <div className="space-y-6">
          {canWriteCatalog && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runAction(async () => {
                  const res = await adminCreateAddonAction(
                    {
                      slug: addonSlug,
                      nameEn: addonNameEn,
                      nameHe: addonNameHe,
                      priceCents: Math.round(Number(addonPriceUsd) * 100),
                      pricingType: addonType,
                      category: addonCategory,
                    },
                    locale,
                  );
                  if (res.success) {
                    setAddonSlug("");
                    setAddonNameEn("");
                    setAddonNameHe("");
                  }
                  return res;
                });
              }}
              className="admin-panel grid grid-cols-1 gap-3 sm:grid-cols-6"
            >
              <input
                dir="ltr"
                required
                placeholder={c.addonsForm.slugPlaceholder}
                value={addonSlug}
                onChange={(e) => setAddonSlug(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <input
                dir="ltr"
                required
                placeholder={c.addonsForm.nameEnPlaceholder}
                value={addonNameEn}
                onChange={(e) => setAddonNameEn(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <input
                dir="rtl"
                required
                placeholder={c.addonsForm.nameHePlaceholder}
                value={addonNameHe}
                onChange={(e) => setAddonNameHe(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <input
                type="number"
                min="1"
                required
                placeholder={c.addonsForm.usdPlaceholder}
                value={addonPriceUsd}
                onChange={(e) => setAddonPriceUsd(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <select
                value={addonType}
                onChange={(e) =>
                  setAddonType(e.target.value as typeof addonType)
                }
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              >
                <option value="PER_PERSON">{c.addonTypes.PER_PERSON}</option>
                <option value="PER_GROUP">{c.addonTypes.PER_GROUP}</option>
                <option value="PER_DAY">{c.addonTypes.PER_DAY}</option>
              </select>
              <select
                value={addonCategory}
                onChange={(e) =>
                  setAddonCategory(e.target.value as typeof addonCategory)
                }
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              >
                <option value="SERVICE">{c.addonCategories.SERVICE}</option>
                <option value="TRANSPORT">{c.addonCategories.TRANSPORT}</option>
                <option value="GEAR">{c.addonCategories.GEAR}</option>
                <option value="LODGING">{c.addonCategories.LODGING}</option>
              </select>
              <Button
                type="submit"
                disabled={isPending}
                className="rounded-xl bg-[var(--navy)] text-xs text-white hover:bg-[var(--deep-ocean)]"
              >
                <Plus className="size-3.5 ltr:mr-1 rtl:ml-1" />
                {c.addonsForm.addBtn}
              </Button>
            </form>
          )}

          <div className="admin-table overflow-x-auto rounded-3xl border">
            <table className="w-full text-start text-xs">
              <thead className="border-b text-xs font-semibold tracking-wider uppercase">
                <tr>
                  <th scope="col" className="px-5 py-3.5 text-start">
                    {c.addonsTable.addon}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-start">
                    {c.addonsTable.type}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-start">
                    {c.addonsTable.price}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-start">
                    {c.addonsTable.status}
                  </th>
                  {canWriteCatalog && (
                    <th scope="col" className="px-5 py-3.5 text-end">
                      {c.addonsTable.actions}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-border/60 divide-y">
                {addons.length === 0 ? (
                  <tr>
                    <td
                      colSpan={canWriteCatalog ? 5 : 4}
                      className="text-foreground/60 px-6 py-10 text-center"
                    >
                      {copy.common.noRecords}
                    </td>
                  </tr>
                ) : (
                  addons.map((a) => (
                    <tr key={a.id}>
                      <td className="px-5 py-3.5 font-bold text-[var(--navy)]">
                        {isHe && a.nameHe ? a.nameHe : a.nameEn}
                        <span
                          dir="ltr"
                          className="text-foreground/55 block font-mono text-[11px] font-normal"
                        >
                          {a.slug} •{" "}
                          {c.addonCategories[
                            a.category as keyof typeof c.addonCategories
                          ] || a.category}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-mono">
                        {c.addonTypes[
                          a.pricingType as keyof typeof c.addonTypes
                        ] || a.pricingType}
                      </td>
                      <td
                        dir="ltr"
                        className="px-4 py-3.5 font-mono font-bold tabular-nums text-[var(--navy)]"
                      >
                        {formatMoney(createMoney(a.priceCents, "USD"), locale)}
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge variant={a.isActive ? "success" : "secondary"}>
                          {a.isActive ? c.statuses.active : c.statuses.disabled}
                        </Badge>
                      </td>
                      {canWriteCatalog && (
                        <td className="px-5 py-3.5 text-end">
                          <div className="flex justify-end gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              disabled={isPending}
                              onClick={() =>
                                runAction(() =>
                                  adminToggleAddonAction(
                                    a.id,
                                    !a.isActive,
                                    locale,
                                  ),
                                )
                              }
                              className="h-7 text-xs"
                            >
                              {a.isActive
                                ? c.addonsTable.disable
                                : c.addonsTable.enable}
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              disabled={isPending}
                              onClick={() =>
                                runAction(() =>
                                  adminDeleteAddonAction(a.id, locale),
                                )
                              }
                              className="h-7 text-rose-600"
                            >
                              <Trash2 className="size-3.5" aria-hidden="true" />
                            </Button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "rules" && (
        <div className="space-y-6">
          {canWritePricing && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runAction(async () => {
                  const res = await adminCreatePricingRuleAction(
                    {
                      name: ruleName,
                      ruleType,
                      calcMethod: ruleMethod,
                      value: Number(ruleValue),
                      code:
                        ruleType === "PROMO_CODE" && ruleCode.trim()
                          ? ruleCode.trim()
                          : undefined,
                      minTravelers:
                        ruleType === "GROUP_DISCOUNT" && ruleMinTravelers
                          ? Number(ruleMinTravelers)
                          : undefined,
                      maxTravelers:
                        ruleType === "GROUP_DISCOUNT" && ruleMaxTravelers
                          ? Number(ruleMaxTravelers)
                          : undefined,
                      startDate:
                        ruleType === "SEASONAL_SURCHARGE" && ruleStartDate
                          ? ruleStartDate
                          : undefined,
                      endDate:
                        ruleType === "SEASONAL_SURCHARGE" && ruleEndDate
                          ? ruleEndDate
                          : undefined,
                      stackable:
                        ruleStackable || ruleType === "SEASONAL_SURCHARGE",
                    },
                    locale,
                  );
                  if (res.success) {
                    setRuleName("");
                    setRuleCode("");
                    setRuleMinTravelers("");
                    setRuleMaxTravelers("");
                    setRuleStartDate("");
                    setRuleEndDate("");
                    setRuleStackable(false);
                  }
                  return res;
                });
              }}
              className="admin-panel grid grid-cols-1 gap-3 sm:grid-cols-6"
            >
              <input
                required
                placeholder={c.rulesForm.namePlaceholder}
                value={ruleName}
                onChange={(e) => setRuleName(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs sm:col-span-2"
              />
              <select
                value={ruleType}
                onChange={(e) => {
                  const nextType = e.target.value as typeof ruleType;
                  setRuleType(nextType);
                  if (nextType === "SEASONAL_SURCHARGE") {
                    setRuleStackable(true);
                  }
                }}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              >
                <option value="PROMO_CODE">{c.ruleTypes.PROMO_CODE}</option>
                <option value="GROUP_DISCOUNT">
                  {c.ruleTypes.GROUP_DISCOUNT}
                </option>
                <option value="SEASONAL_SURCHARGE">
                  {c.ruleTypes.SEASONAL_SURCHARGE}
                </option>
                <option value="LOCAL_DISCOUNT">
                  {c.ruleTypes.LOCAL_DISCOUNT}
                </option>
              </select>
              <select
                value={ruleMethod}
                onChange={(e) =>
                  setRuleMethod(e.target.value as typeof ruleMethod)
                }
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              >
                <option value="PERCENTAGE">{c.calcMethods.PERCENTAGE}</option>
                <option value="FIXED_CENTS">{c.calcMethods.FIXED_CENTS}</option>
                <option value="PER_PERSON_CENTS">
                  {c.calcMethods.PER_PERSON_CENTS}
                </option>
              </select>
              <input
                dir="ltr"
                type="number"
                min="1"
                required
                placeholder={c.rulesForm.valuePlaceholder}
                value={ruleValue}
                onChange={(e) => setRuleValue(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 font-mono text-xs tabular-nums"
              />

              {ruleType === "PROMO_CODE" && (
                <input
                  dir="ltr"
                  placeholder={c.rulesForm.codePlaceholder}
                  value={ruleCode}
                  onChange={(e) => setRuleCode(e.target.value)}
                  className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 font-mono text-xs uppercase"
                />
              )}

              {ruleType === "GROUP_DISCOUNT" && (
                <>
                  <input
                    dir="ltr"
                    type="number"
                    min="1"
                    placeholder={c.rulesForm.minTravelersPlaceholder}
                    value={ruleMinTravelers}
                    onChange={(e) => setRuleMinTravelers(e.target.value)}
                    className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 font-mono text-xs tabular-nums"
                  />
                  <input
                    dir="ltr"
                    type="number"
                    min="1"
                    placeholder={c.rulesForm.maxTravelersPlaceholder}
                    value={ruleMaxTravelers}
                    onChange={(e) => setRuleMaxTravelers(e.target.value)}
                    className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 font-mono text-xs tabular-nums"
                  />
                </>
              )}

              {ruleType === "SEASONAL_SURCHARGE" && (
                <>
                  <label className="flex flex-col gap-1 text-[11px] font-semibold text-foreground/70">
                    <span>{c.rulesForm.startDateLabel}</span>
                    <input
                      dir="ltr"
                      type="date"
                      value={ruleStartDate}
                      onChange={(e) => setRuleStartDate(e.target.value)}
                      className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 font-mono text-xs"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-[11px] font-semibold text-foreground/70">
                    <span>{c.rulesForm.endDateLabel}</span>
                    <input
                      dir="ltr"
                      type="date"
                      value={ruleEndDate}
                      onChange={(e) => setRuleEndDate(e.target.value)}
                      className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 font-mono text-xs"
                    />
                  </label>
                </>
              )}

              <label className="flex items-center gap-2 rounded-xl border border-border bg-[var(--cloud-white)] px-3 py-2 text-xs font-semibold text-[var(--navy)]">
                <input
                  type="checkbox"
                  checked={ruleStackable}
                  onChange={(e) => setRuleStackable(e.target.checked)}
                  className="size-3.5 accent-[var(--navy)]"
                />
                <span>{c.rulesForm.stackableLabel}</span>
              </label>

              <Button
                type="submit"
                disabled={isPending}
                className="rounded-xl bg-[var(--navy)] text-xs text-white hover:bg-[var(--deep-ocean)]"
              >
                <Plus className="size-3.5 ltr:mr-1 rtl:ml-1" aria-hidden="true" />
                {c.rulesForm.addBtn}
              </Button>
            </form>
          )}

          <div className="admin-table overflow-x-auto rounded-3xl border">
            <table className="w-full text-start text-xs">
              <thead className="border-b text-xs font-semibold tracking-wider uppercase">
                <tr>
                  <th scope="col" className="px-5 py-3.5 text-start">
                    {c.rulesTable.rule}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-start">
                    {c.rulesTable.type}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-start">
                    {c.rulesTable.value}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-start">
                    {c.rulesTable.status}
                  </th>
                  {canWritePricing && (
                    <th scope="col" className="px-5 py-3.5 text-end">
                      {c.rulesTable.actions}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-border/60 divide-y">
                {pricingRules.length === 0 ? (
                  <tr>
                    <td
                      colSpan={canWritePricing ? 5 : 4}
                      className="text-foreground/60 px-6 py-10 text-center"
                    >
                      {copy.common.noRecords}
                    </td>
                  </tr>
                ) : (
                  pricingRules.map((r) => (
                    <tr key={r.id}>
                      <td className="px-5 py-3.5 font-bold text-[var(--navy)]">
                        {r.name}
                        <span
                          dir="ltr"
                          className="text-foreground/55 block font-mono text-[11px] font-normal"
                        >
                          v{r.version}
                          {r.code
                            ? ` • ${c.rulesTable.codePrefix} ${r.code}`
                            : ""}
                          {r.minTravelers != null || r.maxTravelers != null
                            ? ` • ${c.rulesTable.travelersPrefix} ${r.minTravelers ?? 1}-${r.maxTravelers ?? "∞"}`
                            : ""}
                          {r.startDate || r.endDate
                            ? ` • ${c.rulesTable.windowPrefix} ${r.startDate ? r.startDate.slice(0, 10) : "…"}→${r.endDate ? r.endDate.slice(0, 10) : "…"}`
                            : ""}
                          {r.stackable ? ` • ${c.rulesTable.stackable}` : ""}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-mono">
                        {c.ruleTypes[r.ruleType as keyof typeof c.ruleTypes] ||
                          r.ruleType}
                      </td>
                      <td className="px-4 py-3.5 font-mono font-bold tabular-nums text-[var(--navy)]">
                        {r.calcMethod === "PERCENTAGE"
                          ? `${r.value}%`
                          : `${r.value} ${c.rulesTable.centsLabel} (${
                              c.calcMethods[
                                r.calcMethod as keyof typeof c.calcMethods
                              ] || r.calcMethod
                            })`}
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge variant={r.isActive ? "success" : "secondary"}>
                          {r.isActive ? c.statuses.active : c.statuses.disabled}
                        </Badge>
                      </td>
                      {canWritePricing && (
                        <td className="px-5 py-3.5 text-end">
                          <div className="flex justify-end gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              disabled={isPending}
                              onClick={() =>
                                runAction(() =>
                                  adminTogglePricingRuleAction(
                                    r.id,
                                    !r.isActive,
                                    locale,
                                  ),
                                )
                              }
                              className="h-7 text-xs"
                            >
                              {r.isActive
                                ? c.addonsTable.disable
                                : c.addonsTable.enable}
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              disabled={isPending}
                              onClick={() =>
                                runAction(() =>
                                  adminDeletePricingRuleAction(r.id, locale),
                                )
                              }
                              className="h-7 text-rose-600"
                            >
                              <Trash2 className="size-3.5" aria-hidden="true" />
                            </Button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
