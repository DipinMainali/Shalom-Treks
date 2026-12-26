import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import {
  getAllDestinations,
  getDestinationBySlug,
} from "@/server/db/repositories/destination-repository";
import { destinationImage } from "@/features/home/home-images";
import { TripCard } from "@/features/trips/components/trip-card";
import { PageIntro } from "@/components/ui/page-intro";
import {
  Sliders,
  ArrowRight,
  Compass,
  FileCheck2,
  MapPin,
} from "lucide-react";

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
  const heroBg = destinationImage(destination.slug, destination.heroImage, 1600);

  return (
    <main className="w-full">
      <PageIntro
        compact
        eyebrow={messages.navDestinations}
        title={name}
        description={desc}
        backgroundImage={heroBg}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          {
            label: messages.navDestinations,
            href: `/${validLocale}/destinations`,
          },
          { label: name },
        ]}
        metaChips={[
          {
            label: `${destination.trips.length} ${isHe ? "מסלולים" : "routes"}`,
            icon: <Compass className="size-3.5" aria-hidden="true" />,
          },
          {
            label: name,
            icon: <MapPin className="size-3.5" aria-hidden="true" />,
          },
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

      <div className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <span className="eyebrow">
              {messages.destinationAvailableRoutes}
            </span>
            <h2 className="editorial-heading mt-1.5 text-2xl font-semibold text-[var(--navy)] sm:text-3xl">
              {isHe
                ? `מסלולים מובילים באזור ${name}`
                : `Featured Routes in ${name}`}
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

      {/* Alternating Dark Readiness Strip */}
      <section className="sec sec--dark">
        <div className="container-home">
          <div className="surface-glass-dark flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-2xl">
              <span className="sec-eyebrow">
                {isHe ? "הכנה למסלול" : "Corridor Readiness"}
              </span>
              <h2 className="sec-title mt-2 text-2xl sm:text-3xl">
                {isHe
                  ? `מתכננים יציאה לאזור ${name}?`
                  : `Preparing for ${name}?`}
              </h2>
              <p className="sec-sub mt-3 text-sm sm:text-base">
                {isHe
                  ? "בדקו את דרישות האישורים והתאקלמות הגובה, או שלחו לנו פנייה למסלול פרטי בתאריכים שלכם."
                  : "Review official trail permits and acclimatization guidance, or send a custom enquiry for tailored dates."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/${validLocale}/guides#permits`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--glacier)] px-6 text-xs font-extrabold text-[var(--navy)] shadow-lg transition hover:bg-[var(--glacier-highlight)]"
              >
                <FileCheck2 className="size-4" aria-hidden="true" />
                <span>
                  {isHe ? "מדריך אישורים ובטיחות" : "Permits & Safety Guide"}
                </span>
              </Link>
              <Link
                href={`/${validLocale}/enquiry`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-xs font-bold text-white transition hover:border-[var(--glacier)] hover:bg-white/15"
              >
                <span>{messages.navEnquiry}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
