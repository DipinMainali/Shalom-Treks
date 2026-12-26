"use client";

import { useMemo, useRef, useState, useTransition } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import { photoUrl } from "@/features/home/home-images";
import {
  AUTHORITATIVE_CURRENCY,
  CurrencyCode,
  createMoney,
  isAuthoritativeCurrency,
} from "@/lib/money/currency";
import {
  PriceCalculationResult,
  PricingAddonInput,
  PricingRuleInput,
  calculateTripPrice,
} from "@/features/pricing/pricing-engine";
import { submitQuoteRequestAction } from "@/features/trip-builder/actions";
import { QuoteSnapshot } from "@/features/trip-builder/schemas/trip-builder.schema";
import { trackEventAction } from "@/features/analytics/actions";
import { Button } from "@/components/ui/button";
import {
  AddonOption,
  BuilderStep,
  BuilderTravelMode,
  DepartureOption,
  TripOption,
  findAddonConflict,
  getTripBuilderCopy,
} from "@/features/trip-builder/trip-builder-copy";
import { BuilderStepper } from "./builder-stepper";
import { StepRouteSelect } from "./step-route-select";
import { StepPartyDates } from "./step-party-dates";
import { StepAddonsCustomize } from "./step-addons-customize";
import { StepReviewQuote } from "./step-review-quote";
import { BuilderLiveSummary } from "./builder-live-summary";

export type { TripOption, AddonOption, DepartureOption };

interface TripBuilderClientProps {
  trips: TripOption[];
  addons: AddonOption[];
  departures?: DepartureOption[];
  pricingRules?: PricingRuleInput[];
  initialTripSlug?: string;
  initialDepartureId?: string;
  locale: Locale;
}

function getClientSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem("st_session_id");
    if (existing) return existing;
    return "builder-session";
  } catch {
    return "builder-session";
  }
}

export function TripBuilderClient({
  trips,
  addons,
  departures = [],
  pricingRules,
  initialTripSlug,
  initialDepartureId,
  locale,
}: TripBuilderClientProps) {
  const copy = useMemo(() => getTripBuilderCopy(locale), [locale]);
  const isHe = locale === "he";
  const workspaceTopRef = useRef<HTMLDivElement>(null);

  const initialDep = departures.find((d) => d.id === initialDepartureId);
  const resolvedTripSlug = initialDep?.tripSlug || initialTripSlug;
  const defaultTrip =
    trips.find((t) => t.slug === resolvedTripSlug) || trips[0];

  const [activeStep, setActiveStep] = useState<BuilderStep>(1);
  const [maxVisitedStep, setMaxVisitedStep] = useState<BuilderStep>(1);
  const [selectedTripSlug, setSelectedTripSlug] = useState<string>(
    defaultTrip?.slug || "",
  );
  const [travelMode, setTravelMode] = useState<BuilderTravelMode>(
    initialDep ? "FIXED" : "PRIVATE",
  );
  const [selectedDepartureId, setSelectedDepartureId] = useState<string>(
    initialDep?.id || "",
  );
  const [travelersCount, setTravelersCount] = useState<number>(2);
  const [extraDays, setExtraDays] = useState<number>(0);

  // Default first add-on if available and non-conflicting
  const [selectedAddonSlugs, setSelectedAddonSlugs] = useState<string[]>(() =>
    addons.some((a) => a.slug === "private-porter")
      ? ["private-porter"]
      : [],
  );

  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [promoCode, setPromoCode] = useState<string>("");
  const [isLocalTraveler, setIsLocalTraveler] = useState<boolean>(false);

  // Quote submission state (inline Step 4)
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState(
    initialDep ? initialDep.startDate.slice(0, 10) : "",
  );
  const [notes, setNotes] = useState("");
  const [whatsappConsent, setWhatsappConsent] = useState<boolean>(true);
  const [quoteSnapshot, setQuoteSnapshot] = useState<QuoteSnapshot | null>(
    null,
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const currentTrip = useMemo(() => {
    return trips.find((t) => t.slug === selectedTripSlug) || trips[0];
  }, [trips, selectedTripSlug]);

  const tripDepartures = useMemo(
    () => departures.filter((d) => d.tripSlug === selectedTripSlug),
    [departures, selectedTripSlug],
  );

  const activeDeparture = useMemo(
    () =>
      travelMode === "FIXED"
        ? tripDepartures.find((d) => d.id === selectedDepartureId) || null
        : null,
    [travelMode, tripDepartures, selectedDepartureId],
  );

  const selectedAddonsForPricing: PricingAddonInput[] = useMemo(() => {
    return addons
      .filter((a) => selectedAddonSlugs.includes(a.slug))
      .map((a) => ({
        slug: a.slug,
        name: isHe ? a.nameHe : a.nameEn,
        priceCents: a.priceCents,
        pricingType: a.pricingType as "PER_PERSON" | "PER_GROUP" | "PER_DAY",
        category: a.category,
        incompatibleWithSlug: a.incompatibleWithSlug,
      }));
  }, [addons, selectedAddonSlugs, isHe]);

  // Live estimate via authoritative pricing engine (locked in USD minor units)
  const { calculation, pricingError } = useMemo<{
    calculation: PriceCalculationResult;
    pricingError: string | null;
  }>(() => {
    const emptyResult: PriceCalculationResult = {
      currency: AUTHORITATIVE_CURRENCY,
      travelersCount,
      durationDays: 1,
      lineItems: [],
      baseSubtotal: createMoney(0, AUTHORITATIVE_CURRENCY),
      addonsSubtotal: createMoney(0, AUTHORITATIVE_CURRENCY),
      seasonalSurcharge: createMoney(0, AUTHORITATIVE_CURRENCY),
      grossSubtotal: createMoney(0, AUTHORITATIVE_CURRENCY),
      groupDiscountPercent: 0,
      groupDiscountAmount: createMoney(0, AUTHORITATIVE_CURRENCY),
      localDiscountAmount: createMoney(0, AUTHORITATIVE_CURRENCY),
      promoDiscountAmount: createMoney(0, AUTHORITATIVE_CURRENCY),
      totalDiscountAmount: createMoney(0, AUTHORITATIVE_CURRENCY),
      netTotal: createMoney(0, AUTHORITATIVE_CURRENCY),
      perPersonTotal: createMoney(0, AUTHORITATIVE_CURRENCY),
      appliedRuleSummary: "",
      appliedRules: [],
      ruleVersion: 1,
    };

    if (!currentTrip) {
      return { calculation: emptyResult, pricingError: null };
    }

    try {
      const result = calculateTripPrice({
        tripId: currentTrip.id,
        tripTitle: isHe ? currentTrip.titleHe : currentTrip.titleEn,
        basePriceCents:
          activeDeparture?.priceOverrideCents ?? currentTrip.basePriceCents,
        durationDays: currentTrip.durationDays,
        travelersCount,
        extraDays,
        selectedAddons: selectedAddonsForPricing,
        currency: AUTHORITATIVE_CURRENCY,
        departureStartDate:
          activeDeparture?.startDate || preferredDate || undefined,
        isLocalTraveler,
        promoCode: promoCode || undefined,
        configuredRules: pricingRules,
      });
      return { calculation: result, pricingError: null };
    } catch (error) {
      return {
        calculation: emptyResult,
        pricingError:
          error instanceof Error ? error.message : "Invalid option combination",
      };
    }
  }, [
    currentTrip,
    activeDeparture,
    travelersCount,
    extraDays,
    selectedAddonsForPricing,
    preferredDate,
    isLocalTraveler,
    promoCode,
    pricingRules,
    isHe,
  ]);

  function scrollToWorkspace() {
    workspaceTopRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  const hasSeatConflict = Boolean(
    travelMode === "FIXED" &&
      activeDeparture &&
      travelersCount > activeDeparture.seatsRemaining,
  );

  function goToStep(step: BuilderStep) {
    if (step > 2 && hasSeatConflict) {
      return;
    }
    if (step > activeStep) {
      void trackEventAction({
        eventName: "BUILDER_STEP",
        tripSlug: selectedTripSlug || undefined,
        locale,
        currency: AUTHORITATIVE_CURRENCY,
        valueCents: calculation.netTotal.amountCents,
        metadata: { step },
        sessionId: getClientSessionId(),
      });
    }
    setActiveStep(step);
    setMaxVisitedStep((prev) => (step > prev ? step : prev));
    scrollToWorkspace();
  }

  function handleSelectTrip(slug: string) {
    setSelectedTripSlug(slug);
    setSelectedDepartureId("");
    const nextTrip = trips.find((t) => t.slug === slug);
    const nextDepartures = departures.filter((d) => d.tripSlug === slug);
    if (nextDepartures.length === 0 && travelMode === "FIXED") {
      setTravelMode("PRIVATE");
    }
    if (nextTrip && nextTrip.durationDays + extraDays < 1) {
      setExtraDays(0);
    }
  }

  function handleSelectTripAndContinue(slug: string) {
    handleSelectTrip(slug);
    goToStep(2);
  }

  function handleModeChange(mode: BuilderTravelMode) {
    setTravelMode(mode);
    if (mode === "PRIVATE") {
      setSelectedDepartureId("");
    } else {
      const openDep =
        tripDepartures.find(
          (d) =>
            d.status !== "FULL" &&
            d.status !== "CANCELLED" &&
            d.seatsRemaining >= travelersCount,
        ) ||
        tripDepartures.find(
          (d) => d.status !== "FULL" && d.status !== "CANCELLED" && d.seatsRemaining > 0,
        );
      if (openDep) {
        setSelectedDepartureId(openDep.id);
        setPreferredDate(openDep.startDate.slice(0, 10));
      }
    }
  }

  function handleToggleAddon(slug: string) {
    setSelectedAddonSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((s) => s !== slug);
      }
      const candidate = addons.find((a) => a.slug === slug);
      if (!candidate) return prev;
      const conflict = findAddonConflict(candidate, prev, addons);
      if (conflict) {
        return prev;
      }
      return [...prev, slug];
    });
  }

  function handleRemoveAddon(slug: string) {
    setSelectedAddonSlugs((prev) => prev.filter((s) => s !== slug));
  }

  function handleSwapAddon(candidateSlug: string, conflictingSlug: string) {
    setSelectedAddonSlugs((prev) => {
      const withoutConflict = prev.filter((s) => s !== conflictingSlug);
      if (withoutConflict.includes(candidateSlug)) return withoutConflict;
      return [...withoutConflict, candidateSlug];
    });
  }

  function handleClearAddons() {
    setSelectedAddonSlugs([]);
  }

  function handleApplyPreset(targetSlugs: string[]) {
    const next: string[] = [];
    for (const slug of targetSlugs) {
      const candidate = addons.find((a) => a.slug === slug);
      if (!candidate) continue;
      if (!findAddonConflict(candidate, next, addons)) {
        next.push(slug);
      }
    }
    setSelectedAddonSlugs(next);
  }

  function handleQuoteSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);

    if (
      !customerName.trim() ||
      !customerEmail.trim() ||
      !customerPhone.trim()
    ) {
      setFormError(copy.step4.missingFieldsError);
      return;
    }

    if (!whatsappConsent) {
      setFormError(copy.step4.consentRequiredError);
      return;
    }

    startTransition(async () => {
      const response = await submitQuoteRequestAction(
        {
          tripSlug: selectedTripSlug,
          travelersCount,
          extraDays,
          selectedAddonSlugs,
          currency: AUTHORITATIVE_CURRENCY,
          departureId:
            travelMode === "FIXED" && selectedDepartureId
              ? selectedDepartureId
              : undefined,
          promoCode: promoCode.trim() || undefined,
          isLocalTraveler,
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          customerPhone: customerPhone.trim(),
          preferredStartDate:
            activeDeparture?.startDate.slice(0, 10) ||
            preferredDate ||
            undefined,
          notes: notes.trim() || undefined,
        },
        locale,
      );

      if (response.success && response.data) {
        setQuoteSnapshot(response.data);
        scrollToWorkspace();
      } else {
        setFormError(response.error || copy.step4.submitErrorFallback);
      }
    });
  }

  function handleResetQuote() {
    setQuoteSnapshot(null);
    setFormError(null);
    setActiveStep(1);
    setMaxVisitedStep(1);
    scrollToWorkspace();
  }

  const seatsBlocked = Boolean(
    activeStep === 2 &&
      travelMode === "FIXED" &&
      activeDeparture &&
      travelersCount > activeDeparture.seatsRemaining,
  );

  return (
    <div className="w-full">
      {/* Full-bleed Himalayan Navy Header */}
      <header className="page-hero-bleed page-hero-bleed--compact">
        <div className="page-hero-bleed__media" aria-hidden="true">
          <Image
            src={photoUrl("annapurnaFlags", 1600)}
            alt=""
            fill
            priority
            sizes="100vw"
            className="page-hero-bleed__img"
          />
          <div className="page-hero-bleed__veil" />
        </div>

        <div className="page-hero-bleed__inner">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="page-hero-bleed__eyebrow">{copy.heroEyebrow}</p>
              <h1 className="page-hero-bleed__title">{copy.heroTitle}</h1>
              <p className="page-hero-bleed__description">
                {copy.heroSubtitle}
              </p>
            </div>

            {/* Floating Isometric SaaS Illustration Card + Currency Pill Bar */}
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end">
              <div className="hidden w-40 shrink-0 rounded-3xl border border-[var(--glacier)]/35 bg-white/95 p-2 shadow-[0_22px_45px_-12px_rgb(3_9_20/52%)] backdrop-blur-md lg:block">
                <Image
                  src="/images/isometric/step-route-select.png"
                  alt=""
                  width={160}
                  height={160}
                  unoptimized
                  className="aspect-square w-full object-contain"
                />
              </div>

              <div className="surface-glass-dark flex flex-col items-start gap-2 rounded-2xl p-3 sm:items-end">
              <div className="flex items-center gap-1 rounded-xl bg-white/10 p-1">
                {(["USD", "ILS", "NPR"] as CurrencyCode[]).map((c) => {
                  const authoritative = isAuthoritativeCurrency(c);
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCurrency(c)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                        currency === c
                          ? "bg-[var(--glacier)] text-[var(--navy)] shadow-sm"
                          : "text-slate-200 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {c}
                      {!authoritative && (
                        <span className="ms-1 text-[10px] opacity-70">•</span>
                      )}
                    </button>
                  );
                })}
              </div>
              {currency !== "USD" ? (
                <p className="text-[11px] text-[var(--glacier-highlight)]">
                  {copy.currencyDisplayOnlyNote}
                </p>
              ) : (
                <p className="text-[11px] text-slate-300">
                  {copy.currencyAuthoritativeNote}
                </p>
              )}
            </div>
            </div>
          </div>
        </div>
      </header>

      {/* Wizard Container */}
      <div
        ref={workspaceTopRef}
        className="relative z-10 mx-auto -mt-8 max-w-7xl scroll-mt-28 px-4 sm:px-6 lg:px-8"
      >
        <BuilderStepper
          activeStep={activeStep}
          maxVisitedStep={maxVisitedStep}
          quoteSubmitted={Boolean(quoteSnapshot)}
          selectedRouteTitle={
            currentTrip
              ? isHe
                ? currentTrip.titleHe
                : currentTrip.titleEn
              : undefined
          }
          travelersCount={travelersCount}
          effectiveDays={calculation.durationDays}
          selectedAddonsCount={selectedAddonSlugs.length}
          netTotalCents={calculation.netTotal.amountCents}
          locale={locale}
          onSelectStep={goToStep}
          copy={copy}
        />

        {/* Main 2-Column Interactive Grid */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Active Step Workspace */}
          <div className="space-y-6 lg:col-span-7">
            {activeStep === 1 && (
              <StepRouteSelect
                trips={trips}
                departures={departures}
                selectedTripSlug={selectedTripSlug}
                locale={locale}
                copy={copy}
                onSelectTrip={handleSelectTrip}
                onSelectAndContinue={handleSelectTripAndContinue}
              />
            )}

            {activeStep === 2 && (
              <StepPartyDates
                currentTrip={currentTrip}
                tripDepartures={tripDepartures}
                travelMode={travelMode}
                selectedDepartureId={selectedDepartureId}
                preferredDate={preferredDate}
                travelersCount={travelersCount}
                extraDays={extraDays}
                promoCode={promoCode}
                isLocalTraveler={isLocalTraveler}
                pricingRules={pricingRules}
                calculation={calculation}
                locale={locale}
                copy={copy}
                onChangeMode={handleModeChange}
                onSelectDeparture={(id, startDate) => {
                  setSelectedDepartureId(id);
                  if (startDate) {
                    setPreferredDate(startDate);
                  }
                }}
                onChangePreferredDate={setPreferredDate}
                onChangeTravelersCount={setTravelersCount}
                onChangeExtraDays={setExtraDays}
                onChangePromoCode={setPromoCode}
                onChangeLocalTraveler={setIsLocalTraveler}
              />
            )}

            {activeStep === 3 && (
              <StepAddonsCustomize
                addons={addons}
                selectedAddonSlugs={selectedAddonSlugs}
                travelersCount={travelersCount}
                effectiveDurationDays={calculation.durationDays}
                pricingError={pricingError}
                locale={locale}
                copy={copy}
                onToggleAddon={handleToggleAddon}
                onRemoveAddon={handleRemoveAddon}
                onSwapAddon={handleSwapAddon}
                onClearAddons={handleClearAddons}
                onApplyPreset={handleApplyPreset}
                onContinueToReview={() => goToStep(4)}
              />
            )}

            {activeStep === 4 && (
              <StepReviewQuote
                currentTrip={currentTrip}
                travelMode={travelMode}
                preferredDate={preferredDate}
                travelersCount={travelersCount}
                selectedAddonsCount={selectedAddonSlugs.length}
                calculation={calculation}
                pricingError={pricingError}
                customerName={customerName}
                customerEmail={customerEmail}
                customerPhone={customerPhone}
                notes={notes}
                whatsappConsent={whatsappConsent}
                formError={formError}
                isPending={isPending}
                quoteSnapshot={quoteSnapshot}
                locale={locale}
                copy={copy}
                onJumpToStep={goToStep}
                onRemoveAddon={handleRemoveAddon}
                onClearAddons={handleClearAddons}
                onChangeName={setCustomerName}
                onChangeEmail={setCustomerEmail}
                onChangePhone={setCustomerPhone}
                onChangeNotes={setNotes}
                onChangeConsent={setWhatsappConsent}
                onSubmitQuote={handleQuoteSubmit}
                onResetQuote={handleResetQuote}
              />
            )}

            {/* Step Wizard Footer Controls */}
            {!quoteSnapshot && (
              <div className="flex items-center justify-between gap-3">
                {activeStep > 1 ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => goToStep((activeStep - 1) as BuilderStep)}
                    className="h-11 rounded-full border-[var(--border-color)] bg-white px-5 text-xs font-bold text-[var(--navy)] hover:bg-[var(--ice-blue)]"
                  >
                    <ArrowLeft className="size-4 rtl:rotate-180" />
                    <span>{copy.navigation.backBtn}</span>
                  </Button>
                ) : (
                  <div />
                )}

                {activeStep < 4 && (
                  <Button
                    type="button"
                    disabled={Boolean(pricingError) || seatsBlocked}
                    onClick={() => goToStep((activeStep + 1) as BuilderStep)}
                    className="h-11 rounded-full bg-[var(--navy)] px-6 text-xs font-bold text-white shadow-md hover:bg-[var(--mountain-blue)]"
                  >
                    <span>
                      {activeStep === 1
                        ? copy.navigation.continueToStep2
                        : activeStep === 2
                          ? copy.navigation.continueToStep3
                          : copy.navigation.continueToStep4}
                    </span>
                    <ArrowRight className="size-4 rtl:rotate-180" />
                  </Button>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Sticky Dark Summary + Mobile Bottom Drawer */}
          <BuilderLiveSummary
            currentTrip={currentTrip}
            travelersCount={travelersCount}
            selectedCurrency={currency}
            calculation={calculation}
            pricingError={pricingError}
            disableContinue={seatsBlocked}
            activeStep={activeStep}
            quoteSubmitted={Boolean(quoteSnapshot)}
            locale={locale}
            copy={copy}
            onGoToStep={goToStep}
            onScrollToForm={scrollToWorkspace}
            onRemoveAddon={handleRemoveAddon}
            onClearAddons={handleClearAddons}
          />
        </div>
      </div>
    </div>
  );
}
