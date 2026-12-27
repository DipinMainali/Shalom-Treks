"use client";

import { useEffect, useState, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { photoUrl } from "@/features/home/home-images";
import {
  ArrowRight,
  Compass,
  Mountain,
  Pause,
  Play,
  ShieldCheck,
  Sliders,
} from "lucide-react";

interface JourneyChapter {
  id: string;
  step: string;
  altitude: string;
  location: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  orbitImage: string;
  scenePhoto: string;
  icon: "compass" | "pack" | "pass" | "peak";
}

interface JourneyStory3DProps {
  locale: Locale;
}

const CHAPTERS_EN: JourneyChapter[] = [
  {
    id: "course",
    step: "01",
    altitude: "1,400m",
    location: "Kathmandu",
    title: "Chart Your Course",
    summary: "Pick a classic trail or shape your own route in English or Hebrew.",
    image: "/images/3d/expedition-compass.png",
    imageAlt: "Floating 3D sapphire alpine expedition compass",
    orbitImage: "/images/3d/himalayan-peak-island.png",
    scenePhoto: photoUrl("alpineLake", 1200),
    icon: "compass",
  },
  {
    id: "equip",
    step: "02",
    altitude: "2,860m",
    location: "Trailhead",
    title: "Pack & Acclimatize",
    summary: "Licensed guides, gear pacing, and real mountain readiness.",
    image: "/images/3d/trek-pack-gear.png",
    imageAlt: "Floating 3D alpine expedition backpack, ice axe, and crampons",
    orbitImage: "/images/3d/expedition-compass.png",
    scenePhoto: photoUrl("khumjungTrail", 1200),
    icon: "pack",
  },
  {
    id: "permits",
    step: "03",
    altitude: "3,860m",
    location: "High Valley",
    title: "Permits & Live Pass",
    summary: "TIMS, park permits, and locked USD quote in one traveler portal.",
    image: "/images/3d/alpine-portal-pass.png",
    imageAlt: "Floating 3D alpine trekking permit pass and mountain crest",
    orbitImage: "/images/3d/trek-pack-gear.png",
    scenePhoto: photoUrl("cairnFlags", 1200),
    icon: "pass",
  },
  {
    id: "summit",
    step: "04",
    altitude: "5,545m",
    location: "High Pass",
    title: "Summit Adventure",
    summary: "Sherpa valleys, prayer-flag ridges, and pure Himalayan joy.",
    image: "/images/3d/himalayan-peak-island.png",
    imageAlt: "Floating 3D Himalayan mountain peak island diorama",
    orbitImage: "/images/3d/alpine-portal-pass.png",
    scenePhoto: photoUrl("everestFlags", 1200),
    icon: "peak",
  },
];

const CHAPTERS_HE: JourneyChapter[] = [
  {
    id: "course",
    step: "01",
    altitude: "1,400 מ׳",
    location: "קטמנדו",
    title: "מתכננים מסלול",
    summary: "בחרו טרק קלאסי או עצבו מסלול פרטי בעברית או באנגלית.",
    image: "/images/3d/expedition-compass.png",
    imageAlt: "מצפן הרים תלת־ממדי צף בצבעי כחול כהה וקרחון",
    orbitImage: "/images/3d/himalayan-peak-island.png",
    scenePhoto: photoUrl("alpineLake", 1200),
    icon: "compass",
  },
  {
    id: "equip",
    step: "02",
    altitude: "2,860 מ׳",
    location: "תחילת השביל",
    title: "ציוד והתאקלמות",
    summary: "מדריכים מוסמכים, קצב גובה בטוח והיערכות אמיתית לשטח.",
    image: "/images/3d/trek-pack-gear.png",
    imageAlt: "ציוד טרק תלת־ממדי צף כולל תיק גב, גרזן קרח וקרמפונים",
    orbitImage: "/images/3d/expedition-compass.png",
    scenePhoto: photoUrl("khumjungTrail", 1200),
    icon: "pack",
  },
  {
    id: "permits",
    step: "03",
    altitude: "3,860 מ׳",
    location: "עמק גבוה",
    title: "אישורים וכרטיס מסע",
    summary: "אישורי TIMS ושמורות והצעת מחיר נעולה בפורטל אישי.",
    image: "/images/3d/alpine-portal-pass.png",
    imageAlt: "כרטיס אישור הרים תלת־ממדי צף עם סמל פסגה",
    orbitImage: "/images/3d/trek-pack-gear.png",
    scenePhoto: photoUrl("cairnFlags", 1200),
    icon: "pass",
  },
  {
    id: "summit",
    step: "04",
    altitude: "5,545 מ׳",
    location: "מעבר גבוה",
    title: "חוויית הפסגה",
    summary: "עמקי שרפה, דגלי תפילה ונופי הימלאיה בלתי נשכחים.",
    image: "/images/3d/himalayan-peak-island.png",
    imageAlt: "דגם אי פסגות הימלאיה תלת־ממדי צף",
    orbitImage: "/images/3d/alpine-portal-pass.png",
    scenePhoto: photoUrl("everestFlags", 1200),
    icon: "peak",
  },
];

function ChapterIcon({ icon }: { icon: JourneyChapter["icon"] }) {
  switch (icon) {
    case "compass":
      return <Compass className="size-4" aria-hidden="true" />;
    case "pack":
      return <Sliders className="size-4" aria-hidden="true" />;
    case "pass":
      return <ShieldCheck className="size-4" aria-hidden="true" />;
    case "peak":
      return <Mountain className="size-4" aria-hidden="true" />;
  }
}

export function JourneyStory3D({ locale }: JourneyStory3DProps) {
  const isHe = locale === "he";
  const chapters = isHe ? CHAPTERS_HE : CHAPTERS_EN;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    if (!isPlaying) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % chapters.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [chapters.length, isPlaying]);

  const active = chapters[activeIndex] ?? chapters[0];
  const progressPct = ((activeIndex + 1) / chapters.length) * 100;

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    setTilt({
      rx: Number((-ny * 14).toFixed(2)),
      ry: Number((nx * 16).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      className="sec story3d"
      id="journey-story"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      <div className="story3d__backdrop" aria-hidden="true">
        <Image
          src="/himalayan-trekking-panorama.png"
          alt=""
          fill
          sizes="100vw"
          className="story3d__bg-img"
        />
        <div className="story3d__bg-veil" />
      </div>

      <div className="container-home relative z-10">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="sec__head" style={{ marginBottom: 0 }}>
            <span className="sec-eyebrow">
              {isHe ? "המסע בתלת־ממד" : "The Journey in 3D"}
            </span>
            <h2 className="sec-title">
              {isHe ? "חיים על השביל" : "Feel Every Step of the Trail"}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--mountain-blue)]/25 bg-white/85 px-4 text-xs font-bold text-[var(--navy)] shadow-xs backdrop-blur-md transition hover:border-[var(--glacier)] hover:bg-white"
          >
            {isPlaying ? (
              <>
                <Pause className="size-3.5 text-[var(--mountain-blue)]" aria-hidden="true" />
                <span>{isHe ? "השהה" : "Pause"}</span>
              </>
            ) : (
              <>
                <Play className="size-3.5 text-[var(--mountain-blue)]" aria-hidden="true" />
                <span>{isHe ? "הפעל" : "Play"}</span>
              </>
            )}
          </button>
        </div>

        <div className="story3d__grid mt-8">
          {/* Interactive 3D Floating Cutout Canvas backed by real Himalayan nature scene */}
          <div
            className="story3d__stage"
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
          >
            <div className="story3d__scene-photo" aria-hidden="true">
              <Image
                key={`scene-${active.id}`}
                src={active.scenePhoto}
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
                className="story3d__scene-img"
              />
              <div className="story3d__scene-veil" />
            </div>
            <div className="story3d__halo" aria-hidden="true" />

            <div className="story3d__orbit-asset" aria-hidden="true">
              <Image
                key={`orbit-${active.id}`}
                src={active.orbitImage}
                alt=""
                width={170}
                height={170}
                unoptimized
                className="story3d__orbit-img"
              />
            </div>

            <div
              className="story3d__hero-rig"
              style={
                {
                  "--rx": `${tilt.rx}deg`,
                  "--ry": `${tilt.ry}deg`,
                } as CSSProperties
              }
            >
              <Image
                key={`active-${active.id}`}
                src={active.image}
                alt={active.imageAlt}
                width={520}
                height={520}
                priority={activeIndex === 0}
                unoptimized
                className="story3d__cutout"
              />
            </div>

            <div className="story3d__telemetry">
              <span className="story3d__step-badge">{active.step}</span>
              <div>
                <p className="text-[10px] font-bold tracking-widest uppercase text-[var(--secondary-text)]">
                  {active.location}
                </p>
                <p
                  dir="ltr"
                  className="font-mono text-lg font-black tabular-nums text-[var(--navy)]"
                >
                  {active.altitude}
                </p>
              </div>
            </div>
          </div>

          {/* Concise Story Rail */}
          <div className="story3d__rail">
            <div className="story3d__progress-track" aria-hidden="true">
              <span
                className="story3d__progress-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div
              className="space-y-3"
              role="tablist"
              aria-label={isHe ? "שלבי המסע" : "Journey chapters"}
            >
              {chapters.map((chapter, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveIndex(index);
                      setIsPlaying(false);
                    }}
                    className={`story3d__chapter ${isSelected ? "is-active" : ""}`}
                  >
                    <div className="flex items-center gap-3.5 text-start">
                      <span className="story3d__chapter-icon">
                        <ChapterIcon icon={chapter.icon} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-bold text-[var(--navy)] sm:text-lg">
                            {chapter.title}
                          </h3>
                          <span
                            dir="ltr"
                            className="font-mono text-xs font-bold tabular-nums text-[var(--mountain-blue)]"
                          >
                            {chapter.altitude}
                          </span>
                        </div>
                        {isSelected && (
                          <p className="story3d__chapter-body mt-1 text-sm text-[var(--secondary-text)]">
                            {chapter.summary}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={`/${locale}/trip-builder`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--navy)] px-6 text-xs font-bold text-white shadow-md transition hover:bg-[var(--mountain-blue)]"
              >
                <Sliders className="size-3.5" aria-hidden="true" />
                <span>{isHe ? "בנו את המסלול" : "Build Your Trip"}</span>
              </Link>
              <Link
                href={`/${locale}/trips`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--mountain-blue)]/25 bg-white/85 px-5 text-xs font-bold text-[var(--navy)] transition hover:border-[var(--glacier)] hover:bg-white"
              >
                <span>{isHe ? "כל המסלולים" : "Explore Trips"}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
