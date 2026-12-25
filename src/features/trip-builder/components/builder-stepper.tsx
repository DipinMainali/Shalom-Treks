"use client";

import { Check, Compass, FileCheck2, Lock, Sliders, Users } from "lucide-react";
import {
  BUILDER_STEPS,
  BuilderStep,
  TripBuilderCopy,
  canNavigateToStep,
} from "@/features/trip-builder/trip-builder-copy";

interface BuilderStepperProps {
  activeStep: BuilderStep;
  maxVisitedStep: BuilderStep;
  quoteSubmitted: boolean;
  onSelectStep: (step: BuilderStep) => void;
  copy: TripBuilderCopy;
}

const STEP_ICONS: Record<BuilderStep, typeof Compass> = {
  1: Compass,
  2: Users,
  3: Sliders,
  4: FileCheck2,
};

export function BuilderStepper({
  activeStep,
  maxVisitedStep,
  quoteSubmitted,
  onSelectStep,
  copy,
}: BuilderStepperProps) {
  const progressPercent = quoteSubmitted ? 100 : (activeStep / 4) * 100;

  return (
    <nav
      aria-label={copy.stepsNavAria}
      className="surface-card mb-8 p-3 sm:p-4"
    >
      {/* Mobile Progress Header + Bar */}
      <div className="mb-3 space-y-2 sm:hidden">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[var(--navy)]">
            {copy.stepWord} {activeStep} {copy.stepOfTotal}:{" "}
            <span className="text-[var(--mountain-blue)]">
              {copy.steps[activeStep].shortTitle}
            </span>
          </span>
          <span className="font-mono font-bold text-[var(--secondary-text)]">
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
            className="h-full rounded-full bg-gradient-to-r from-[var(--mountain-blue)] to-[var(--glacier)] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* 4-Step Interactive Pills */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {BUILDER_STEPS.map((stepNum) => {
          const Icon = STEP_ICONS[stepNum];
          const isCurrent = activeStep === stepNum;
          const isCompleted =
            quoteSubmitted ||
            stepNum < activeStep ||
            (stepNum <= maxVisitedStep && stepNum < activeStep);
          const isUnlocked = canNavigateToStep(
            stepNum,
            maxVisitedStep,
            quoteSubmitted,
          );
          const stepInfo = copy.steps[stepNum];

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
              className={`group flex items-center gap-3 rounded-2xl px-3.5 py-3 text-start transition-all ${
                isCurrent
                  ? "bg-[var(--navy)] text-white shadow-md"
                  : isCompleted
                    ? "bg-[var(--glacier)]/12 text-[var(--navy)] hover:bg-[var(--glacier)]/22"
                    : isUnlocked
                      ? "bg-[var(--cloud-white)]/60 text-[var(--navy)] hover:bg-[var(--ice-blue)]/60"
                      : "cursor-not-allowed bg-slate-50 text-slate-400 opacity-70"
              }`}
            >
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-colors ${
                  isCurrent
                    ? "bg-[var(--glacier)] text-[var(--navy)]"
                    : isCompleted
                      ? "bg-[var(--mountain-blue)] text-white"
                      : isUnlocked
                        ? "bg-white text-[var(--navy)] shadow-xs"
                        : "bg-slate-200/70 text-slate-400"
                }`}
              >
                {isCompleted && !isCurrent ? (
                  <Check className="size-4" />
                ) : !isUnlocked ? (
                  <Lock className="size-3.5" />
                ) : (
                  stepNum
                )}
              </span>

              <div className="min-w-0 flex-1">
                <span
                  className={`block text-[10px] font-bold tracking-wider uppercase ${
                    isCurrent
                      ? "text-[var(--glacier-highlight)]"
                      : isUnlocked
                        ? "text-[var(--secondary-text)]"
                        : "text-slate-400"
                  }`}
                >
                  {copy.stepWord} {stepNum}
                </span>
                <span className="block truncate text-xs font-bold sm:text-sm">
                  {stepInfo.shortTitle}
                </span>
              </div>

              <Icon
                className={`hidden size-4 shrink-0 md:block ${
                  isCurrent
                    ? "text-[var(--glacier)]"
                    : isUnlocked
                      ? "text-[var(--mountain-blue)] opacity-65"
                      : "text-slate-300"
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
