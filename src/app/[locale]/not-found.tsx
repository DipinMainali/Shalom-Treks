"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Compass, Mountain } from "lucide-react";

export default function NotFound() {
  const pathname = usePathname();
  const isHe = pathname === "/he" || pathname?.startsWith("/he/");
  const locale = isHe ? "he" : "en";

  return (
    <div
      dir={isHe ? "rtl" : "ltr"}
      className="mx-auto flex min-h-[65vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center"
    >
      <div className="surface-card w-full p-8 sm:p-10">
        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl border border-[var(--glacier)]/40 bg-gradient-to-br from-[var(--navy)] to-[var(--mountain-blue)] text-[var(--glacier-highlight)] shadow-md">
          <Mountain className="size-8" aria-hidden="true" />
        </div>
        <p className="eyebrow mx-auto justify-center">
          <Compass className="size-3.5 text-[var(--mountain-blue)]" aria-hidden="true" />
          <span>404</span>
        </p>
        <h2 className="editorial-heading mt-3 text-3xl font-extrabold text-[var(--navy)]">
          {isHe ? "המסלול לא נמצא" : "Trail Not Found"}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--secondary-text)]">
          {isHe
            ? "העמוד או המסלול שחיפשתם הועברו או שאינם קיימים."
            : "The route or page you are looking for has been moved or does not exist."}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href={`/${locale}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--navy)] px-7 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[var(--mountain-blue)]"
          >
            <span>{isHe ? "חזרה למחנה הבסיס" : "Return to Base Camp"}</span>
            <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          </Link>
          <Link
            href={`/${locale}/trips`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-white px-6 py-2.5 text-xs font-bold text-[var(--navy)] transition-colors hover:border-[var(--mountain-blue)] hover:bg-[var(--cloud-white)]"
          >
            <span>{isHe ? "לכל המסלולים" : "Browse Treks"}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
