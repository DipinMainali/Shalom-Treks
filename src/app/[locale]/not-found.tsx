"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mountain } from "lucide-react";

export default function NotFound() {
  const pathname = usePathname();
  const isHe = pathname === "/he" || pathname?.startsWith("/he/");
  const locale = isHe ? "he" : "en";

  return (
    <div
      dir={isHe ? "rtl" : "ltr"}
      className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center"
    >
      <div className="mb-6 flex size-14 items-center justify-center rounded-2xl border border-[var(--glacier)]/35 bg-[var(--ice-blue)] text-[var(--mountain-blue)]">
        <Mountain className="size-7" />
      </div>
      <h2 className="editorial-heading text-3xl font-extrabold text-[var(--navy)]">
        {isHe ? "המסלול לא נמצא" : "Trail Not Found"}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--secondary-text)]">
        {isHe
          ? "העמוד או המסלול שחיפשתם הועברו או שאינם קיימים."
          : "The route or page you are looking for has been moved or does not exist."}
      </p>
      <Link
        href={`/${locale}`}
        className="mt-6 rounded-full bg-[var(--navy)] px-6 py-2.5 text-xs font-bold text-white shadow-md transition-colors hover:bg-[var(--mountain-blue)]"
      >
        {isHe ? "חזרה למחנה הבסיס" : "Return to Base Camp"}
      </Link>
    </div>
  );
}
