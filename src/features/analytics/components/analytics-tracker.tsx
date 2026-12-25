"use client";

import { useEffect, useRef } from "react";
import { trackEventAction } from "@/features/analytics/actions";
import type { Locale } from "@/lib/i18n/config";

interface AnalyticsTrackerProps {
  eventName: "PAGE_VIEW" | "TRIP_VIEW" | "BUILDER_STEP";
  tripSlug?: string;
  locale: Locale;
}

function getSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem("st_session_id");
    if (existing) return existing;
    const created = `sess_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    window.sessionStorage.setItem("st_session_id", created);
    return created;
  } catch {
    return "anon-session";
  }
}

export function AnalyticsTracker({
  eventName,
  tripSlug,
  locale,
}: AnalyticsTrackerProps) {
  const trackedRef = useRef(false);

  useEffect(() => {
    if (trackedRef.current) return;
    trackedRef.current = true;

    void trackEventAction({
      eventName,
      tripSlug,
      locale,
      currency: "USD",
      sessionId: getSessionId(),
    });
  }, [eventName, tripSlug, locale]);

  return null;
}
