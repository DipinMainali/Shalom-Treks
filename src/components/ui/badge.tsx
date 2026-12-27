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
          "border border-[var(--stone-300)] bg-white/90 text-[var(--ink-900)]",
        accent:
          "border border-[var(--glacier)]/45 bg-[var(--glacier)]/15 text-[var(--mountain-blue)]",
        glacier:
          "border border-[var(--glacier)]/50 bg-[var(--glacier-100)] text-[var(--navy-900)]",
        gradient:
          "border border-[var(--mountain-blue)]/25 bg-gradient-to-r from-[var(--navy)]/8 to-[var(--glacier)]/16 text-[var(--navy)]",
        success:
          "border border-[var(--glacier)]/45 bg-[var(--navy)] text-[var(--glacier-highlight)]",
        destructive:
          "border border-rose-500/25 bg-rose-500/10 text-rose-800",
        ember:
          "border border-[#f6c3b3] bg-[var(--ember-100)] text-[var(--ember-600)]",
        rhodo:
          "border border-[#efb9cb] bg-[var(--rhodo-100)] text-[var(--rhodo-600)]",
        proposed:
          "sd-mono border border-[#efb9cb] bg-[var(--rhodo-100)] text-[var(--rhodo-600)] text-[11px] font-bold uppercase tracking-wider",
        placeholder:
          "sd-mono border border-dashed border-[var(--glacier-500)] bg-[var(--glacier-100)] text-[var(--blue-600)]",
        sample:
          "sd-mono border border-dashed border-[var(--blue-500)] bg-white/90 text-[var(--navy-900)] text-[11px] uppercase tracking-wider",
        navy:
          "border border-[var(--navy-900)] bg-[var(--navy-900)] text-white",
        verified:
          "border border-[var(--glacier-200)] bg-white text-[var(--blue-600)]",
        ok:
          "border border-[var(--ok-bd)] bg-[var(--ok-bg)] text-[var(--ok-fg)]",
        pend:
          "border border-[var(--pend-bd)] bg-[var(--pend-bg)] text-[var(--pend-fg)]",
        warn:
          "border border-[var(--warn-bd)] bg-[var(--warn-bg)] text-[var(--warn-fg)]",
        err:
          "border border-[var(--err-bd)] bg-[var(--err-bg)] text-[var(--err-fg)]",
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
