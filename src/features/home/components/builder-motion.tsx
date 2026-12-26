"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Check, Mountain, Users, CalendarDays, Compass } from "lucide-react";
import { photoUrl } from "@/features/home/home-images";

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
 * 3D layered artistic showcase for the custom trip builder promotion.
 * Floats transparent background-removed 3D assets directly over real Himalayan
 * trail photography — zero dark square boxes, zero geometric SVGs.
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
      <div className="bm__ambient" />

      <div className="bm__card">
        <div className="bm__stage">
          <Image
            src={photoUrl("khumjungTrail", 1000)}
            alt=""
            fill
            sizes="(max-width: 900px) 100vw, 480px"
            className="bm__bg-photo"
          />
          <div className="bm__stage-veil" />
          <Image
            src="/images/3d/himalayan-peak-island.png"
            alt=""
            width={360}
            height={360}
            unoptimized
            className="bm__diorama"
          />
          <div className="bm__compass-pip">
            <Image
              src="/images/3d/expedition-compass.png"
              alt=""
              width={72}
              height={72}
              unoptimized
              className="bm__compass-img"
            />
          </div>
          <span className="bm__label bm__label--start">
            <Compass className="size-3.5 text-[var(--glacier-highlight)]" />
            {routeStart}
          </span>
          <span className="bm__label bm__label--end">
            <Mountain className="size-3.5" />
            {routeEnd}
          </span>
        </div>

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
