"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useState,
  type CSSProperties,
} from "react";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

export interface CarouselDestination {
  slug: string;
  href: string;
  name: string;
  description: string;
  tripCount: number;
  image: string;
}

interface DestinationCarouselProps {
  items: CarouselDestination[];
  tripsLabel: string;
  previousLabel: string;
  nextLabel: string;
}

function wrapOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

/**
 * Rotating 3D coverflow of destinations. Auto-advances, pauses on
 * hover/focus, and stays still for users who prefer reduced motion.
 */
export function DestinationCarousel({
  items,
  tripsLabel,
  previousLabel,
  nextLabel,
}: DestinationCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const total = items.length;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const go = useCallback(
    (delta: number) => setActive((current) => (current + delta + total) % total),
    [total],
  );

  useEffect(() => {
    if (paused || reducedMotion || total < 2) return;
    const timer = window.setInterval(() => go(1), 4800);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, total, go]);

  if (total === 0) return null;

  return (
    <div
      className="dest-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="dest-carousel__stage">
        {items.map((item, index) => {
          const offset = wrapOffset(index, active, total);
          const isActive = offset === 0;
          return (
            <Link
              key={item.slug}
              href={item.href}
              className="dest-card"
              data-active={isActive}
              aria-hidden={Math.abs(offset) > 1 ? true : undefined}
              tabIndex={Math.abs(offset) > 1 ? -1 : 0}
              style={
                {
                  "--offset": offset,
                  "--abs": Math.abs(offset),
                  zIndex: 10 - Math.abs(offset),
                } as CSSProperties
              }
              onClick={(event) => {
                if (!isActive) {
                  event.preventDefault();
                  setActive(index);
                }
              }}
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(max-width: 768px) 80vw, 420px"
                className="dest-card__image"
              />
              <span className="dest-card__shade" />
              <span className="dest-card__pin">
                <MapPin className="size-3.5" aria-hidden="true" />
                {item.tripCount} {tripsLabel}
              </span>
              <span className="dest-card__body">
                <span className="dest-card__title">{item.name}</span>
                <span className="dest-card__text">{item.description}</span>
                <span className="dest-card__more">
                  <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                </span>
              </span>
            </Link>
          );
        })}
      </div>

      {total > 1 && (
        <div className="dest-carousel__controls">
          <button
            type="button"
            className="dest-carousel__arrow"
            aria-label={previousLabel}
            onClick={() => go(-1)}
          >
            <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden="true" />
          </button>
          <div className="dest-carousel__dots" role="tablist">
            {items.map((item, index) => (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={item.name}
                className="dest-carousel__dot"
                data-active={index === active}
                onClick={() => setActive(index)}
              />
            ))}
          </div>
          <button
            type="button"
            className="dest-carousel__arrow"
            aria-label={nextLabel}
            onClick={() => go(1)}
          >
            <ChevronRight className="size-5 rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
