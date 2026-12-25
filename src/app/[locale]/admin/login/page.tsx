import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AdminLoginForm } from "@/features/admin-auth/components/admin-login-form";
import { isLocale, localeDirection, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getSafeAdminReturnPath } from "@/server/auth/admin-redirect";
import { Mountain, ShieldCheck } from "lucide-react";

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
  const messages = getMessages(locale);
  const requestedPath = typeof next === "string" ? next : undefined;
  const nextPath = getSafeAdminReturnPath(requestedPath, locale);

  return (
    <main
      className="admin-auth-page"
      lang={locale}
      dir={localeDirection(locale)}
    >
      <section className="admin-auth-brand">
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
          <div className="admin-auth-brand__art" aria-hidden="true">
            <Mountain className="admin-auth-brand__icon" />
            <svg viewBox="0 0 640 180" fill="none">
              <path d="M-20 142 122 67l78 45 95-82 92 94 68-59 115 86 83-42" />
              <path d="m92 83 30-16 20 12m135-25 18-21 25 28m137 67 19-16 21 17" />
              <path d="M0 158c88-15 148 15 226 1 74-13 107-19 180-5 75 14 134-15 238-3" />
            </svg>
          </div>
        </div>
        <span className="admin-auth-brand__coordinates" aria-hidden="true">
          27°59&apos;17.9&quot;N · 86°55&apos;31.2&quot;E
        </span>
      </section>

      <section className="admin-auth-panel">
        <div className="admin-auth-card">
          <div className="admin-auth-card__mark">
            <ShieldCheck className="size-5" aria-hidden="true" />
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
            <ShieldCheck className="size-4" aria-hidden="true" />
            {messages.adminSignInSecurityNote}
          </p>
        </div>
      </section>
    </main>
  );
}
