import fs from "node:fs";
import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  evaluateSeoHealth,
  routeKeyToPublicPath,
  validateStructuredDataJson,
} from "@/features/admin-seo/seo-scoring";
import { ADMIN_ROLES, hasAdminPermission } from "@/server/auth/rbac";

const mockFindUnique = vi.hoisted(() => vi.fn());

vi.mock("@/server/db/client", () => ({
  prisma: {
    seoMetadata: {
      findUnique: mockFindUnique,
      findMany: vi.fn().mockResolvedValue([]),
    },
  },
}));

import { resolvePageSeoMetadata } from "@/server/db/repositories/seo-repository";

const ROOT = process.cwd();

function collectFiles(dirRel: string, exts: Set<string>): string[] {
  const abs = path.join(ROOT, dirRel);
  if (!fs.existsSync(abs)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    const rel = path.join(dirRel, entry.name);
    if (entry.isDirectory()) {
      if (rel === path.join("src", "generated")) continue;
      results.push(...collectFiles(rel, exts));
    } else if (exts.has(path.extname(entry.name).toLowerCase())) {
      results.push(rel);
    }
  }
  return results;
}

describe("SEO Scoring, RBAC, Metadata Fallback & 3D Zero-Geometry Guards", () => {
  const originalDbUrl = process.env.DATABASE_URL;

  beforeEach(() => {
    vi.clearAllMocks();
    process.env.DATABASE_URL = originalDbUrl;
  });

  it("scores optimal bilingual SEO records at 100", () => {
    const result = evaluateSeoHealth({
      routeKey: "home",
      entityType: "STATIC_PAGE",
      metaTitleEn: "Shalom Treks | Nepal Trekking & Custom Himalayan Journeys",
      metaTitleHe: "שלום טרקס | טרקים בנפאל ומסעות הימלאיה בהתאמה אישית",
      metaDescriptionEn:
        "Plan classic or custom Nepal treks in English and Hebrew with transparent USD pricing, vetted mountain guides, and Kathmandu-based logistics.",
      metaDescriptionHe:
        "תכננו טרק קלאסי או מותאם אישית בנפאל בעברית ובאנגלית עם תמחור שקוף בדולר, מדריכי הרים מוסמכים ותמיכה מלאה מקטמנדו.",
      ogImageUrl: "/himalayan-trekking-panorama.png",
      canonicalUrl: "https://shalomtreks.com/en",
      robotsIndex: true,
      structuredDataJson: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "TravelAgency",
        name: "Shalom Treks",
      }),
    });

    expect(result.score).toBe(100);
    expect(result.status).toBe("OPTIMAL");
    expect(result.issues).toEqual([]);
  });

  it("flags short copy, missing OG image, and invalid JSON-LD cleanly", () => {
    const result = evaluateSeoHealth({
      routeKey: "trip:test",
      entityType: "TRIP",
      metaTitleEn: "Too short",
      metaTitleHe: "קצר",
      metaDescriptionEn: "Short desc.",
      metaDescriptionHe: "תיאור קצר.",
      ogImageUrl: "",
      canonicalUrl: "ftp://invalid",
      robotsIndex: false,
      structuredDataJson: "{broken-json",
    });

    expect(result.status).toBe("CRITICAL");
    expect(result.score).toBeLessThan(60);
    const codes = result.issues.map((i) => i.code);
    expect(codes).toContain("TITLE_EN_SHORT");
    expect(codes).toContain("DESC_EN_SHORT");
    expect(codes).toContain("OG_IMAGE_MISSING");
    expect(codes).toContain("CANONICAL_INVALID");
    expect(codes).toContain("JSON_LD_INVALID");
    expect(codes).toContain("NOINDEX_ENABLED");
  });

  it("validates JSON-LD syntax and rejects primitive roots", () => {
    expect(validateStructuredDataJson(null).valid).toBe(true);
    expect(validateStructuredDataJson('{"@type":"Trip"}').valid).toBe(true);
    expect(validateStructuredDataJson("42").valid).toBe(false);
    expect(validateStructuredDataJson("{bad").valid).toBe(false);
  });

  it("maps route keys to public localized paths accurately", () => {
    expect(routeKeyToPublicPath("home", "en")).toBe("/en");
    expect(routeKeyToPublicPath("home", "he")).toBe("/he");
    expect(routeKeyToPublicPath("trips", "en")).toBe("/en/trips");
    expect(routeKeyToPublicPath("trip:everest-base-camp", "he")).toBe(
      "/he/trips/everest-base-camp",
    );
    expect(routeKeyToPublicPath("destination:annapurna", "en")).toBe(
      "/en/destinations/annapurna",
    );
  });

  it("enforces seo:read and seo:write across all 6 staff roles", () => {
    const readExpected: Record<string, boolean> = {
      ADMIN: true,
      CONTENT_MANAGER: true,
      PRICING_MANAGER: true,
      OPERATIONS: true,
      FINANCE: false,
      VIEWER: true,
    };
    const writeExpected: Record<string, boolean> = {
      ADMIN: true,
      CONTENT_MANAGER: true,
      PRICING_MANAGER: false,
      OPERATIONS: false,
      FINANCE: false,
      VIEWER: false,
    };

    for (const role of ADMIN_ROLES) {
      expect(hasAdminPermission(role, "seo:read"), `${role} seo:read`).toBe(
        readExpected[role],
      );
      expect(hasAdminPermission(role, "seo:write"), `${role} seo:write`).toBe(
        writeExpected[role],
      );
    }
  });

  it("fails open to fallback metadata when DATABASE_URL is absent", async () => {
    process.env.DATABASE_URL = "";
    const resolved = await resolvePageSeoMetadata({
      routeKey: "home",
      locale: "en",
      fallback: {
        title: "Fallback Title",
        description: "Fallback Description",
        ogImageUrl: "/himalayan-trekking-panorama.png",
      },
    });

    expect(mockFindUnique).not.toHaveBeenCalled();
    expect(resolved.metadata.title).toBe("Fallback Title");
    expect(resolved.metadata.description).toBe("Fallback Description");
    expect(resolved.jsonLd).toBeNull();
  });

  it("applies persisted DB SEO overrides and JSON-LD for Hebrew locale", async () => {
    process.env.DATABASE_URL = "file:./prisma/dev.db";
    mockFindUnique.mockResolvedValue({
      id: "seo-1",
      routeKey: "home",
      entityType: "STATIC_PAGE",
      entitySlug: null,
      metaTitleEn: "EN Custom Title",
      metaTitleHe: "כותרת מותאמת בעברית",
      metaDescriptionEn: "EN custom description text here.",
      metaDescriptionHe: "תיאור מותאם בעברית עבור מנוע החיפוש.",
      ogTitleEn: null,
      ogTitleHe: "כותרת שיתוף בעברית",
      ogDescriptionEn: null,
      ogDescriptionHe: null,
      ogImageUrl: "/images/3d/himalayan-peak-diorama.png",
      canonicalUrl: null,
      keywords: "nepal, trekking",
      robotsIndex: true,
      robotsFollow: true,
      structuredDataJson: '{"@context":"https://schema.org","@type":"TravelAgency"}',
      updatedById: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const resolved = await resolvePageSeoMetadata({
      routeKey: "home",
      locale: "he",
      fallback: {
        title: "Fallback HE",
        description: "Fallback HE Desc",
      },
    });

    expect(resolved.metadata.title).toBe("כותרת מותאמת בעברית");
    expect(resolved.metadata.openGraph?.title).toBe("כותרת שיתוף בעברית");
    expect(resolved.metadata.robots).toEqual({ index: true, follow: true });
    expect(resolved.jsonLd).toEqual({
      "@context": "https://schema.org",
      "@type": "TravelAgency",
    });
  });

  it("enforces zero geometric shape art and verifies all 6 bespoke 3D assets exist", () => {
    const sourceFiles = collectFiles("src", new Set([".ts", ".tsx", ".css"]));
    for (const rel of sourceFiles) {
      const content = fs.readFileSync(path.join(ROOT, rel), "utf8");
      expect(
        /clip-path\s*:\s*polygon\(/i.test(content),
        `Found forbidden clip-path polygon in ${rel}`,
      ).toBe(false);
      expect(
        content.includes("home-hero__mountains"),
        `Found legacy hero mountain SVG class in ${rel}`,
      ).toBe(false);
      expect(
        content.includes("bm__map"),
        `Found legacy builder SVG polygon map in ${rel}`,
      ).toBe(false);
      expect(
        content.includes("bm__orbit"),
        `Found legacy geometric orbit rings in ${rel}`,
      ).toBe(false);
    }

    const expectedAssets = [
      "himalayan-peak-diorama.png",
      "expedition-compass.png",
      "trek-pack-gear.png",
      "ops-command-globe.png",
      "seo-radar-beacon.png",
      "alpine-portal-pass.png",
    ];
    for (const file of expectedAssets) {
      const abs = path.join(ROOT, "public", "images", "3d", file);
      expect(
        fs.existsSync(abs),
        `Missing 3D asset: ${file}`,
      ).toBe(true);
      expect(
        fs.statSync(abs).size,
        `Empty 3D asset: ${file}`,
      ).toBeGreaterThan(50_000);
    }

    // Assert legacy serif/system fonts removed from app CSS
    const appCssFiles = ["globals.css", "home.css", "site-chrome.css"];
    for (const cssName of appCssFiles) {
      const css = fs.readFileSync(path.join(ROOT, "src", "app", cssName), "utf8");
      expect(
        /font-family\s*:[^;]*\b(Georgia|Avenir Next)\b/i.test(css),
        `Legacy font-family still present in src/app/${cssName}`,
      ).toBe(false);
    }

    // Assert hero video has no shade veil in homepage
    const homePage = fs.readFileSync(
      path.join(ROOT, "src", "app", "[locale]", "page.tsx"),
      "utf8",
    );
    expect(homePage.includes("home-hero__veil")).toBe(false);
    expect(homePage.includes("compact")).toBe(true);
  });

  it("verifies glass-ready light logo, crisp section transitions, and compact TripCard mode", () => {
    const lightLogoPath = path.join(ROOT, "public", "shalom_treks_logo_light.svg");
    expect(fs.existsSync(lightLogoPath)).toBe(true);
    const lightLogo = fs.readFileSync(lightLogoPath, "utf8");
    expect(lightLogo.includes("<svg")).toBe(true);
    expect(lightLogo.includes("#4fc3e0")).toBe(true);
    expect(lightLogo.includes("#ffffff")).toBe(true);
    expect(
      /#(fbbf24|f59e0b|fcd34d|fde68a|d97706|b45309|eab308|facc15|ca8a04)/i.test(
        lightLogo,
      ),
    ).toBe(false);

    const siteChromeCss = fs.readFileSync(
      path.join(ROOT, "src", "app", "site-chrome.css"),
      "utf8",
    );
    expect(siteChromeCss.includes(".sec--dark::before")).toBe(false);
    expect(siteChromeCss.includes(".sec--dark::after")).toBe(false);
    expect(siteChromeCss.includes("height: clamp(3rem, 5vw, 4.5rem)")).toBe(false);
    expect(siteChromeCss.includes("background: rgb(255 255 255 / 94%)")).toBe(false);

    const tripCardSrc = fs.readFileSync(
      path.join(ROOT, "src", "features", "trips", "components", "trip-card.tsx"),
      "utf8",
    );
    expect(tripCardSrc.includes("compact?: boolean")).toBe(true);
    expect(tripCardSrc.includes("tc--compact")).toBe(true);
    expect(tripCardSrc.includes("tc__compact-summary")).toBe(true);
    expect(tripCardSrc.includes("tc__compact-customize")).toBe(true);
    expect(tripCardSrc.includes("tc__compact-season")).toBe(true);
  });
});
