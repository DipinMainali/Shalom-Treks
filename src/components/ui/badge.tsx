import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default:
          "border border-[var(--navy)]/15 bg-[var(--navy)]/8 text-[var(--navy)]",
        secondary:
          "border border-border bg-[var(--ice-blue)]/70 text-[var(--deep-ocean)]",
        outline:
          "border border-border bg-white/80 text-[var(--primary-text)]",
        accent:
          "border border-[var(--glacier)]/45 bg-[var(--glacier)]/15 text-[var(--mountain-blue)]",
        glacier:
          "border border-[var(--glacier)]/50 bg-[var(--glacier)]/20 text-[var(--navy)]",
        gradient:
          "border border-[var(--mountain-blue)]/25 bg-gradient-to-r from-[var(--navy)]/8 to-[var(--glacier)]/16 text-[var(--navy)]",
        success:
          "border border-[var(--glacier)]/45 bg-[var(--navy)] text-[var(--glacier-highlight)]",
        destructive:
          "border border-rose-500/25 bg-rose-500/10 text-rose-800",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
