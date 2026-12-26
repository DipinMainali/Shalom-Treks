import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { buildWhatsAppUrl } from "@/lib/config/contact";
import {
  CheckCircle2,
  MessageCircle,
  Sliders,
  Sparkles,
} from "lucide-react";

interface TravelerTrustSidebarCardProps {
  locale: Locale;
  artSrc?: string;
  artAlt?: string;
}

export function TravelerTrustSidebarCard({
  locale,
  artSrc = "/images/3d/expedition-compass.png",
  artAlt,
}: TravelerTrustSidebarCardProps) {
  const isHe = locale === "he";
  const waUrl = buildWhatsAppUrl(
    isHe
      ? "שלום שלום טרקס! אשמח להתייעץ לגבי מסלול מתאים בנפאל."
      : "Shalom Treks! I would love advice on choosing the right Nepal trek.",
  );

  const trustPoints = isHe
    ? [
        "מדריכי הרים מוסמכים ומקומיים",
        "מחיר דולרי שקוף ונעול בהצעה",
        "ליווי אישי בעברית ובאנגלית",
      ]
    : [
        "Licensed local Himalayan guides",
        "Locked, transparent USD pricing",
        "Direct Hebrew & English support",
      ];

  return (
    <div className="art-3d-card p-5 text-white">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glacier-highlight)]/35 bg-white/10 px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase text-[var(--glacier-highlight)]">
          <Sparkles className="size-3" aria-hidden="true" />
          {isHe ? "צוות קטמנדו איתכם" : "Kathmandu Desk"}
        </span>
        <Image
          src={artSrc}
          alt={artAlt || (isHe ? "איור תלת־ממדי של חוויית טרק" : "3D Himalayan trail enjoyment icon")}
          width={68}
          height={68}
          unoptimized
          className="art-3d-float art-3d-cutout -my-2 size-16 shrink-0"
        />
      </div>

      <h3 className="editorial-heading mt-3 text-lg font-bold text-white">
        {isHe ? "מתכננים ביחד, צעד אחר צעד" : "Join the Trail Community"}
      </h3>

      <ul className="mt-3 space-y-2 text-xs text-white/85">
        {trustPoints.map((point) => (
          <li key={point} className="flex items-center gap-2">
            <CheckCircle2
              className="size-3.5 shrink-0 text-[var(--glacier-highlight)]"
              aria-hidden="true"
            />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 grid grid-cols-1 gap-2">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[var(--glacier)] px-4 text-xs font-bold text-[var(--navy)] transition hover:bg-[var(--glacier-highlight)]"
        >
          <MessageCircle className="size-3.5" aria-hidden="true" />
          <span>{isHe ? "שיחה בוואטסאפ" : "Chat on WhatsApp"}</span>
        </a>
        <Link
          href={`/${locale}/trip-builder`}
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 text-xs font-bold text-white transition hover:border-[var(--glacier)] hover:bg-white/18"
        >
          <Sliders className="size-3.5" aria-hidden="true" />
          <span>{isHe ? "בניית מסלול אישי" : "Build Your Trip"}</span>
        </Link>
      </div>
    </div>
  );
}
