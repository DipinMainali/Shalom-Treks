"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Check, Mountain, Users, CalendarDays } from "lucide-react";

interface BuilderMotionProps {
  chips: string[];
  daysLabel: string;
  travelersLabel: string;
  previewNote: string;
  routeStart: string;
  routeEnd: string;
}

const dayStops = [8, 10, 12, 14];
const travelerStops = [2, 4, 6, 4];

/**
 * Decorative motion graphic for the trip-builder promo. It shows the kind of
 * controls the builder offers and deliberately displays no prices or claims.
 */
export function BuilderMotion({
  chips,
  daysLabel,
  travelersLabel,
  previewNote,
  routeStart,
  routeEnd,
}: BuilderMotionProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setStep((current) => (current + 1) % dayStops.length),
      2400,
    );
    return () => window.clearInterval(timer);
  }, []);

  const days = dayStops[step];
  const travelers = travelerStops[step];
  const dayProgress = ((days - 8) / 6) * 100;
  const travelerProgress = ((travelers - 1) / 7) * 100;

  return (
    <div className="bm" aria-hidden="true">
      <div className="bm__orbit bm__orbit--one" />
      <div className="bm__orbit bm__orbit--two" />

      <div className="bm__card">
        <svg className="bm__map" viewBox="0 0 520 250" fill="none">
          <defs>
            <linearGradient id="bm-sky" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="rgb(79 195 224 / 22%)" />
              <stop offset="1" stopColor="rgb(79 195 224 / 0%)" />
            </linearGradient>
          </defs>
          <rect width="520" height="250" fill="url(#bm-sky)" />
          <path
            className="bm__ridge bm__ridge--far"
            d="M0 190 70 120 120 160 190 70 260 150 320 95 390 165 450 110 520 170V250H0Z"
          />
          <path
            className="bm__ridge"
            d="M0 215 90 150 150 190 230 112 300 185 370 140 440 195 520 150V250H0Z"
          />
          <path
            id="bm-route"
            className="bm__route"
            d="M28 214C92 196 118 172 168 176S248 132 286 122 366 126 398 84 452 50 486 42"
            pathLength="1"
          />
          <circle className="bm__node" cx="28" cy="214" r="6" />
          <circle className="bm__node" cx="286" cy="122" r="5" />
          <circle className="bm__node bm__node--end" cx="486" cy="42" r="8" />
          <circle className="bm__walker" r="7">
            <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
              <mpath href="#bm-route" />
            </animateMotion>
          </circle>
        </svg>
        <span className="bm__label bm__label--start">{routeStart}</span>
        <span className="bm__label bm__label--end">
          <Mountain className="size-3.5" />
          {routeEnd}
        </span>

        <div className="bm__controls">
          <div className="bm__control">
            <div className="bm__control-head">
              <span>
                <CalendarDays className="size-4" />
                {daysLabel}
              </span>
              <strong key={`d-${days}`} className="bm__value">
                {days}
              </strong>
            </div>
            <div className="bm__track">
              <span
                className="bm__fill"
                style={{ "--p": `${dayProgress}%` } as CSSProperties}
              />
            </div>
          </div>
          <div className="bm__control">
            <div className="bm__control-head">
              <span>
                <Users className="size-4" />
                {travelersLabel}
              </span>
              <strong key={`t-${travelers}`} className="bm__value">
                {travelers}
              </strong>
            </div>
            <div className="bm__track">
              <span
                className="bm__fill"
                style={{ "--p": `${travelerProgress}%` } as CSSProperties}
              />
            </div>
          </div>
        </div>

        <p className="bm__note">{previewNote}</p>
      </div>

      {chips.map((chip, index) => (
        <span
          key={chip}
          className={`bm__chip bm__chip--${index + 1}`}
          data-on={index <= step}
        >
          <Check className="size-3.5" />
          {chip}
        </span>
      ))}
    </div>
  );
}
