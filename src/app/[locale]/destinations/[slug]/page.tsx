import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import {
  getAllDestinations,
  getDestinationBySlug,
} from "@/server/db/repositories/destination-repository";
import { TripCard } from "@/features/trips/components/trip-card";
import { PageIntro } from "@/components/ui/page-intro";
import { Sliders, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  if (!process.env.DATABASE_URL) {
    return [];
  }
  try {
    const destinations = await getAllDestinations();
    return locales.flatMap((locale) =>
      destinations.map((d) => ({
        locale,
        slug: d.slug,
      })),
    );
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const dest = await getDestinationBySlug(slug);
  if (!dest) return { title: "Region Not Found — Shalom Treks" };
  const isHe = locale === "he";
  return {
    title: `${isHe ? dest.nameHe : dest.nameEn} — Shalom Treks`,
    description: isHe ? dest.descriptionHe : dest.descriptionEn,
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const isHe = validLocale === "he";

  const destination = await getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const name = isHe ? destination.nameHe : destination.nameEn;
  const desc = isHe ? destination.descriptionHe : destination.descriptionEn;

  return (
    <main className="w-full pb-16">
      <PageIntro
        eyebrow={messages.navDestinations}
        title={name}
        description={desc}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navDestinations, href: `/${validLocale}/destinations` },
          { label: name },
        ]}
        rightSlot={
          <Link
            href={`/${validLocale}/trip-builder`}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--glacier)] px-5 py-3 text-xs font-extrabold text-[var(--navy)] shadow-lg transition hover:bg-[var(--glacier-highlight)]"
          >
            <Sliders className="size-4" />
            <span>{messages.ctaCustomize}</span>
            <ArrowRight className="size-3.5 rtl:rotate-180" />
          </Link>
        }
      />

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <span className="eyebrow">
              {messages.destinationAvailableRoutes}
            </span>
            <h2 className="editorial-heading mt-1.5 text-2xl font-semibold text-[var(--navy)] sm:text-3xl">
              {isHe ? `מסלולים מובילים באזור ${name}` : `Featured Routes in ${name}`}
            </h2>
          </div>
        </div>

        <div className="trip-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {destination.trips.map((trip) => {
            const tripWithMeta = {
              ...trip,
              destination: {
                slug: destination.slug,
                nameEn: destination.nameEn,
                nameHe: destination.nameHe,
              },
            };
            return (
              <TripCard
                key={trip.id}
                trip={tripWithMeta}
                locale={validLocale}
                messages={messages}
              />
            );
          })}
        </div>
      </div>
    </main>
  );
}
