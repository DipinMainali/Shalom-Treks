"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type SyntheticEvent,
} from "react";
import type { Locale } from "@/lib/i18n/config";
import { updatePointerGlow } from "@/lib/utils/pointer-glow";
import { ArrowRight, ChevronDown, Globe2, Menu, X } from "lucide-react";

interface HeaderMessages {
  brand: string;
  navTagline: string;
  navHome: string;
  navTrips: string;
  navDestinations: string;
  navGuides: string;
  navPortal: string;
  navEnquiry: string;
  navAbout: string;
  navContact: string;
  navTripBuilder: string;
  planYourTrip: string;
  languageSelector: string;
  currencySelector: string;
  currencyAppliedNote: string;
  currencyAppliedLabel: string;
  currencyDisplayOnly: string;
  switchLanguage: string;
  menuOpen: string;
  menuClose: string;
  mainNavigation: string;
  navGroupTreks: string;
  navGroupTrust: string;
  navStories: string;
  navMyTrip: string;
  navAllTreks: string;
  navFindMyTrek: string;
  navCompareTreks: string;
  navReadinessCheck: string;
  navSeasonPlanner: string;
  navGroupDepartures: string;
  navSafetyCenter: string;
  navNepalRules: string;
  navHonestPricing: string;
  navGuidesPrep: string;
  navVerifiedReviews: string;
  navImpactPorters: string;
  navAboutCredentials: string;
  navPackingList: string;
  navMobileGroupPlan: string;
  navMobileGroupTrust: string;
  navMobileGroupAccount: string;
}

interface HeaderProps {
  locale: Locale;
  messages: HeaderMessages;
}

function LanguageSelector({
  locale,
  pathname,
  messages,
  onNavigate,
  onToggle,
}: {
  locale: Locale;
  pathname: string;
  messages: HeaderMessages;
  onNavigate?: () => void;
  onToggle?: (event: SyntheticEvent<HTMLDetailsElement>) => void;
}) {
  const englishPath = pathname.replace(/^\/(?:en|he)/, "/en") || "/en";
  const hebrewPath = pathname.replace(/^\/(?:en|he)/, "/he") || "/he";

  return (
    <details className="site-header__dropdown" onToggle={onToggle}>
      <summary
        className="site-header__selector"
        aria-label={messages.languageSelector}
      >
        <Globe2 className="size-3.5" aria-hidden="true" />
        <span>EN / עברית</span>
        <ChevronDown
          className="site-header__chevron size-3.5"
          aria-hidden="true"
        />
      </summary>
      <div className="site-header__dropdown-menu site-header__language-menu">
        <Link
          href={englishPath}
          lang="en"
          hrefLang="en"
          aria-current={locale === "en" ? "page" : undefined}
          className="site-header__dropdown-option"
          onClick={onNavigate}
        >
          <span>English</span>
          <span className="site-header__dropdown-code">EN</span>
        </Link>
        <Link
          href={hebrewPath}
          lang="he"
          hrefLang="he"
          aria-current={locale === "he" ? "page" : undefined}
          className="site-header__dropdown-option"
          onClick={onNavigate}
        >
          <span>עברית</span>
          <span className="site-header__dropdown-code">HE</span>
        </Link>
      </div>
    </details>
  );
}

function CurrencySelector({
  messages,
  onToggle,
}: {
  messages: HeaderMessages;
  onToggle?: (event: SyntheticEvent<HTMLDetailsElement>) => void;
}) {
  return (
    <details className="site-header__dropdown" onToggle={onToggle}>
      <summary
        className="site-header__selector"
        aria-label={messages.currencySelector}
      >
        <span>USD</span>
        <ChevronDown
          className="site-header__chevron size-3.5"
          aria-hidden="true"
        />
      </summary>
      <div className="site-header__dropdown-menu site-header__currency-menu">
        <p className="site-header__dropdown-note">
          {messages.currencyAppliedNote}
        </p>
        <ul className="site-header__currency-options">
          <li className="site-header__dropdown-option is-applied">
            <span>USD</span>
            <span className="site-header__dropdown-code">
              {messages.currencyAppliedLabel}
            </span>
          </li>
          <li className="site-header__dropdown-option is-display-only">
            <span>ILS</span>
            <span className="site-header__dropdown-code">
              {messages.currencyDisplayOnly}
            </span>
          </li>
          <li className="site-header__dropdown-option is-display-only">
            <span>NPR</span>
            <span className="site-header__dropdown-code">
              {messages.currencyDisplayOnly}
            </span>
          </li>
        </ul>
      </div>
    </details>
  );
}

export function Header({ locale, messages }: HeaderProps) {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState<{ open: boolean; path: string }>({
    open: false,
    path: pathname,
  });
  const mobileMenuOpen = menuState.open && menuState.path === pathname;
  const setMobileMenuOpen = (open: boolean) =>
    setMenuState({ open, path: pathname });
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const openDetails = headerRef.current?.querySelectorAll("details[open]");
    openDetails?.forEach((node) => node.removeAttribute("open"));
  }, [pathname]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      const openDetails = headerRef.current?.querySelectorAll("details[open]");
      openDetails?.forEach((node) => {
        if (target && !node.contains(target)) {
          node.removeAttribute("open");
        }
      });
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuState((prev) => ({ ...prev, open: false }));
        const openDetails = headerRef.current?.querySelectorAll("details[open]");
        openDetails?.forEach((node) => node.removeAttribute("open"));
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  const handleDetailsToggle = (event: SyntheticEvent<HTMLDetailsElement>) => {
    const current = event.currentTarget;
    if (!current.open) return;
    const openDetails = headerRef.current?.querySelectorAll("details[open]");
    openDetails?.forEach((node) => {
      if (node !== current) {
        node.removeAttribute("open");
      }
    });
  };

  const closeAllDropdowns = () => {
    const openDetails = headerRef.current?.querySelectorAll("details[open]");
    openDetails?.forEach((node) => node.removeAttribute("open"));
    setMobileMenuOpen(false);
  };

  const isRouteActive = (href: string) =>
    pathname === href ||
    (href !== `/${locale}` && pathname.startsWith(`${href}/`));

  const treksGroupLinks = [
    { href: `/${locale}/trips`, label: messages.navAllTreks },
    { href: `/${locale}/find-my-trek`, label: messages.navFindMyTrek },
    { href: `/${locale}/compare`, label: messages.navCompareTreks },
    { href: `/${locale}/readiness`, label: messages.navReadinessCheck },
    { href: `/${locale}/season-planner`, label: messages.navSeasonPlanner },
    { href: `/${locale}/departures`, label: messages.navGroupDepartures },
    { href: `/${locale}/enquiry`, label: messages.navEnquiry },
  ];

  const trustGroupLinks = [
    { href: `/${locale}/safety`, label: messages.navSafetyCenter },
    { href: `/${locale}/rules`, label: messages.navNepalRules },
    { href: `/${locale}/honest-pricing`, label: messages.navHonestPricing },
    { href: `/${locale}/guides`, label: messages.navGuidesPrep },
    { href: `/${locale}/reviews`, label: messages.navVerifiedReviews },
    { href: `/${locale}/impact`, label: messages.navImpactPorters },
    { href: `/${locale}/about`, label: messages.navAboutCredentials },
    { href: `/${locale}/contact`, label: messages.navContact },
  ];

  const accountGroupLinks = [
    { href: `/${locale}/stories`, label: messages.navStories },
    { href: `/${locale}/portal`, label: messages.navMyTrip },
    { href: `/${locale}/packing-list`, label: messages.navPackingList },
    { href: `/${locale}/trip-builder`, label: messages.navTripBuilder },
  ];

  const treksActive = treksGroupLinks.some((item) => isRouteActive(item.href));
  const trustActive = trustGroupLinks.some((item) => isRouteActive(item.href));
  const destinationsActive = isRouteActive(`/${locale}/destinations`);
  const storiesActive = isRouteActive(`/${locale}/stories`);
  const myTripActive = isRouteActive(`/${locale}/portal`);

  return (
    <header
      ref={headerRef}
      className={isScrolled ? "site-header is-scrolled" : "site-header"}
      data-home={pathname === `/${locale}`}
    >
      <div className="site-header__frame">
        <div className="site-header__panel">
          <div className="site-header__inner">
            <Link
              href={`/${locale}`}
              className="site-header__brand"
              aria-label={`${messages.brand} — ${messages.navTagline}`}
            >
              <Image
                src="/shalom_treks_logo_light.svg"
                alt={messages.brand}
                width={172}
                height={40}
                loading="eager"
                unoptimized
                className="site-header__logo"
              />
              <span className="site-header__tagline">
                {messages.navTagline}
              </span>
            </Link>

            <nav
              aria-label={messages.mainNavigation}
              className="site-header__nav"
            >
              {/* 1. Treks dropdown */}
              <details
                className="site-header__dropdown"
                onToggle={handleDetailsToggle}
              >
                <summary
                  onPointerMove={updatePointerGlow}
                  className={`site-header__link site-header__nav-dropdown-trigger ${
                    treksActive ? "is-active" : ""
                  }`}
                >
                  <span className="site-header__link-text">
                    {messages.navGroupTreks}
                  </span>
                  <ChevronDown
                    className="site-header__chevron size-3.5"
                    aria-hidden="true"
                  />
                </summary>
                <div className="site-header__nav-dropdown-menu">
                  {treksGroupLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAllDropdowns}
                      aria-current={
                        isRouteActive(item.href) ? "page" : undefined
                      }
                      className="site-header__nav-dropdown-item"
                    >
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              </details>

              {/* 2. Destinations */}
              <Link
                href={`/${locale}/destinations`}
                onClick={closeAllDropdowns}
                onPointerMove={updatePointerGlow}
                className={`site-header__link ${destinationsActive ? "is-active" : ""}`}
                aria-current={destinationsActive ? "page" : undefined}
              >
                <span className="site-header__link-text">
                  {messages.navDestinations}
                </span>
              </Link>

              {/* 3. Trust & Safety dropdown */}
              <details
                className="site-header__dropdown"
                onToggle={handleDetailsToggle}
              >
                <summary
                  onPointerMove={updatePointerGlow}
                  className={`site-header__link site-header__nav-dropdown-trigger ${
                    trustActive ? "is-active" : ""
                  }`}
                >
                  <span className="site-header__link-text">
                    {messages.navGroupTrust}
                  </span>
                  <ChevronDown
                    className="site-header__chevron size-3.5"
                    aria-hidden="true"
                  />
                </summary>
                <div className="site-header__nav-dropdown-menu">
                  {trustGroupLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAllDropdowns}
                      aria-current={
                        isRouteActive(item.href) ? "page" : undefined
                      }
                      className="site-header__nav-dropdown-item"
                    >
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              </details>

              {/* 4. Stories */}
              <Link
                href={`/${locale}/stories`}
                onClick={closeAllDropdowns}
                onPointerMove={updatePointerGlow}
                className={`site-header__link ${storiesActive ? "is-active" : ""}`}
                aria-current={storiesActive ? "page" : undefined}
              >
                <span className="site-header__link-text">
                  {messages.navStories}
                </span>
              </Link>

              {/* 5. My Trip */}
              <Link
                href={`/${locale}/portal`}
                onClick={closeAllDropdowns}
                onPointerMove={updatePointerGlow}
                className={`site-header__link ${myTripActive ? "is-active" : ""}`}
                aria-current={myTripActive ? "page" : undefined}
              >
                <span className="site-header__link-text">
                  {messages.navMyTrip}
                </span>
              </Link>
            </nav>

            <div className="site-header__tools">
              <LanguageSelector
                locale={locale}
                pathname={pathname}
                messages={messages}
                onToggle={handleDetailsToggle}
              />
              <CurrencySelector
                messages={messages}
                onToggle={handleDetailsToggle}
              />
              <Link
                href={`/${locale}/trip-builder`}
                className="site-header__cta site-header__cta--ember"
              >
                <span>{messages.planYourTrip}</span>
                <ArrowRight
                  className="site-header__cta-arrow size-3.5 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="site-header__menu-button"
              aria-label={
                mobileMenuOpen ? messages.menuClose : messages.menuOpen
              }
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileMenuOpen ? "mobile-navigation" : undefined}
            >
              {mobileMenuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-navigation" className="site-header__mobile-panel">
          <nav
            aria-label={messages.mainNavigation}
            className="site-header__mobile-links"
          >
            <div className="site-header__mobile-group">
              <p className="site-header__mobile-group-label">
                {messages.navMobileGroupPlan}
              </p>
              <Link
                href={`/${locale}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`site-header__mobile-link block ${
                  pathname === `/${locale}` ? "is-active" : ""
                }`}
              >
                {messages.navHome}
              </Link>
              <Link
                href={`/${locale}/destinations`}
                onClick={() => setMobileMenuOpen(false)}
                className={`site-header__mobile-link block ${
                  destinationsActive ? "is-active" : ""
                }`}
              >
                {messages.navDestinations}
              </Link>
              {treksGroupLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`site-header__mobile-link block ${
                    isRouteActive(link.href) ? "is-active" : ""
                  }`}
                  aria-current={isRouteActive(link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="site-header__mobile-group">
              <p className="site-header__mobile-group-label">
                {messages.navMobileGroupTrust}
              </p>
              {trustGroupLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`site-header__mobile-link block ${
                    isRouteActive(link.href) ? "is-active" : ""
                  }`}
                  aria-current={isRouteActive(link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="site-header__mobile-group">
              <p className="site-header__mobile-group-label">
                {messages.navMobileGroupAccount}
              </p>
              {accountGroupLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`site-header__mobile-link block ${
                    isRouteActive(link.href) ? "is-active" : ""
                  }`}
                  aria-current={isRouteActive(link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="site-header__mobile-tools">
            <LanguageSelector
              locale={locale}
              pathname={pathname}
              messages={messages}
              onNavigate={() => setMobileMenuOpen(false)}
              onToggle={handleDetailsToggle}
            />
            <CurrencySelector
              messages={messages}
              onToggle={handleDetailsToggle}
            />
          </div>

          <Link
            href={`/${locale}/trip-builder`}
            onClick={() => setMobileMenuOpen(false)}
            className="site-header__cta--ember site-header__mobile-cta mt-4"
          >
            <span>{messages.planYourTrip}</span>
            <ArrowRight
              className="site-header__cta-arrow size-4 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
        </div>
      )}
    </header>
  );
}
