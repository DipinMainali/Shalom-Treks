import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Locale } from "@/lib/i18n/config";
import { formatMoney, createMoney } from "@/lib/money/currency";
import { tripImage } from "@/features/home/home-images";
import {
  ArrowUpRight,
  Calendar,
  Check,
  GitCompareArrows,
  MapPin,
  Mountain,
  Sliders,
  Sparkles,
  Sun,
} from "lucide-react";

export interface TripCardData {
  id: string;
  slug: string;
  titleEn: string;
  titleHe: string;
  summaryEn: string;
  summaryHe: string;
  durationDays: number;
  difficulty: string;
  maxAltitudeMeters: number | null;
  basePriceCents: number;
  featured?: boolean;
  featuredImage?: string | null;
  bestSeasons?: string | null;
  bookingMode?: string | null;
  destination: {
    slug: string;
    nameEn: string;
    nameHe: string;
  };
  category: {
    slug: string;
    nameEn: string;
    nameHe: string;
  };
}

interface TripCardProps {
  trip: TripCardData;
  locale: Locale;
  messages: {
    days: string;
    fromPrice: string;
    perPerson: string;
    viewDetails: string;
    ctaCustomize: string;
    maxAltitude: string;
  };
  compareSlot?: ReactNode;
  isCompared?: boolean;
  onToggleCompare?: () => void;
  compareLabel?: string;
  comparedLabel?: string;
  compact?: boolean;
  isHighlighted?: boolean;
  onHoverChange?: (hovered: boolean) => void;
}

const DIFFICULTY_LABELS: Record<"en" | "he", Record<string, string>> = {
  en: {
    EASY: "Easy",
    MODERATE: "Moderate",
    CHALLENGING: "Challenging",
    DEMANDING: "Demanding",
  },
  he: {
    EASY: "קל",
    MODERATE: "בינוני",
    CHALLENGING: "מאתגר",
    DEMANDING: "תובעני",
  },
};

const DIFFICULTY_LEVELS: Record<string, number> = {
  EASY: 1,
  MODERATE: 2,
  CHALLENGING: 3,
  DEMANDING: 4,
};

const BOOKING_MODE_LABELS: Record<"en" | "he", Record<string, string>> = {
  en: {
    HYBRID: "Group or Private",
    INSTANT: "Instant Departure",
    ENQUIRY_ONLY: "Custom Enquiry",
  },
  he: {
    HYBRID: "קבוצתי או פרטי",
    INSTANT: "יציאה מובטחת",
    ENQUIRY_ONLY: "בהזמנה אישית",
  },
};

export function TripCard({
  trip,
  locale,
  messages,
  compareSlot,
  isCompared = false,
  onToggleCompare,
  compareLabel,
  comparedLabel,
  compact = false,
  isHighlighted = false,
  onHoverChange,
}: TripCardProps) {
  const isHe = locale === "he";
  const title = isHe ? trip.titleHe : trip.titleEn;
  const summary = isHe ? trip.summaryHe : trip.summaryEn;
  const destinationName = isHe
    ? trip.destination.nameHe
    : trip.destination.nameEn;
  const categoryName = isHe ? trip.category.nameHe : trip.category.nameEn;
  const difficultyLabel =
    DIFFICULTY_LABELS[locale][trip.difficulty] ?? trip.difficulty;
  const difficultyLevel = DIFFICULTY_LEVELS[trip.difficulty] ?? 3;
  const bookingModeLabel = trip.bookingMode
    ? (BOOKING_MODE_LABELS[locale][trip.bookingMode] ?? trip.bookingMode)
    : null;
  const formattedPrice = formatMoney(
    createMoney(trip.basePriceCents, "USD"),
    locale,
  );
  const detailHref = `/${locale}/trips/${trip.slug}`;

  if (compact) {
    return (
      <article className="tc tc--compact group">
        <Link href={detailHref} className="tc__media" tabIndex={-1} aria-hidden>
          <Image
            src={tripImage(trip.slug, trip.featuredImage)}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="tc__image"
          />
          <span className="tc__shade" />
          <span className="tc__duration sd-mono tabular-nums">
            <strong dir="ltr">{trip.durationDays}</strong>
            <span>{messages.days}</span>
          </span>
        </Link>

        <div className="tc__badges">
          <span className="tc__pill">
            <MapPin className="size-3" aria-hidden="true" />
            {destinationName}
          </span>
          <span className="tc__pill">
            <span
              className="sd-diff text-white"
              data-level={difficultyLevel}
            >
              <span className="sd-diff__bars" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <span>{difficultyLabel}</span>
            </span>
          </span>
        </div>

        <div className="tc__body">
          <span className="tc__compact-category">{categoryName}</span>
          <Link href={detailHref} className="block">
            <h3 className="tc__title">{title}</h3>
          </Link>
          <p className="tc__compact-summary">{summary}</p>

          <div className="tc__compact-meta">
            {trip.maxAltitudeMeters && (
              <span className="tc__compact-stat sd-mono tabular-nums">
                <Mountain className="size-3.5" aria-hidden="true" />
                <bdi dir="ltr">{trip.maxAltitudeMeters.toLocaleString()}m</bdi>
              </span>
            )}
            {trip.bestSeasons && (
              <span className="tc__compact-season">
                <Sun className="size-3" aria-hidden="true" />
                <span>{trip.bestSeasons}</span>
              </span>
            )}
          </div>

          <div className="tc__compact-footer">
            <span className="tc__compact-price sd-mono tabular-nums">
              <bdi dir="ltr">{formattedPrice}</bdi>
              <small>{messages.perPerson}</small>
            </span>
            <div className="tc__compact-actions">
              <Link
                href={`/${locale}/trip-builder?trip=${trip.slug}`}
                className="tc__compact-customize"
                aria-label={`${isHe ? "התאמה אישית" : "Customize"}: ${title}`}
              >
                <Sliders className="size-3.5" aria-hidden="true" />
                <span>{isHe ? "התאמה" : "Customize"}</span>
              </Link>
              <Link href={detailHref} className="tc__compact-cta">
                <span>{isHe ? "פרטים" : "Explore"}</span>
                <ArrowUpRight
                  className="size-3.5 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`tc group ${isCompared ? "tc--compared" : ""} ${
        isHighlighted ? "ring-2 ring-[var(--ember-500)]" : ""
      }`}
      onMouseEnter={onHoverChange ? () => onHoverChange(true) : undefined}
      onMouseLeave={onHoverChange ? () => onHoverChange(false) : undefined}
    >
      <Link href={detailHref} className="tc__media" tabIndex={-1} aria-hidden>
        <Image
          src={tripImage(trip.slug, trip.featuredImage)}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="tc__image"
        />
        <span className="tc__shade" />
        <span className="tc__duration sd-mono tabular-nums">
          <strong dir="ltr">{trip.durationDays}</strong>
          <span>{messages.days}</span>
        </span>
      </Link>

      <div className="tc__badges">
        <span className="tc__pill">
          <MapPin className="size-3" aria-hidden="true" />
          {destinationName}
        </span>
        <div className="flex items-center gap-1.5">
          <span
            className="tc__pill tc__pill--level"
            data-level={trip.difficulty}
          >
            {difficultyLabel}
          </span>
          {onToggleCompare && (
            <button
              type="button"
              onClick={onToggleCompare}
              data-active={isCompared}
              aria-pressed={isCompared}
              className="tc__compare"
            >
              {isCompared ? (
                <Check className="size-3" aria-hidden="true" />
              ) : (
                <GitCompareArrows className="size-3" aria-hidden="true" />
              )}
              <span>
                {isCompared
                  ? (comparedLabel ?? (isHe ? "בהשוואה" : "Added"))
                  : (compareLabel ?? (isHe ? "השוואה" : "Compare"))}
              </span>
            </button>
          )}
          {compareSlot}
        </div>
      </div>

      <div className="tc__body">
        <div className="flex items-center justify-between gap-2">
          <span className="tc__category">{categoryName}</span>
          <span
            className="sd-diff text-[var(--ink-700)]"
            data-level={difficultyLevel}
          >
            <span className="sd-diff__bars" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <span>{difficultyLabel}</span>
          </span>
        </div>

        <Link href={detailHref} className="block">
          <h3 className="tc__title">{title}</h3>
        </Link>
        <p className="tc__summary">{summary}</p>

        {(trip.bestSeasons || bookingModeLabel) && (
          <div className="tc__tags">
            {trip.bestSeasons && (
              <span className="tc__tag">
                <Sun
                  className="size-3 text-[var(--mountain-blue)]"
                  aria-hidden="true"
                />
                <span>{trip.bestSeasons}</span>
              </span>
            )}
            {bookingModeLabel && (
              <span className="tc__tag">
                <Sparkles
                  className="size-3 text-[var(--mountain-blue)]"
                  aria-hidden="true"
                />
                <span>{bookingModeLabel}</span>
              </span>
            )}
          </div>
        )}

        <div className="tc__meta">
          <span className="sd-mono tabular-nums">
            <Calendar className="size-4" aria-hidden="true" />
            <strong dir="ltr">{trip.durationDays}</strong> {messages.days}
          </span>
          {trip.maxAltitudeMeters && (
            <span className="sd-mono tabular-nums">
              <Mountain className="size-4" aria-hidden="true" />
              <strong dir="ltr">
                {trip.maxAltitudeMeters.toLocaleString()}m
              </strong>{" "}
              {messages.maxAltitude}
            </span>
          )}
        </div>

        <div className="tc__price">
          <span className="tc__from">{messages.fromPrice}</span>
          <span className="tc__amount sd-mono tabular-nums">
            <bdi dir="ltr">{formattedPrice}</bdi>
            <small>{messages.perPerson}</small>
          </span>
        </div>

        <div className="tc__actions">
          <Link href={detailHref} className="tc__btn tc__btn--ghost">
            <span>{messages.viewDetails}</span>
            <ArrowUpRight
              className="size-3.5 rtl:-scale-x-100"
              aria-hidden="true"
            />
          </Link>
          <Link
            href={`/${locale}/trip-builder?trip=${trip.slug}`}
            className="tc__btn tc__btn--solid"
          >
            <Sliders className="size-3.5" aria-hidden="true" />
            <span>{messages.ctaCustomize}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
