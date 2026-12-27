import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "ui-button inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--glacier)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-sm hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md",
        ember:
          "bg-[var(--ember-500)] text-white shadow-sm hover:-translate-y-0.5 hover:bg-[var(--ember-600)] hover:shadow-md",
        navy:
          "bg-[var(--navy-900)] text-white shadow-sm hover:-translate-y-0.5 hover:bg-[var(--navy-800)] hover:shadow-md",
        glacier:
          "bg-gradient-to-r from-[var(--glacier)] via-[var(--glacier-highlight)] to-[var(--glacier)] text-[var(--navy)] shadow-sm hover:-translate-y-0.5 hover:shadow-md",
        outline:
          "ui-button--outline border border-[var(--stone-300)] bg-white/90 text-[var(--navy-900)] hover:border-[var(--mountain-blue)] hover:bg-white",
        ghost:
          "ui-button--ghost text-foreground hover:bg-[var(--ice-blue)]/75 hover:text-[var(--navy)]",
      },
      size: {
        default: "min-h-11 px-5 py-2.5",
        sm: "min-h-9 px-4",
        lg: "min-h-12 px-7 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

export function Button({ className, size, variant, ...props }: ButtonProps) {
  const hasCustomBg =
    typeof className === "string" &&
    /(?:^|\s)(?:[a-z0-9-]+:)*bg-/.test(className);
  const useDefaultGradient = (!variant || variant === "default") && !hasCustomBg;

  return (
    <button
      className={cn(
        useDefaultGradient && "ui-button--default",
        buttonVariants({ className, size, variant }),
      )}
      {...props}
    />
  );
}
