import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getAllDestinations } from "@/server/db/repositories/destination-repository";
import { destinationImage } from "@/features/home/home-images";
import { PageIntro } from "@/components/ui/page-intro";
import { MapPin, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Destinations & Regions — Shalom Treks",
  description:
    "Explore the premiere trekking regions of Nepal: Annapurna, Everest Khumbu, and Langtang.",
};

export default async function DestinationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const isHe = validLocale === "he";

  const destinations = await getAllDestinations();

  return (
    <main className="w-full pb-16">
      <PageIntro
        eyebrow={messages.navDestinations}
        title={messages.destinationsHeading}
        description={messages.destinationsSubheading}
      />

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {destinations.map((dest) => {
            const name = isHe ? dest.nameHe : dest.nameEn;
            const desc = isHe ? dest.descriptionHe : dest.descriptionEn;
            const heroPhoto = destinationImage(dest.slug, dest.heroImage, 1000);

            return (
              <article
                key={dest.slug}
                className="surface-card group flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden bg-[var(--navy)]">
                    <Image
                      src={heroPhoto}
                      alt={name}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/85 via-[var(--navy)]/20 to-transparent" />
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[var(--navy)]/65 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                        <MapPin
                          className="size-3 text-[var(--glacier)]"
                          aria-hidden="true"
                        />
                        {name}
                      </span>
                      <span className="rounded-full bg-[var(--glacier)] px-2.5 py-0.5 text-[10px] font-extrabold text-[var(--navy)]">
                        {dest.trips.length} {isHe ? "מסלולים" : "routes"}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h2 className="editorial-heading text-2xl font-semibold text-[var(--navy)]">
                      {name}
                    </h2>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--secondary-text)] sm:text-sm">
                      {desc}
                    </p>

                    <div className="mt-5 border-t border-[var(--border-color)] pt-4">
                      <span className="mb-2 block text-[11px] font-bold tracking-wider uppercase text-[var(--secondary-text)]">
                        {messages.destinationAvailableRoutes}
                      </span>
                      <ul className="space-y-1.5 text-xs text-[var(--navy)]/85">
                        {dest.trips.map((t) => (
                          <li key={t.id} className="flex items-center gap-2">
                            <span className="size-1.5 shrink-0 rounded-full bg-[var(--glacier)]" />
                            <span>{isHe ? t.titleHe : t.titleEn}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-1">
                  <Link
                    href={`/${validLocale}/destinations/${dest.slug}`}
                    className="flex items-center justify-between rounded-full bg-[var(--navy)] px-5 py-3 text-xs font-bold text-white transition-all hover:bg-[var(--mountain-blue)]"
                  >
                    <span>
                      {(dest.trips.length === 1
                        ? messages.destinationExploreOne
                        : messages.destinationExploreMany
                      ).replace("{count}", String(dest.trips.length))}
                    </span>
                    <ArrowRight className="size-3.5 text-[var(--glacier-highlight)] rtl:rotate-180" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
