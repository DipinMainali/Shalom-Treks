import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Input({
  className,
  type = "text",
  ...props
}: ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "flex h-12 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-[var(--primary-text)] placeholder:text-[var(--secondary-text)]/80 transition-all outline-none focus:border-[var(--mountain-blue)] focus-visible:ring-2 focus-visible:ring-[var(--glacier)]/35 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      type={type}
      {...props}
    />
  );
}
