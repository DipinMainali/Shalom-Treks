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
import { AlertCircle, Plus, Trash2 } from "lucide-react";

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
      <div className="surface-card inline-flex flex-wrap gap-1.5 p-2">
        {(
          [
            ["trips", `${c.tabs.trips} (${trips.length})`],
            ["departures", `${c.tabs.departures} (${departures.length})`],
            ["addons", `${c.tabs.addons} (${addons.length})`],
            ["rules", `${c.tabs.rules} (${pricingRules.length})`],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setError(null);
              setTab(key);
            }}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
              tab === key
                ? "bg-[var(--navy)] text-white shadow-sm"
                : "text-[var(--navy)]/75 hover:bg-[var(--ice-blue)]/65 hover:text-[var(--navy)]"
            }`}
          >
            {label}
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
              className="surface-card grid grid-cols-1 gap-3 p-6 sm:grid-cols-3"
            >
              <h3 className="text-sm font-bold text-[var(--navy)] sm:col-span-3">
                {c.tripsForm.heading}
              </h3>
              <input
                required
                placeholder={c.tripsForm.slugPlaceholder}
                value={tripSlug}
                onChange={(e) => setTripSlug(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <input
                required
                placeholder={c.tripsForm.titleEnPlaceholder}
                value={tripTitleEn}
                onChange={(e) => setTripTitleEn(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <input
                required
                placeholder={c.tripsForm.titleHePlaceholder}
                value={tripTitleHe}
                onChange={(e) => setTripTitleHe(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <input
                required
                placeholder={c.tripsForm.summaryEnPlaceholder}
                value={tripSummaryEn}
                onChange={(e) => setTripSummaryEn(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs sm:col-span-2"
              />
              <input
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
              <thead className="bg-muted/40 border-b uppercase">
                <tr>
                  <th className="px-5 py-3">{c.tripsTable.trip}</th>
                  <th className="px-4 py-3">{c.tripsTable.region}</th>
                  <th className="px-4 py-3">{c.tripsTable.duration}</th>
                  <th className="px-4 py-3">{c.tripsTable.baseUsd}</th>
                  <th className="px-4 py-3">{c.tripsTable.status}</th>
                  {canWriteCatalog && (
                    <th className="px-5 py-3 text-end">{c.tripsTable.actions}</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y">
                {trips.map((t) => (
                  <tr key={t.id}>
                    <td className="px-5 py-3 font-bold text-[var(--navy)]">
                      {isHe ? t.titleHe : t.titleEn}
                      <span className="text-foreground/50 block font-mono text-[11px] font-normal">
                        {t.slug} • {t.bookingMode} ({t.depositPercent}%{" "}
                        {c.tripsTable.depositSuffix})
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {isHe && t.destination.nameHe
                        ? t.destination.nameHe
                        : t.destination.nameEn}
                    </td>
                    <td className="px-4 py-3">
                      {t.durationDays} {copy.common.days}
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-[var(--navy)]">
                      {formatMoney(createMoney(t.basePriceCents, "USD"), locale)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={t.isPublished ? "success" : "secondary"}>
                        {t.isPublished ? c.statuses.published : c.statuses.draft}
                      </Badge>
                    </td>
                    {canWriteCatalog && (
                      <td className="px-5 py-3 text-end">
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
                            <Trash2 className="size-3.5" />
                          </Button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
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
              className="surface-card grid grid-cols-1 gap-3 p-6 sm:grid-cols-6"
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
              <thead className="bg-muted/40 border-b uppercase">
                <tr>
                  <th className="px-5 py-3">{c.departuresTable.trip}</th>
                  <th className="px-4 py-3">{c.departuresTable.dates}</th>
                  <th className="px-4 py-3">{c.departuresTable.seats}</th>
                  <th className="px-4 py-3">{c.departuresTable.price}</th>
                  <th className="px-4 py-3">{c.departuresTable.status}</th>
                  {canWriteCatalog && (
                    <th className="px-5 py-3 text-end">
                      {c.departuresTable.actions}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y">
                {departures.map((d) => (
                  <tr key={d.id}>
                    <td className="px-5 py-3 font-bold text-[var(--navy)]">
                      {isHe && d.trip.titleHe ? d.trip.titleHe : d.trip.titleEn}
                    </td>
                    <td className="px-4 py-3 font-mono">
                      {d.startDate.slice(0, 10)} → {d.endDate.slice(0, 10)}
                    </td>
                    <td className="px-4 py-3">
                      {d.bookedSeats} / {d.maxCapacity}
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-[var(--navy)]">
                      {formatMoney(
                        createMoney(
                          d.priceOverrideCents ?? d.trip.basePriceCents,
                          "USD",
                        ),
                        locale,
                      )}
                    </td>
                    <td className="px-4 py-3">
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
                          <option value="OPEN">{c.departureStatuses.OPEN}</option>
                          <option value="LIMITED">
                            {c.departureStatuses.LIMITED}
                          </option>
                          <option value="FULL">{c.departureStatuses.FULL}</option>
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
                      <td className="px-5 py-3 text-end">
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
                          <Trash2 className="size-3.5" />
                        </Button>
                      </td>
                    )}
                  </tr>
                ))}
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
              className="surface-card grid grid-cols-1 gap-3 p-6 sm:grid-cols-6"
            >
              <input
                required
                placeholder={c.addonsForm.slugPlaceholder}
                value={addonSlug}
                onChange={(e) => setAddonSlug(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <input
                required
                placeholder={c.addonsForm.nameEnPlaceholder}
                value={addonNameEn}
                onChange={(e) => setAddonNameEn(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <input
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
              <thead className="bg-muted/40 border-b uppercase">
                <tr>
                  <th className="px-5 py-3">{c.addonsTable.addon}</th>
                  <th className="px-4 py-3">{c.addonsTable.type}</th>
                  <th className="px-4 py-3">{c.addonsTable.price}</th>
                  <th className="px-4 py-3">{c.addonsTable.status}</th>
                  {canWriteCatalog && (
                    <th className="px-5 py-3 text-end">
                      {c.addonsTable.actions}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y">
                {addons.map((a) => (
                  <tr key={a.id}>
                    <td className="px-5 py-3 font-bold text-[var(--navy)]">
                      {isHe && a.nameHe ? a.nameHe : a.nameEn}
                      <span className="text-foreground/50 block font-mono text-[11px] font-normal">
                        {a.slug} •{" "}
                        {c.addonCategories[
                          a.category as keyof typeof c.addonCategories
                        ] || a.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono">
                      {c.addonTypes[
                        a.pricingType as keyof typeof c.addonTypes
                      ] || a.pricingType}
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-[var(--navy)]">
                      {formatMoney(createMoney(a.priceCents, "USD"), locale)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={a.isActive ? "success" : "secondary"}>
                        {a.isActive ? c.statuses.active : c.statuses.disabled}
                      </Badge>
                    </td>
                    {canWriteCatalog && (
                      <td className="px-5 py-3 text-end">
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
                            <Trash2 className="size-3.5" />
                          </Button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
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
                      code: ruleType === "PROMO_CODE" ? ruleCode : undefined,
                      stackable: ruleType === "SEASONAL_SURCHARGE",
                    },
                    locale,
                  );
                  if (res.success) {
                    setRuleName("");
                    setRuleCode("");
                  }
                  return res;
                });
              }}
              className="surface-card grid grid-cols-1 gap-3 p-6 sm:grid-cols-6"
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
                onChange={(e) => setRuleType(e.target.value as typeof ruleType)}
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
                type="number"
                min="1"
                required
                placeholder={c.rulesForm.valuePlaceholder}
                value={ruleValue}
                onChange={(e) => setRuleValue(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
              />
              <input
                placeholder={c.rulesForm.codePlaceholder}
                value={ruleCode}
                onChange={(e) => setRuleCode(e.target.value)}
                className="border-border rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs uppercase"
              />
              <Button
                type="submit"
                disabled={isPending}
                className="rounded-xl bg-[var(--navy)] text-xs text-white hover:bg-[var(--deep-ocean)]"
              >
                <Plus className="size-3.5 ltr:mr-1 rtl:ml-1" />
                {c.rulesForm.addBtn}
              </Button>
            </form>
          )}

          <div className="admin-table overflow-x-auto rounded-3xl border">
            <table className="w-full text-start text-xs">
              <thead className="bg-muted/40 border-b uppercase">
                <tr>
                  <th className="px-5 py-3">{c.rulesTable.rule}</th>
                  <th className="px-4 py-3">{c.rulesTable.type}</th>
                  <th className="px-4 py-3">{c.rulesTable.value}</th>
                  <th className="px-4 py-3">{c.rulesTable.status}</th>
                  {canWritePricing && (
                    <th className="px-5 py-3 text-end">
                      {c.rulesTable.actions}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y">
                {pricingRules.map((r) => (
                  <tr key={r.id}>
                    <td className="px-5 py-3 font-bold text-[var(--navy)]">
                      {r.name}
                      <span className="text-foreground/50 block font-mono text-[11px] font-normal">
                        v{r.version}
                        {r.code ? ` • ${c.rulesTable.codePrefix} ${r.code}` : ""}
                        {r.stackable ? ` • ${c.rulesTable.stackable}` : ""}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono">
                      {c.ruleTypes[r.ruleType as keyof typeof c.ruleTypes] ||
                        r.ruleType}
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-[var(--navy)]">
                      {r.calcMethod === "PERCENTAGE"
                        ? `${r.value}%`
                        : `${r.value} ${c.rulesTable.centsLabel} (${
                            c.calcMethods[
                              r.calcMethod as keyof typeof c.calcMethods
                            ] || r.calcMethod
                          })`}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={r.isActive ? "success" : "secondary"}>
                        {r.isActive ? c.statuses.active : c.statuses.disabled}
                      </Badge>
                    </td>
                    {canWritePricing && (
                      <td className="px-5 py-3 text-end">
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
                            <Trash2 className="size-3.5" />
                          </Button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
