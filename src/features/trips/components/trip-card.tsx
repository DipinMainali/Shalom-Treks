import Image from "next/image";
import Link from "next/link";
import { Locale } from "@/lib/i18n/config";
import { formatMoney, createMoney } from "@/lib/money/currency";
import { tripImage } from "@/features/home/home-images";
import {
  ArrowUpRight,
  Calendar,
  MapPin,
  Mountain,
  Sliders,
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
}

export function TripCard({ trip, locale, messages }: TripCardProps) {
  const isHe = locale === "he";
  const title = isHe ? trip.titleHe : trip.titleEn;
  const summary = isHe ? trip.summaryHe : trip.summaryEn;
  const destinationName = isHe
    ? trip.destination.nameHe
    : trip.destination.nameEn;
  const categoryName = isHe ? trip.category.nameHe : trip.category.nameEn;
  const formattedPrice = formatMoney(
    createMoney(trip.basePriceCents, "USD"),
    locale,
  );
  const detailHref = `/${locale}/trips/${trip.slug}`;

  return (
    <article className="tc group">
      <Link href={detailHref} className="tc__media" tabIndex={-1} aria-hidden>
        <Image
          src={tripImage(trip.slug, trip.featuredImage)}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="tc__image"
        />
        <span className="tc__shade" />
        <span className="tc__duration">
          <strong>{trip.durationDays}</strong>
          <span>{messages.days}</span>
        </span>
      </Link>

      <div className="tc__badges">
        <span className="tc__pill">
          <MapPin className="size-3" aria-hidden="true" />
          {destinationName}
        </span>
        <span className="tc__pill tc__pill--level" data-level={trip.difficulty}>
          {trip.difficulty}
        </span>
      </div>

      <div className="tc__body">
        <span className="tc__category">{categoryName}</span>
        <Link href={detailHref} className="block">
          <h3 className="tc__title">{title}</h3>
        </Link>
        <p className="tc__summary">{summary}</p>

        <div className="tc__meta">
          <span>
            <Calendar className="size-4" aria-hidden="true" />
            <strong>{trip.durationDays}</strong> {messages.days}
          </span>
          {trip.maxAltitudeMeters && (
            <span>
              <Mountain className="size-4" aria-hidden="true" />
              <strong>{trip.maxAltitudeMeters.toLocaleString()}m</strong>{" "}
              {messages.maxAltitude}
            </span>
          )}
        </div>

        <div className="tc__price">
          <span className="tc__from">{messages.fromPrice}</span>
          <span className="tc__amount">
            {formattedPrice}
            <small>{messages.perPerson}</small>
          </span>
        </div>

        <div className="tc__actions">
          <Link href={detailHref} className="tc__btn tc__btn--ghost">
            <span>{messages.viewDetails}</span>
            <ArrowUpRight className="size-3.5 rtl:-scale-x-100" aria-hidden="true" />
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
