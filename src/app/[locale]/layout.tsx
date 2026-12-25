import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { notFound } from "next/navigation";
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
    >
      <body className="bg-background text-foreground selection:bg-glacier/30 selection:text-navy flex min-h-screen flex-col justify-between antialiased">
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
            }}
          />
        </Suspense>
        <div className="site-content flex-1">{children}</div>
        <Footer
          locale={locale as Locale}
          messages={{
            brand: messages.brand,
            motto: messages.motto,
            footerText: messages.footerText,
            israeliTravelerTrust: messages.israeliTravelerTrust,
            israeliTravelerDesc: messages.israeliTravelerDesc,
            hebrewSupportBadge: messages.hebrewSupportBadge,
            featureChoiceDesc: messages.featureChoiceDesc,
            footerDescription: messages.footerDescription,
            footerExplore: messages.footerExplore,
            footerCompany: messages.footerCompany,
            footerLocation: messages.footerLocation,
            navTrips: messages.navTrips,
            navDestinations: messages.navDestinations,
            navGuides: messages.navGuides,
            navPortal: messages.navPortal,
            navTripBuilder: messages.navTripBuilder,
            navEnquiry: messages.navEnquiry,
            navAbout: messages.navAbout,
            navContact: messages.navContact,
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
