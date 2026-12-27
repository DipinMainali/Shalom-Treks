import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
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
    israeliTravelerTrust: string;
    israeliTravelerDesc: string;
    hebrewSupportBadge: string;
    featureChoiceDesc: string;
    footerDescription: string;
    footerLocation: string;
    footerTagline: string;
    footerLicenseLine: string;
    footerLanguages: string;
    footerRights: string;
    footerColPlan: string;
    footerColTrust: string;
    footerColCommunity: string;
    footerColHelp: string;
    footerWhatsApp: string;
    navAllTreks: string;
    navFindMyTrek: string;
    navReadinessCheck: string;
    navSeasonPlanner: string;
    navCompareTreks: string;
    navTripBuilder: string;
    navDestinations: string;
    navAboutCredentials: string;
    navSafetyCenter: string;
    navHonestPricing: string;
    navVerifiedReviews: string;
    navNepalRules: string;
    navGuidesPrep: string;
    navGroupDepartures: string;
    navStories: string;
    navImpactPorters: string;
    navMyTrip: string;
    navPackingList: string;
    navPolicies: string;
    navEnquiry: string;
    navLiveTrackerPreview: string;
    navFamilySharePreview: string;
    navMemoriesPreview: string;
  };
}

export function Footer({ locale, messages }: FooterProps) {
  const licenseParts = messages.footerLicenseLine.split("[to supply]");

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

          <div className="sd-footer__grid">
            <div className="sd-footer__brand-col">
              <Image
                src="/shalom_treks_logo_light.svg"
                alt={messages.brand}
                width={176}
                height={41}
                unoptimized
                className="h-11 w-auto self-start"
              />
              <p className="sf__about mt-1">{messages.footerTagline}</p>
              <p className="sd-footer__license">
                {licenseParts.map((part, idx) => (
                  <Fragment key={idx}>
                    {part}
                    {idx < licenseParts.length - 1 && (
                      <span className="sd-placeholder">
                        <bdi dir="ltr">[to supply]</bdi>
                      </span>
                    )}
                  </Fragment>
                ))}
              </p>
              <div className="sf__chips mt-1">
                <span className="sf__chip">
                  <Languages className="size-3.5" aria-hidden="true" />
                  <span>{messages.footerLanguages}</span>
                </span>
                <span className="sf__chip">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  <span>{messages.footerLocation}</span>
                </span>
              </div>
            </div>

            <div>
              <h4 className="sd-footer__heading">{messages.footerColPlan}</h4>
              <ul className="sd-footer__links">
                <li>
                  <Link href={`/${locale}/trips`}>{messages.navAllTreks}</Link>
                </li>
                <li>
                  <Link href={`/${locale}/find-my-trek`}>
                    {messages.navFindMyTrek}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/readiness`}>
                    {messages.navReadinessCheck}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/season-planner`}>
                    {messages.navSeasonPlanner}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/compare`}>
                    {messages.navCompareTreks}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/trip-builder`}>
                    {messages.navTripBuilder}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/destinations`}>
                    {messages.navDestinations}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="sd-footer__heading">{messages.footerColTrust}</h4>
              <ul className="sd-footer__links">
                <li>
                  <Link href={`/${locale}/about`}>
                    {messages.navAboutCredentials}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/safety`}>
                    {messages.navSafetyCenter}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/honest-pricing`}>
                    {messages.navHonestPricing}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/reviews`}>
                    {messages.navVerifiedReviews}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/rules`}>
                    {messages.navNepalRules}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/guides`}>
                    {messages.navGuidesPrep}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="sd-footer__heading">
                {messages.footerColCommunity}
              </h4>
              <ul className="sd-footer__links">
                <li>
                  <Link href={`/${locale}/departures`}>
                    {messages.navGroupDepartures}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/stories`}>{messages.navStories}</Link>
                </li>
                <li>
                  <Link href={`/${locale}/impact`}>
                    {messages.navImpactPorters}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/tracker`}>
                    {messages.navLiveTrackerPreview}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/family-share`}>
                    {messages.navFamilySharePreview}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/memories`}>
                    {messages.navMemoriesPreview}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="sd-footer__heading">{messages.footerColHelp}</h4>
              <ul className="sd-footer__links">
                <li>
                  <Link href={`/${locale}/portal`}>{messages.navMyTrip}</Link>
                </li>
                <li>
                  <Link href={`/${locale}/packing-list`}>
                    {messages.navPackingList}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/enquiry`}>{messages.navEnquiry}</Link>
                </li>
                <li>
                  <Link href={`/${locale}/contact`}>
                    {messages.footerWhatsApp}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/policies`}>
                    {messages.navPolicies}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="sf__bottom">
            <p>{messages.footerRights}</p>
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
