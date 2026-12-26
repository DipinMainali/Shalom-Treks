import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminLoginForm } from "@/features/admin-auth/components/admin-login-form";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { isLocale, localeDirection, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getSafeAdminReturnPath } from "@/server/auth/admin-redirect";
import { Activity, Globe2, LockKeyhole, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Admin Sign In | Shalom Treks",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const { locale: rawLocale } = await params;
  const { next } = await searchParams;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const otherLocale: Locale = locale === "en" ? "he" : "en";
  const isHe = locale === "he";
  const messages = getMessages(locale);
  const adminCopy = getAdminCopy(locale);
  const requestedPath = typeof next === "string" ? next : undefined;
  const nextPath = getSafeAdminReturnPath(requestedPath, locale);

  return (
    <main
      className="admin-auth-page"
      lang={locale}
      dir={localeDirection(locale)}
    >
      <section className="admin-auth-brand">
        <Image
          src="/himalayan-trekking-panorama.png"
          alt=""
          fill
          sizes="(max-width: 900px) 100vw, 56vw"
          className="object-cover opacity-20 mix-blend-luminosity"
          aria-hidden="true"
        />
        <div className="admin-auth-brand__content">
          <Image
            src="/shalom_treks_logo.svg"
            alt={messages.brand}
            width={180}
            height={44}
            className="admin-auth-brand__logo"
          />
          <p className="admin-auth-brand__eyebrow">
            <ShieldCheck className="size-4" aria-hidden="true" />
            {messages.adminSignInEyebrow}
          </p>
          <h1 className="editorial-heading">
            {messages.adminSignInBrandTitle}
          </h1>
          <p className="admin-auth-brand__description">
            {messages.adminSignInBrandDescription}
          </p>

          <div className="admin-auth-brand__stage">
            <Image
              src="/images/3d/ops-command-globe.png"
              alt={
                isHe
                  ? "גלובוס תפעול תלת־ממדי של שלום טרקס"
                  : "Shalom Treks 3D operations telemetry globe"
              }
              width={480}
              height={480}
              priority
              className="admin-auth-brand__globe"
            />
            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-center text-[11px] font-semibold text-white/80">
              <div className="flex flex-col items-center gap-1">
                <LockKeyhole className="size-3.5 text-[var(--glacier-highlight)]" aria-hidden="true" />
                <span>{isHe ? "הרשאות RBAC" : "RBAC Guard"}</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Activity className="size-3.5 text-[var(--glacier-highlight)]" aria-hidden="true" />
                <span>{isHe ? "יומן ביקורת" : "Audit Trail"}</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Globe2 className="size-3.5 text-[var(--glacier-highlight)]" aria-hidden="true" />
                <span>{isHe ? "ניהול SEO" : "SEO Control"}</span>
              </div>
            </div>
          </div>
        </div>
        <span
          dir="ltr"
          className="admin-auth-brand__coordinates"
          aria-hidden="true"
        >
          27°59&apos;17.9&quot;N · 86°55&apos;31.2&quot;E
        </span>
      </section>

      <section className="admin-auth-panel">
        <div className="admin-auth-card">
          <div className="flex items-center justify-between gap-4">
            <div className="admin-auth-card__mark">
              <ShieldCheck className="size-5" aria-hidden="true" />
            </div>
            <Link
              href={`/${otherLocale}/admin/login`}
              lang={otherLocale}
              hrefLang={otherLocale}
              aria-label={adminCopy.nav.switchLanguageAria}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border)] bg-white px-3.5 text-xs font-bold text-[var(--navy)] shadow-xs transition-colors hover:border-[var(--glacier)] hover:bg-[var(--ice-blue)]"
            >
              <Globe2
                className="size-3.5 text-[var(--mountain-blue)]"
                aria-hidden="true"
              />
              <span>{adminCopy.nav.switchLanguage}</span>
            </Link>
          </div>
          <p className="eyebrow">{messages.adminSignInEyebrow}</p>
          <h2 className="editorial-heading">{messages.adminSignInTitle}</h2>
          <p className="admin-auth-card__description">
            {messages.adminSignInDescription}
          </p>
          <AdminLoginForm
            locale={locale}
            nextPath={nextPath}
            messages={messages}
          />
          <p className="admin-auth-card__security-note">
            <ShieldCheck className="size-4 shrink-0 text-[var(--mountain-blue)]" aria-hidden="true" />
            <span>{messages.adminSignInSecurityNote}</span>
          </p>
        </div>
      </section>
    </main>
  );
}
