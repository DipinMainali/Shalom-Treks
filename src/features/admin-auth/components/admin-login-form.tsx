"use client";

import { useActionState, useEffect } from "react";
import { signInAdminAction } from "@/features/admin-auth/actions";
import type { Locale } from "@/lib/i18n/config";
import type { AdminSignInState } from "@/features/admin-auth/actions";
import {
  AlertCircle,
  ArrowRight,
  LoaderCircle,
  LockKeyhole,
} from "lucide-react";

interface AdminLoginFormProps {
  locale: Locale;
  nextPath: string;
  messages: {
    adminSignIn: string;
    adminEmail: string;
    adminPassword: string;
    adminSignInError: string;
    adminSignInRateLimited: string;
    adminSignInSystemError: string;
  };
}

export function AdminLoginForm({
  locale,
  nextPath,
  messages,
}: AdminLoginFormProps) {
  const action = signInAdminAction.bind(null, locale, nextPath);
  const [state, formAction, isPending] = useActionState<
    AdminSignInState,
    FormData
  >(action, {});

  useEffect(() => {
    const hasSessionHint =
      typeof document !== "undefined" &&
      document.cookie
        .split(";")
        .some((cookie) => cookie.trim() === "st_admin_session_hint=1");

    if (!hasSessionHint) {
      return;
    }

    let active = true;

    void fetch("/api/admin/auth/refresh", {
      method: "POST",
      credentials: "same-origin",
      cache: "no-store",
    })
      .then((response) => {
        if (response.ok && active) {
          window.location.replace(nextPath);
        }
      })
      .catch((error: unknown) => {
        console.error("Could not restore the admin session.", error);
      });

    return () => {
      active = false;
    };
  }, [nextPath]);

  const errorMessage =
    state.error === "rate-limited"
      ? messages.adminSignInRateLimited
      : state.error === "system"
        ? messages.adminSignInSystemError
        : state.error === "invalid"
          ? messages.adminSignInError
          : null;

  return (
    <form action={formAction} className="admin-login-form">
      <label className="admin-login-form__field">
        <span>{messages.adminEmail}</span>
        <input
          dir="ltr"
          autoComplete="username"
          autoCapitalize="none"
          inputMode="email"
          name="email"
          type="email"
          placeholder="ops@shalomtreks.com"
          maxLength={254}
          required
        />
      </label>

      <label className="admin-login-form__field">
        <span>{messages.adminPassword}</span>
        <input
          dir="ltr"
          autoComplete="current-password"
          name="password"
          type="password"
          maxLength={128}
          required
        />
      </label>

      {errorMessage && (
        <div
          className="admin-login-form__error flex items-start gap-2"
          role="alert"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <button
        className="admin-login-form__submit"
        type="submit"
        disabled={isPending}
      >
        {isPending ? (
          <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <LockKeyhole className="size-4" aria-hidden="true" />
        )}
        <span>
          {isPending ? `${messages.adminSignIn}...` : messages.adminSignIn}
        </span>
        <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
      </button>
    </form>
  );
}
