"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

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
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 flex size-14 items-center justify-center rounded-2xl border border-[var(--glacier)]/35 bg-[var(--ice-blue)] text-[var(--mountain-blue)]">
        <AlertTriangle className="size-7" />
      </div>
      <h2 className="editorial-heading text-2xl font-bold text-[var(--navy)]">
        {isHe ? "תקלה זמנית בטעינת הדף" : "Temporary Trail Obstacle"}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--secondary-text)]">
        {isHe
          ? "אירעה שגיאה בלתי צפויה בעת טעינת העמוד. ניתן לנסות לרענן שוב."
          : "An unexpected error occurred while loading this page. Our team has been notified."}
      </p>
      <div className="mt-6">
        <Button
          onClick={() => reset()}
          className="rounded-full bg-[var(--navy)] px-6 text-xs font-bold text-white shadow-md hover:bg-[var(--mountain-blue)]"
        >
          {isHe ? "נסו שוב" : "Try Again"}
        </Button>
      </div>
    </div>
  );
}
