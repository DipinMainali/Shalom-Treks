import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageIntroProps extends Omit<ComponentProps<"header">, "title"> {
  eyebrow: string;
  title: string;
  description?: string;
  alignment?: "start" | "center";
  compact?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  rightSlot?: ReactNode;
  children?: ReactNode;
}

export function PageIntro({
  eyebrow,
  title,
  description,
  alignment = "start",
  compact = false,
  breadcrumbs,
  rightSlot,
  children,
  className,
  ...props
}: PageIntroProps) {
  return (
    <header
      className={cn(
        "page-hero-bleed",
        compact && "page-hero-bleed--compact",
        alignment === "center" && "page-hero-bleed--center",
        className,
      )}
      {...props}
    >
      <div className="page-hero-bleed__inner">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className={cn(
              "mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-300",
              alignment === "center" && "justify-center",
            )}
          >
            {breadcrumbs.map((crumb, idx) => (
              <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight className="size-3.5 text-slate-400 rtl:rotate-180" />
                )}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-[var(--glacier-highlight)]"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-white">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div
          className={cn(
            "flex flex-col gap-6",
            rightSlot && "lg:flex-row lg:items-end lg:justify-between",
          )}
        >
          <div className="min-w-0 flex-1">
            <p className="page-hero-bleed__eyebrow">{eyebrow}</p>
            <h1 className="page-hero-bleed__title">{title}</h1>
            {description && (
              <p className="page-hero-bleed__description">{description}</p>
            )}
            {children && <div className="mt-6">{children}</div>}
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </div>
    </header>
  );
}
