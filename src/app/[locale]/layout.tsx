import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { notFound } from "next/navigation";
import {
  Frank_Ruhl_Libre,
  Fraunces,
  Heebo,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import {
  isLocale,
  localeDirection,
  locales,
  type Locale,
} from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ChatWidget } from "@/features/chat/components/chat-widget";
import "../globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-display-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans-latin",
  display: "swap",
});

const frankRuhlLibre = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  weight: ["500", "700", "800"],
  variable: "--font-hebrew-serif",
  display: "swap",
});

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-hebrew",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-mono-code",
  display: "swap",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale === "he") {
    return {
      title: "שלום טרקס — טרקים וטיולים בהתאמה אישית בנפאל",
      description:
        "פלטפורמת הטרקים והטיולים המובילה למטיילים ישראלים ובינלאומיים בנפאל. בחירה שלכם — מסלול מומלץ או הרכבה אישית עם תמחור שקוף.",
    };
  }
  return {
    title: "Shalom Treks — Custom Himalayan Treks & Tours",
    description:
      "Specialized Nepal trekking and tours platform for Israeli and international travelers. Choice of yours — follow a recommended route or customize your own with live pricing.",
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const messages = getMessages(locale as Locale);

  return (
    <html
      lang={locale}
      dir={localeDirection(locale as Locale)}
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${plusJakarta.variable} ${frankRuhlLibre.variable} ${heebo.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-background text-foreground selection:bg-glacier/30 selection:text-navy m-0 flex min-h-screen w-full flex-col justify-between overflow-x-clip p-0 antialiased">
        <Suspense
          fallback={
            <div className="site-header--fallback">
              <div className="site-header__frame">
                <div className="site-header__panel" />
              </div>
            </div>
          }
        >
          <Header
            locale={locale as Locale}
            messages={{
              brand: messages.brand,
              navTagline: messages.navTagline,
              navHome: messages.navHome,
              navTrips: messages.navTrips,
              navDestinations: messages.navDestinations,
              navGuides: messages.navGuides,
              navPortal: messages.navPortal,
              navEnquiry: messages.navEnquiry,
              navAbout: messages.navAbout,
              navContact: messages.navContact,
              navTripBuilder: messages.navTripBuilder,
              planYourTrip: messages.planYourTrip,
              languageSelector: messages.languageSelector,
              currencySelector: messages.currencySelector,
              currencyAppliedNote: messages.currencyAppliedNote,
              currencyAppliedLabel: messages.currencyAppliedLabel,
              currencyDisplayOnly: messages.currencyDisplayOnly,
              switchLanguage: messages.switchLanguage,
              menuOpen: messages.menuOpen,
              menuClose: messages.menuClose,
              mainNavigation: messages.mainNavigation,
              navGroupTreks: messages.navGroupTreks,
              navGroupTrust: messages.navGroupTrust,
              navStories: messages.navStories,
              navMyTrip: messages.navMyTrip,
              navAllTreks: messages.navAllTreks,
              navFindMyTrek: messages.navFindMyTrek,
              navCompareTreks: messages.navCompareTreks,
              navReadinessCheck: messages.navReadinessCheck,
              navSeasonPlanner: messages.navSeasonPlanner,
              navGroupDepartures: messages.navGroupDepartures,
              navSafetyCenter: messages.navSafetyCenter,
              navNepalRules: messages.navNepalRules,
              navHonestPricing: messages.navHonestPricing,
              navGuidesPrep: messages.navGuidesPrep,
              navVerifiedReviews: messages.navVerifiedReviews,
              navImpactPorters: messages.navImpactPorters,
              navAboutCredentials: messages.navAboutCredentials,
              navPackingList: messages.navPackingList,
              navMobileGroupPlan: messages.navMobileGroupPlan,
              navMobileGroupTrust: messages.navMobileGroupTrust,
              navMobileGroupAccount: messages.navMobileGroupAccount,
            }}
          />
        </Suspense>
        <div className="site-content m-0 w-full flex-1">{children}</div>
        <Footer
          locale={locale as Locale}
          messages={{
            brand: messages.brand,
            motto: messages.motto,
            israeliTravelerTrust: messages.israeliTravelerTrust,
            israeliTravelerDesc: messages.israeliTravelerDesc,
            hebrewSupportBadge: messages.hebrewSupportBadge,
            featureChoiceDesc: messages.featureChoiceDesc,
            footerDescription: messages.footerDescription,
            footerLocation: messages.footerLocation,
            footerTagline: messages.footerTagline,
            footerLicenseLine: messages.footerLicenseLine,
            footerLanguages: messages.footerLanguages,
            footerRights: messages.footerRights,
            footerColPlan: messages.footerColPlan,
            footerColTrust: messages.footerColTrust,
            footerColCommunity: messages.footerColCommunity,
            footerColHelp: messages.footerColHelp,
            footerWhatsApp: messages.footerWhatsApp,
            navAllTreks: messages.navAllTreks,
            navFindMyTrek: messages.navFindMyTrek,
            navReadinessCheck: messages.navReadinessCheck,
            navSeasonPlanner: messages.navSeasonPlanner,
            navCompareTreks: messages.navCompareTreks,
            navTripBuilder: messages.navTripBuilder,
            navDestinations: messages.navDestinations,
            navAboutCredentials: messages.navAboutCredentials,
            navSafetyCenter: messages.navSafetyCenter,
            navHonestPricing: messages.navHonestPricing,
            navVerifiedReviews: messages.navVerifiedReviews,
            navNepalRules: messages.navNepalRules,
            navGuidesPrep: messages.navGuidesPrep,
            navGroupDepartures: messages.navGroupDepartures,
            navStories: messages.navStories,
            navImpactPorters: messages.navImpactPorters,
            navMyTrip: messages.navMyTrip,
            navPackingList: messages.navPackingList,
            navPolicies: messages.navPolicies,
            navEnquiry: messages.navEnquiry,
            navLiveTrackerPreview: messages.navLiveTrackerPreview,
            navFamilySharePreview: messages.navFamilySharePreview,
            navMemoriesPreview: messages.navMemoriesPreview,
          }}
        />
        <ChatWidget
          locale={locale as Locale}
          messages={{
            chatTitle: messages.chatTitle || "Shalom Mountain AI Guide",
            chatSubtitle:
              messages.chatSubtitle || "Verified Himalayan knowledge",
            chatPlaceholder:
              messages.chatPlaceholder ||
              "Ask about routes, permits, kosher food...",
            chatQuickPromptsTitle:
              messages.chatQuickPromptsTitle || "Suggested Topics",
            chatHandoverBtn: messages.chatHandoverBtn || "Connect on WhatsApp",
            chatOnlineStatus: messages.chatOnlineStatus || "Online",
          }}
        />
      </body>
    </html>
  );
}
