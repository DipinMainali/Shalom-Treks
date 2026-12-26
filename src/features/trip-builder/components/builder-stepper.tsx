"use client";

import Image from "next/image";
import { Check, Lock } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { createMoney, formatMoney } from "@/lib/money/currency";
import {
  BUILDER_STEPS,
  BuilderStep,
  TripBuilderCopy,
  canNavigateToStep,
} from "@/features/trip-builder/trip-builder-copy";
import { STEP_ISOMETRIC_ART } from "@/features/trip-builder/isometric-art";

interface BuilderStepperProps {
  activeStep: BuilderStep;
  maxVisitedStep: BuilderStep;
  quoteSubmitted: boolean;
  selectedRouteTitle?: string;
  travelersCount: number;
  effectiveDays: number;
  selectedAddonsCount: number;
  netTotalCents: number;
  locale: Locale;
  onSelectStep: (step: BuilderStep) => void;
  copy: TripBuilderCopy;
}

export function BuilderStepper({
  activeStep,
  maxVisitedStep,
  quoteSubmitted,
  selectedRouteTitle,
  travelersCount,
  effectiveDays,
  selectedAddonsCount,
  netTotalCents,
  locale,
  onSelectStep,
  copy,
}: BuilderStepperProps) {
  const progressPercent = quoteSubmitted ? 100 : (activeStep / 4) * 100;

  function getStepMicroSummary(stepNum: BuilderStep): string {
    switch (stepNum) {
      case 1:
        return selectedRouteTitle || copy.stepperUnsetRoute;
      case 2:
        return `${travelersCount} ${copy.summary.travelersUnit} · ${effectiveDays} ${copy.summary.daysUnit}`;
      case 3:
        if (selectedAddonsCount === 1) {
          return locale === "he" ? "שדרוג 1" : "1 upgrade";
        }
        return `${selectedAddonsCount} ${copy.stepperAddonsCountSuffix}`;
      case 4:
        return formatMoney(createMoney(netTotalCents, "USD"), locale);
    }
  }

  return (
    <nav
      aria-label={copy.stepsNavAria}
      className="mb-8 rounded-3xl border border-white/85 bg-white/92 p-3.5 shadow-[0_18px_40px_-16px_rgb(11_22_40/14%)] backdrop-blur-xl sm:p-4"
    >
      {/* Unified Progress Header + Bar */}
      <div className="mb-3.5 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[var(--navy)]">
            {copy.stepperProgressLabel}:{" "}
            <span className="text-[var(--mountain-blue)]">
              {copy.stepWord} {activeStep} {copy.stepOfTotal} —{" "}
              {copy.steps[activeStep].shortTitle}
            </span>
          </span>
          <span className="font-mono font-bold text-[var(--mountain-blue)] tabular-nums">
            {Math.round(progressPercent)}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={Math.round(progressPercent)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 w-full overflow-hidden rounded-full bg-[var(--ice-blue)]"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[var(--mountain-blue)] to-[var(--glacier)] transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* 4-Step Interactive Isometric 3D Cards */}
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {BUILDER_STEPS.map((stepNum) => {
          const isCurrent = activeStep === stepNum;
          const isCompleted = quoteSubmitted || stepNum < activeStep;
          const isUnlocked = canNavigateToStep(
            stepNum,
            maxVisitedStep,
            quoteSubmitted,
          );
          const stepInfo = copy.steps[stepNum];
          const artSrc = STEP_ISOMETRIC_ART[stepNum];
          const microSummary = getStepMicroSummary(stepNum);

          return (
            <button
              key={stepNum}
              type="button"
              disabled={!isUnlocked}
              aria-current={isCurrent ? "step" : undefined}
              onClick={() => {
                if (isUnlocked) {
                  onSelectStep(stepNum);
                }
              }}
              className={`group flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-start transition-all ${
                isCurrent
                  ? "border-[var(--glacier)]/55 bg-[var(--navy)] text-white shadow-[0_12px_28px_-10px_rgb(11_22_40/45%)]"
                  : isCompleted
                    ? "border-[var(--glacier)]/35 bg-[var(--glacier)]/10 text-[var(--navy)] hover:border-[var(--glacier)]/70 hover:bg-[var(--glacier)]/18"
                    : isUnlocked
                      ? "border-[var(--border-color)]/80 bg-[var(--cloud-white)]/80 text-[var(--navy)] hover:border-[var(--mountain-blue)]/40 hover:bg-[var(--ice-blue)]/65"
                      : "cursor-not-allowed border-[var(--border-color)]/45 bg-slate-50/90 text-slate-400 opacity-75"
              }`}
            >
              <div
                className={`relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl p-0.5 transition-all ${
                  isCurrent
                    ? "bg-white ring-2 ring-[var(--glacier)] shadow-sm"
                    : isCompleted
                      ? "bg-white shadow-2xs"
                      : "bg-white/95"
                }`}
              >
                <Image
                  src={artSrc}
                  alt=""
                  width={44}
                  height={44}
                  unoptimized
                  className={`size-11 object-contain transition-transform duration-300 group-hover:scale-105 ${
                    !isUnlocked ? "grayscale opacity-60" : ""
                  }`}
                />
                {isCompleted && !isCurrent && (
                  <span className="absolute -end-1 -top-1 flex size-4 items-center justify-center rounded-full bg-[var(--mountain-blue)] text-white shadow-xs">
                    <Check className="size-2.5" />
                  </span>
                )}
                {!isUnlocked && (
                  <span className="absolute -end-1 -top-1 flex size-4 items-center justify-center rounded-full bg-slate-200 text-slate-500">
                    <Lock className="size-2.5" />
                  </span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <span
                  className={`block text-[10px] font-bold tracking-wider uppercase ${
                    isCurrent
                      ? "text-[var(--glacier-highlight)]"
                      : isUnlocked
                        ? "text-[var(--mountain-blue)]"
                        : "text-slate-400"
                  }`}
                >
                  {copy.stepWord} {stepNum}
                </span>
                <span className="block truncate text-xs font-extrabold sm:text-sm">
                  {stepInfo.shortTitle}
                </span>
                <span
                  dir={stepNum === 4 ? "ltr" : undefined}
                  className={`mt-0.5 block truncate text-[10px] font-medium tabular-nums ${
                    isCurrent
                      ? "text-slate-300"
                      : isUnlocked
                        ? "text-[var(--secondary-text)]"
                        : "text-slate-400"
                  }`}
                >
                  {microSummary}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
