"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";

const REFRESH_INTERVAL_MS = 8 * 60 * 1000;

function AdminSessionHeartbeat({ locale }: { locale: Locale }) {
  const router = useRouter();
  const refreshing = useRef(false);

  useEffect(() => {
    async function refreshSession() {
      if (refreshing.current) return;
      refreshing.current = true;

      try {
        const response = await fetch("/api/admin/auth/refresh", {
          method: "POST",
          credentials: "same-origin",
          cache: "no-store",
        });

        if (response.status === 401) {
          router.replace(`/${locale}/admin/login`);
        } else if (!response.ok) {
          console.error("Admin session refresh was rejected.", response.status);
        }
      } catch (error) {
        console.error("Could not refresh the admin session.", error);
      } finally {
        refreshing.current = false;
      }
    }

    const intervalId = window.setInterval(refreshSession, REFRESH_INTERVAL_MS);
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void refreshSession();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [locale, router]);

  return null;
}

export function AdminSessionControls({
  locale,
  signOutLabel,
  signOutError,
}: {
  locale: Locale;
  signOutLabel: string;
  signOutError: string;
}) {
  const router = useRouter();
  const [error, setError] = useState(false);
  const [isPending, setIsPending] = useState(false);

  async function signOut() {
    if (isPending) return;
    setError(false);
    setIsPending(true);
    try {
      const response = await fetch("/api/admin/auth/logout", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
      });
      if (!response.ok) {
        setError(true);
        setIsPending(false);
        console.error("Admin sign-out was rejected.", response.status);
        return;
      }
      router.replace(`/${locale}/admin/login`);
    } catch (caughtError) {
      setError(true);
      setIsPending(false);
      console.error("Could not sign out of the admin session.", caughtError);
    }
  }

  return (
    <div className="admin-session-controls">
      <AdminSessionHeartbeat locale={locale} />
      <button
        className="admin-session-controls__button"
        type="button"
        onClick={signOut}
        disabled={isPending}
      >
        <LogOut className="size-4" aria-hidden="true" />
        <span>{signOutLabel}</span>
      </button>
      {error && (
        <p className="admin-session-controls__error" role="alert">
          {signOutError}
        </p>
      )}
    </div>
  );
}
