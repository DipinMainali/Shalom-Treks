import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageIntroMetaChip {
  label: string;
  icon?: ReactNode;
}

interface PageIntroProps extends Omit<ComponentProps<"header">, "title"> {
  eyebrow: string;
  title: string;
  description?: string;
  alignment?: "start" | "center";
  compact?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  backgroundImage?: string;
  metaChips?: PageIntroMetaChip[];
  actions?: ReactNode;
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
  backgroundImage,
  metaChips,
  actions,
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
      {backgroundImage && (
        <div className="page-hero-bleed__media" aria-hidden="true">
          <Image
            src={backgroundImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="page-hero-bleed__img"
          />
          <div className="page-hero-bleed__veil" />
        </div>
      )}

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
              <span
                key={`${crumb.label}-${idx}`}
                className="inline-flex items-center gap-1.5"
              >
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
            {metaChips && metaChips.length > 0 && (
              <div className="page-hero-bleed__meta">
                {metaChips.map((chip, idx) => (
                  <span key={`${chip.label}-${idx}`} className="page-hero-bleed__chip">
                    {chip.icon}
                    <span>{chip.label}</span>
                  </span>
                ))}
              </div>
            )}
            {actions && (
              <div className="page-hero-bleed__actions">{actions}</div>
            )}
            {children && <div className="mt-6">{children}</div>}
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </div>
    </header>
  );
}
