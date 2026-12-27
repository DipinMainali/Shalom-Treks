"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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
}: {
  locale: Locale;
  pathname: string;
  messages: HeaderMessages;
  onNavigate?: () => void;
}) {
  const englishPath = pathname.replace(/^\/(?:en|he)/, "/en") || "/en";
  const hebrewPath = pathname.replace(/^\/(?:en|he)/, "/he") || "/he";

  return (
    <details className="site-header__dropdown">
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

function CurrencySelector({ messages }: { messages: HeaderMessages }) {
  return (
    <details className="site-header__dropdown">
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

  const isHe = locale === "he";

  const navLinks = [
    {
      href: `/${locale}`,
      label: messages.navHome,
      desktopLabel: messages.navHome,
    },
    {
      href: `/${locale}/trips`,
      label: messages.navTrips,
      desktopLabel: messages.navTrips,
    },
    {
      href: `/${locale}/destinations`,
      label: messages.navDestinations,
      desktopLabel: messages.navDestinations,
    },
    {
      href: `/${locale}/guides`,
      label: messages.navGuides,
      desktopLabel: messages.navGuides,
    },
    {
      href: `/${locale}/portal`,
      label: messages.navPortal,
      desktopLabel: messages.navPortal,
    },
    {
      href: `/${locale}/enquiry`,
      label: messages.navEnquiry,
      desktopLabel: isHe ? messages.navEnquiry : "Enquiry",
    },
    {
      href: `/${locale}/about`,
      label: messages.navAbout,
      desktopLabel: isHe ? "אודות" : "About",
    },
    {
      href: `/${locale}/contact`,
      label: messages.navContact,
      desktopLabel: isHe ? "יצירת קשר" : "Contact",
    },
  ];

  return (
    <header
      ref={headerRef}
      className={isScrolled ? "site-header is-scrolled" : "site-header"}
      data-home={pathname === `/${locale}`}
    >
      <div className="site-header__frame">
        <div className="site-header__panel">
          <div
            className="site-header__inner"
            style={{ gap: "clamp(0.45rem, 1vw, 1.35rem)" }}
          >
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
              style={{ gap: "clamp(0.05rem, 0.25vw, 0.35rem)" }}
            >
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== `/${locale}` &&
                    pathname.startsWith(`${link.href}/`));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    onPointerMove={updatePointerGlow}
                    className={`site-header__link ${isActive ? "is-active" : ""}`}
                    style={{
                      paddingInline: "clamp(0.38rem, 0.62vw, 0.85rem)",
                      fontSize: "clamp(0.78rem, 0.85vw, 0.94rem)",
                    }}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span className="site-header__link-text">
                      {link.desktopLabel}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="site-header__tools">
              <LanguageSelector
                locale={locale}
                pathname={pathname}
                messages={messages}
              />
              <CurrencySelector messages={messages} />
              <Link
                href={`/${locale}/trip-builder`}
                className="button-glacier button-glacier--compact site-header__cta"
              >
                <span>{messages.planYourTrip}</span>
                <ArrowRight
                  className="site-header__cta-arrow size-3.5 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <button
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
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== `/${locale}` &&
                  pathname.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`site-header__mobile-link ${isActive ? "is-active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="site-header__mobile-tools">
            <LanguageSelector
              locale={locale}
              pathname={pathname}
              messages={messages}
              onNavigate={() => setMobileMenuOpen(false)}
            />
            <CurrencySelector messages={messages} />
          </div>
          <Link
            href={`/${locale}/trip-builder`}
            onClick={() => setMobileMenuOpen(false)}
            className="button-glacier site-header__mobile-cta"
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
