import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getGuidesContent } from "@/features/content/guides-content";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { fetchPublicGuidesFromRust } from "@/server/data/rust-catalog-adapter";
import { resolvePageSeoMetadata } from "@/server/db/repositories/seo-repository";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import { photoUrl } from "@/features/home/home-images";
import { PageIntro } from "@/components/ui/page-intro";
import { GuidesExplorerClient } from "@/features/content/components/guides-explorer-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const isHe = locale === "he";
  const { metadata } = await resolvePageSeoMetadata({
    routeKey: "guides",
    locale,
    fallback: {
      title: isHe
        ? "מדריכי טיול, אישורים ובטיחות | שלום טרקס"
        : "Travel Guides, Permits & Safety | Shalom Treks",
      description: isHe
        ? "מדריך מלא למטיילים בנפאל: השוואת אזורי האנאפורנה, אוורסט ולנגטנג, אישורי TIMS ו-ACAP, התאקלמות לגובה, ציוד וכשרות."
        : "Compare Annapurna, Everest, and Langtang regions, prepare TIMS and conservation permits, plan altitude pacing, and review kosher logistics.",
      ogImageUrl: "/images/3d/trek-pack-gear.png",
    },
  });
  return metadata;
}

export default async function GuidesPage({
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
  let content = getGuidesContent(validLocale);
  if (isBackendApiEnabled()) {
    try {
      content = await fetchPublicGuidesFromRust(validLocale);
    } catch {
      // Keep static fallback guides if backend guides endpoint is unavailable.
      content = getGuidesContent(validLocale);
    }
  }
  const isHe = validLocale === "he";
  const guidesSeo = await resolvePageSeoMetadata({
    routeKey: "guides",
    locale: validLocale,
    fallback: {
      title: messages.guidesTitle,
      description: messages.guidesSubtitle,
    },
  });

  return (
    <main className="w-full">
      <JsonLdScript data={guidesSeo.jsonLd} />
      <PageIntro
        compact
        alignment="center"
        eyebrow={messages.guidesEyebrow}
        title={messages.guidesTitle}
        description={messages.guidesSubtitle}
        backgroundImage={photoUrl("khumjungTrail", 1600)}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navGuides },
        ]}
        actions={
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#guides-directory" className="sd-btn sd-btn--ember sd-btn--sm">
              {isHe ? "צוות המדריכים" : "Meet the Guides"}
            </a>
            <a href="#kosher" className="sd-btn sd-btn--glass sd-btn--sm">
              {isHe ? "כשרות ושבת" : "Kosher & Shabbat"}
            </a>
          </div>
        }
      >
        <div className="mb-2 flex justify-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-[var(--glacier-highlight)]/25 bg-[var(--navy)]/55 px-4 py-1.5 backdrop-blur-md">
            <Image
              src="/images/3d/trek-pack-gear.png"
              alt=""
              width={56}
              height={56}
              unoptimized
              className="art-3d-cutout -my-2 size-14 shrink-0"
            />
            <span className="text-start text-xs font-semibold text-white/95">
              {isHe ? "הכנה מקצועית לטרק בגובה רב" : "Field-tested altitude & permit handbook"}
            </span>
          </div>
        </div>
      </PageIntro>

      <GuidesExplorerClient
        locale={validLocale}
        content={content}
        cta={{
          title: messages.guidesCtaTitle,
          desc: messages.guidesCtaDesc,
          builderBtn: messages.guidesCtaBuilder,
          enquiryBtn: messages.guidesCtaEnquiry,
        }}
      />
    </main>
  );
}
