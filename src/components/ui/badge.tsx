import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "border border-primary/15 bg-primary/8 text-primary",
        secondary: "bg-muted text-foreground/80 border border-border",
        outline: "border border-border text-foreground",
        accent:
          "bg-sky-500/10 text-sky-800 border border-sky-500/25",
        gradient: "border border-primary/15 bg-primary/8 text-primary",
        success:
          "border border-[var(--glacier)]/40 bg-[var(--navy)] text-[var(--glacier-highlight)]",
        destructive:
          "bg-rose-500/10 text-rose-800 dark:text-rose-300 border border-rose-500/20",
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
