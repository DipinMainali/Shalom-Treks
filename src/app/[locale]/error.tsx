"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();
  const isHe = pathname?.startsWith("/he");

  useEffect(() => {
    console.error("App boundary error:", error);
  }, [error]);

  return (
    <div
      dir={isHe ? "rtl" : "ltr"}
      className="mx-auto flex min-h-[65vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center"
    >
      <div className="surface-card w-full p-8 sm:p-10">
        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl border border-rose-500/25 bg-rose-500/10 text-rose-700">
          <AlertTriangle className="size-8" aria-hidden="true" />
        </div>
        <p className="eyebrow mx-auto justify-center">
          {isHe ? "שגיאה זמנית" : "Trail Status"}
        </p>
        <h2 className="editorial-heading mt-3 text-2xl font-bold text-[var(--navy)] sm:text-3xl">
          {isHe ? "תקלה זמנית בטעינת הדף" : "Temporary Trail Obstacle"}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--secondary-text)]">
          {isHe
            ? "אירעה שגיאה בלתי צפויה בעת טעינת העמוד. ניתן לנסות לרענן שוב."
            : "An unexpected error occurred while loading this page. Our team has been notified."}
        </p>
        <div className="mt-7 flex justify-center">
          <Button
            onClick={() => reset()}
            className="rounded-full bg-[var(--navy)] px-7 text-xs font-bold text-white shadow-md hover:bg-[var(--mountain-blue)]"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            <span>{isHe ? "נסו שוב" : "Try Again"}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
