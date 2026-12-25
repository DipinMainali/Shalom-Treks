import Image from "next/image";
import Link from "next/link";
import { Locale } from "@/lib/i18n/config";
import { getHomeCopy } from "@/features/home/home-content";
import {
  Globe2,
  HeartHandshake,
  Languages,
  MapPin,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";

interface FooterProps {
  locale: Locale;
  messages: {
    brand: string;
    motto: string;
    footerText: string;
    israeliTravelerTrust: string;
    israeliTravelerDesc: string;
    hebrewSupportBadge: string;
    featureChoiceDesc: string;
    footerDescription: string;
    footerExplore: string;
    footerCompany: string;
    footerLocation: string;
    navTrips: string;
    navDestinations: string;
    navGuides: string;
    navPortal: string;
    navTripBuilder: string;
    navEnquiry: string;
    navAbout: string;
    navContact: string;
  };
}

export function Footer({ locale, messages }: FooterProps) {
  const copy = getHomeCopy(locale).footer;

  return (
    <footer className="site-footer sf">
      {/* Israel × Nepal panorama melts into the navy footer, no hard edge. */}
      <div className="pano" aria-hidden="true">
        <Image
          src="/israel-nepal-flag-panorama.png"
          alt=""
          width={2172}
          height={724}
          sizes="100vw"
          className="pano__img pano__img--flag"
        />
      </div>
      <div className="tone-fade tone-fade--to-dark" aria-hidden="true" />

      <div className="sf__body">
        <div className="container-home">
          <div className="sf__trust">
            <div className="sf__trust-item">
              <span className="sf__trust-icon">
                <ShieldCheck className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h4>{messages.israeliTravelerTrust}</h4>
                <p>{messages.israeliTravelerDesc}</p>
              </div>
            </div>
            <div className="sf__trust-item">
              <span className="sf__trust-icon">
                <HeartHandshake className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h4>{messages.motto}</h4>
                <p>{messages.featureChoiceDesc}</p>
              </div>
            </div>
            <div className="sf__trust-item">
              <span className="sf__trust-icon">
                <MessageSquare className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h4>{messages.hebrewSupportBadge}</h4>
                <p>{messages.footerDescription}</p>
              </div>
            </div>
          </div>

          <div className="sf__grid">
            <div>
              <Image
                src="/shalom_treks_logo.svg"
                alt={messages.brand}
                width={176}
                height={41}
                className="sf__logo"
              />
              <p className="sf__about">{messages.footerDescription}</p>
              <div className="sf__chips">
                <span className="sf__chip">
                  <Languages className="size-3.5" aria-hidden="true" />
                  {copy.languages}
                </span>
                <span className="sf__chip">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {messages.footerLocation}
                </span>
              </div>
            </div>

            <div>
              <h4 className="sf__heading">{messages.footerExplore}</h4>
              <ul className="sf__links">
                <li>
                  <Link href={`/${locale}/trips`}>{messages.navTrips}</Link>
                </li>
                <li>
                  <Link href={`/${locale}/destinations`}>
                    {messages.navDestinations}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/trip-builder`}>
                    {messages.navTripBuilder}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/enquiry`}>{messages.navEnquiry}</Link>
                </li>
                <li>
                  <Link href={`/${locale}/guides`}>{messages.navGuides}</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="sf__heading">{copy.planHeading}</h4>
              <ul className="sf__links">
                <li>
                  <Link href={`/${locale}/portal`}>{messages.navPortal}</Link>
                </li>
                <li>
                  <Link href={`/${locale}#how-it-works`}>
                    {copy.howItWorks}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}#gallery`}>{copy.gallery}</Link>
                </li>
                <li>
                  <Link href={`/${locale}#faq`}>{copy.faq}</Link>
                </li>
                <li>
                  <Link href={`/${locale}/policies`}>
                    {locale === "he" ? "מדיניות ותנאים" : "Policies & Terms"}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="sf__heading">{messages.footerCompany}</h4>
              <ul className="sf__links">
                <li>
                  <Link href={`/${locale}/about`}>{messages.navAbout}</Link>
                </li>
                <li>
                  <Link href={`/${locale}/contact`}>{copy.whatsapp}</Link>
                </li>
              </ul>
              <h4 className="sf__heading" style={{ marginTop: "1.75rem" }}>
                {copy.contactHeading}
              </h4>
              <p className="sf__contact">
                <MapPin className="size-4" aria-hidden="true" />
                <span>{messages.footerLocation}</span>
              </p>
            </div>
          </div>

          <div className="sf__bottom">
            <p>
              {messages.footerText} {copy.rights}
            </p>
            <div className="sf__lang">
              <Globe2 className="size-4" aria-hidden="true" />
              <Link href="/en" hrefLang="en" lang="en">
                English
              </Link>
              <Link href="/he" hrefLang="he" lang="he">
                עברית
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
