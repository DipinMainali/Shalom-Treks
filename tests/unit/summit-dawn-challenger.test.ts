import fs from "node:fs";
import path from "node:path";
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { getCatalogDataSource } from "@/lib/api/rust-backend-client";
import { getTrustPagesCopy } from "@/features/content/trust-pages-copy";
import { getToolsCopy, TOOLS_COPY } from "@/features/tools/tools-copy";
import { getDestinationsCopy } from "@/features/destinations/destinations-copy";
import { getMessages } from "@/lib/i18n/messages";
import {
  CURATED_TREKS,
  SAMPLE_DEPARTURES,
} from "@/features/tools/data/curated-treks";

vi.mock("next/navigation", () => ({
  usePathname: () => "/he",
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children?: ReactNode;
    [key: string]: unknown;
  }) => createElement("a", { href, ...rest }, children),
}));

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    width,
    height,
    className,
  }: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    className?: string;
    fill?: boolean;
    priority?: boolean;
    sizes?: string;
  }) => createElement("img", { src, alt, width, height, className }),
}));

const ROOT = process.cwd();

function readProjectFile(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function collectFiles(dirRelPath: string, exts: Set<string>): string[] {
  const absDir = path.join(ROOT, dirRelPath);
  if (!fs.existsSync(absDir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(absDir, { withFileTypes: true })) {
    const rel = path.join(dirRelPath, entry.name);
    if (entry.isDirectory()) {
      if (rel === path.join("src", "generated")) continue;
      results.push(...collectFiles(rel, exts));
    } else if (exts.has(path.extname(entry.name).toLowerCase())) {
      results.push(rel);
    }
  }
  return results;
}

/**
 * Strips <svg>...</svg>, <script>...</script>, <style>...</style>, and any
 * element subtree bearing dir="ltr" (such as <bdi dir="ltr">...</bdi>), then
 * extracts plain text to detect un-isolated multi-digit altitudes/prices/times
 * in Hebrew RTL HTML.
 */
function extractUnisolatedRtlText(html: string): string {
  let stripped = html
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, " ")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ");

  let prev = "";
  while (prev !== stripped) {
    prev = stripped;
    stripped = stripped.replace(
      /<([a-z0-9]+)\b[^>]*\bdir=["']ltr["'][^>]*>(?:(?!<\1\b)[\s\S])*?<\/\1>/gi,
      " ",
    );
  }

  return stripped
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

describe("Gate 2 Challenger Shard 1 — 1. Unconfigured / Zero-DB Workers Simulation", () => {
  it("renders all catalog-reading server routes cleanly when DATABASE_URL and BACKEND_API_URL are unset (unconfigured)", async () => {
    const prevDb = process.env.DATABASE_URL;
    const prevApi = process.env.BACKEND_API_URL;
    delete process.env.DATABASE_URL;
    delete process.env.BACKEND_API_URL;

    try {
      expect(getCatalogDataSource()).toBe("unconfigured");

      const [
        { default: FindMyTrekPage },
        { default: ComparePage },
        { default: SeasonPlannerPage },
        { default: DeparturesPage },
        { default: GuideProfilePage },
        { default: TripsPage },
        { default: DestinationsPage },
        { default: HomePage },
      ] = await Promise.all([
        import("@/app/[locale]/find-my-trek/page"),
        import("@/app/[locale]/compare/page"),
        import("@/app/[locale]/season-planner/page"),
        import("@/app/[locale]/departures/page"),
        import("@/app/[locale]/guides/[slug]/page"),
        import("@/app/[locale]/trips/page"),
        import("@/app/[locale]/destinations/page"),
        import("@/app/[locale]/page"),
      ]);

      for (const locale of ["en", "he"] as const) {
        const findHtml = renderToStaticMarkup(
          await FindMyTrekPage({
            params: Promise.resolve({ locale }),
            searchParams: Promise.resolve({}),
          }),
        );
        expect(findHtml.length).toBeGreaterThan(500);

        const compareHtml = renderToStaticMarkup(
          await ComparePage({
            params: Promise.resolve({ locale }),
            searchParams: Promise.resolve({}),
          }),
        );
        expect(compareHtml).toContain(
          locale === "he" ? "מחנה הבסיס של האוורסט" : "Everest Base Camp",
        );

        const seasonHtml = renderToStaticMarkup(
          await SeasonPlannerPage({
            params: Promise.resolve({ locale }),
          }),
        );
        expect(seasonHtml.length).toBeGreaterThan(500);

        const depHtml = renderToStaticMarkup(
          await DeparturesPage({
            params: Promise.resolve({ locale }),
          }),
        );
        expect(depHtml.length).toBeGreaterThan(500);

        const guideHtml = renderToStaticMarkup(
          await GuideProfilePage({
            params: Promise.resolve({ locale, slug: "pemba-s" }),
            searchParams: Promise.resolve({}),
          }),
        );
        expect(guideHtml.length).toBeGreaterThan(500);

        const tripsHtml = renderToStaticMarkup(
          await TripsPage({
            params: Promise.resolve({ locale }),
            searchParams: Promise.resolve({}),
          }),
        );
        expect(tripsHtml).toContain(
          locale === "he"
            ? "רשימת הטרקים זמינה בחיבור לשרת הנתונים"
            : "Live catalog loads when connected to the trek data source",
        );

        const destHtml = renderToStaticMarkup(
          await DestinationsPage({
            params: Promise.resolve({ locale }),
          }),
        );
        expect(destHtml).toContain(
          getDestinationsCopy(locale).explorer.unconfiguredTitle,
        );

        const homeHtml = renderToStaticMarkup(
          await HomePage({
            params: Promise.resolve({ locale }),
          }),
        );
        expect(homeHtml.length).toBeGreaterThan(1000);
      }
    } finally {
      if (prevDb !== undefined) process.env.DATABASE_URL = prevDb;
      if (prevApi !== undefined) process.env.BACKEND_API_URL = prevApi;
    }
  });

  it("fails open cleanly on /find-my-trek, /compare, /season-planner, /departures when BACKEND_API_URL errors", async () => {
    const prevDb = process.env.DATABASE_URL;
    const prevApi = process.env.BACKEND_API_URL;
    const prevFetch = globalThis.fetch;
    delete process.env.DATABASE_URL;
    process.env.BACKEND_API_URL = "http://127.0.0.1:59999";
    globalThis.fetch = vi.fn().mockRejectedValue(new Error("ECONNREFUSED"));

    try {
      expect(getCatalogDataSource()).toBe("api");

      const [
        { default: FindMyTrekPage },
        { default: ComparePage },
        { default: SeasonPlannerPage },
        { default: DeparturesPage },
      ] = await Promise.all([
        import("@/app/[locale]/find-my-trek/page"),
        import("@/app/[locale]/compare/page"),
        import("@/app/[locale]/season-planner/page"),
        import("@/app/[locale]/departures/page"),
      ]);

      const [findHtml, compareHtml, seasonHtml, depHtml] = await Promise.all([
        FindMyTrekPage({
          params: Promise.resolve({ locale: "en" }),
          searchParams: Promise.resolve({}),
        }).then(renderToStaticMarkup),
        ComparePage({
          params: Promise.resolve({ locale: "en" }),
          searchParams: Promise.resolve({}),
        }).then(renderToStaticMarkup),
        SeasonPlannerPage({
          params: Promise.resolve({ locale: "en" }),
        }).then(renderToStaticMarkup),
        DeparturesPage({
          params: Promise.resolve({ locale: "en" }),
        }).then(renderToStaticMarkup),
      ]);

      expect(findHtml.length).toBeGreaterThan(500);
      expect(compareHtml).toContain("Everest Base Camp");
      expect(seasonHtml.length).toBeGreaterThan(500);
      expect(depHtml.length).toBeGreaterThan(500);
    } finally {
      globalThis.fetch = prevFetch;
      if (prevDb !== undefined) process.env.DATABASE_URL = prevDb;
      if (prevApi !== undefined) process.env.BACKEND_API_URL = prevApi;
      else delete process.env.BACKEND_API_URL;
    }
  });

  it("throws NEXT_NOT_FOUND cleanly for /guides/[slug], /trips/[slug], /destinations/[slug] with unknown slugs under unconfigured", async () => {
    const prevDb = process.env.DATABASE_URL;
    const prevApi = process.env.BACKEND_API_URL;
    delete process.env.DATABASE_URL;
    delete process.env.BACKEND_API_URL;

    try {
      const [
        { default: GuideProfilePage, generateMetadata: guideMeta },
        { default: TripDetailPage, generateMetadata: tripMeta },
        { default: DestinationDetailPage, generateMetadata: destMeta },
      ] = await Promise.all([
        import("@/app/[locale]/guides/[slug]/page"),
        import("@/app/[locale]/trips/[slug]/page"),
        import("@/app/[locale]/destinations/[slug]/page"),
      ]);

      await expect(
        GuideProfilePage({
          params: Promise.resolve({ locale: "en", slug: "non-existent-guide" }),
          searchParams: Promise.resolve({}),
        }),
      ).rejects.toThrow("NEXT_NOT_FOUND");
      expect(
        await guideMeta({
          params: Promise.resolve({ locale: "en", slug: "non-existent-guide" }),
        }),
      ).toEqual({ robots: { index: false, follow: false } });

      await expect(
        TripDetailPage({
          params: Promise.resolve({ locale: "en", slug: "everest-base-camp" }),
        }),
      ).rejects.toThrow("NEXT_NOT_FOUND");
      expect(
        await tripMeta({
          params: Promise.resolve({ locale: "en", slug: "everest-base-camp" }),
        }),
      ).toEqual({ title: "Trip Not Found — Shalom Treks" });

      await expect(
        DestinationDetailPage({
          params: Promise.resolve({ locale: "en", slug: "everest" }),
        }),
      ).rejects.toThrow("NEXT_NOT_FOUND");
      expect(
        await destMeta({
          params: Promise.resolve({ locale: "en", slug: "everest" }),
        }),
      ).toEqual({ title: "Region Not Found — Shalom Treks" });
    } finally {
      if (prevDb !== undefined) process.env.DATABASE_URL = prevDb;
      if (prevApi !== undefined) process.env.BACKEND_API_URL = prevApi;
    }
  });
});

describe("Gate 2 Challenger Shard 1 — 2. Query-Param & State Boundaries", () => {
  it("handles /compare with invalid + >3 slugs cleanly (keeps at most 3 valid slots)", async () => {
    const prevDb = process.env.DATABASE_URL;
    const prevApi = process.env.BACKEND_API_URL;
    delete process.env.DATABASE_URL;
    delete process.env.BACKEND_API_URL;

    try {
      const { default: ComparePage } = await import(
        "@/app/[locale]/compare/page"
      );

      const html = renderToStaticMarkup(
        await ComparePage({
          params: Promise.resolve({ locale: "en" }),
          searchParams: Promise.resolve({
            slugs:
              "unknown,everest-base-camp,unknown2,annapurna-circuit,langtang-valley,mardi-himal",
          }),
        }),
      );
      expect(html).toContain("3 / 3");
      expect(html).toContain("Everest Base Camp");
      expect(html).toContain("Annapurna Circuit");
      expect(html).toContain("Langtang Valley");
      expect(html).not.toContain('href="/en/trips/mardi-himal"');
    } finally {
      if (prevDb !== undefined) process.env.DATABASE_URL = prevDb;
      if (prevApi !== undefined) process.env.BACKEND_API_URL = prevApi;
    }
  });

  it("exposes whether /compare deduplicates repeated slugs in ?slugs=everest-base-camp,everest-base-camp", async () => {
    const { CompareTreksClient } = await import(
      "@/features/tools/components/compare-treks-client"
    );
    const copy = getToolsCopy("en");
    const html = renderToStaticMarkup(
      createElement(CompareTreksClient, {
        locale: "en",
        copy: copy.compare,
        common: copy.common,
        treks: CURATED_TREKS,
        initialSlugs: ["everest-base-camp", "everest-base-camp"],
      }),
    );

    const viewHrefMatches = html.match(/href="\/en\/trips\/everest-base-camp"/g) ?? [];
    expect(html).toContain("3 / 3");
    // 1 column for everest-base-camp (header View + bottom View Trek CTA = 2 links), not 2 duplicate columns (4 links)
    expect(viewHrefMatches.length).toBe(2);
    expect(html).toContain("Annapurna Base Camp");
    expect(html).toContain("Langtang Valley");
  });

  it("handles /find-my-trek with malformed/array/unknown query params without throwing", async () => {
    const prevDb = process.env.DATABASE_URL;
    const prevApi = process.env.BACKEND_API_URL;
    delete process.env.DATABASE_URL;
    delete process.env.BACKEND_API_URL;

    try {
      const { default: FindMyTrekPage } = await import(
        "@/app/[locale]/find-my-trek/page"
      );

      const html = renderToStaticMarkup(
        await FindMyTrekPage({
          params: Promise.resolve({ locale: "he" }),
          searchParams: Promise.resolve({
            season: ["bogus", "oct-nov"],
            days: "999",
            altitude: "<script>alert(1)</script>",
            fitness: "superhuman",
            stay: "castle",
            culture: "mars",
            budget: "free",
            view: "results",
          }),
        }),
      );
      expect(html.length).toBeGreaterThan(500);
      expect(html).not.toContain("<script>alert(1)</script>");
    } finally {
      if (prevDb !== undefined) process.env.DATABASE_URL = prevDb;
      if (prevApi !== undefined) process.env.BACKEND_API_URL = prevApi;
    }
  });

  it("handles /trips?shabbat=1&destination=invalid and invalid discovery bounds cleanly", async () => {
    const prevDb = process.env.DATABASE_URL;
    const prevApi = process.env.BACKEND_API_URL;
    delete process.env.DATABASE_URL;
    delete process.env.BACKEND_API_URL;

    try {
      const { default: TripsPage } = await import("@/app/[locale]/trips/page");
      const html = renderToStaticMarkup(
        await TripsPage({
          params: Promise.resolve({ locale: "en" }),
          searchParams: Promise.resolve({
            shabbat: "1",
            destination: "invalid",
            elevation: "SPACE",
            duration: "99999",
            sort: "drop-table",
          }),
        }),
      );
      expect(html.length).toBeGreaterThan(500);
    } finally {
      if (prevDb !== undefined) process.env.DATABASE_URL = prevDb;
      if (prevApi !== undefined) process.env.BACKEND_API_URL = prevApi;
    }
  });
});

describe("Gate 2 Challenger Shard 1 — 3. CSS Candidate Extraction Differential", () => {
  it("runs scripts/build-css.js regex across every TSX file in src/ and checks token compilation", () => {
    const tokenRegex = /([a-zA-Z0-9_\-\/\[\]\:\%#\.\(\)]+)/g;
    const compiledCss = readProjectFile("src/app/compiled-tailwind.css");
    const tsxFiles = collectFiles("src", new Set([".tsx"]));

    const longTokens: Array<{ file: string; token: string }> = [];
    const commaTokens: Array<{ file: string; token: string }> = [];
    const droppedBangTokens: Array<{ file: string; token: string }> = [];

    for (const rel of tsxFiles) {
      const normalized = rel.replace(/\\/g, "/");
      const content = readProjectFile(rel);

      for (const m of content.matchAll(/className\s*=\s*"([^"]*)"/g)) {
        const parts = m[1].split(/\s+/).filter(Boolean);
        for (const tok of parts) {
          if (tok.length >= 90) {
            longTokens.push({ file: normalized, token: tok });
          }
          if (
            tok.includes(",") &&
            normalized !== "src/features/chat/components/chat-widget.tsx"
          ) {
            commaTokens.push({ file: normalized, token: tok });
          }
          if (tok.startsWith("!") || tok.endsWith("!")) {
            const escaped = tok.replace(/([^\w-])/g, "\\$1");
            if (!compiledCss.includes(`.${escaped}`)) {
              droppedBangTokens.push({ file: normalized, token: tok });
            }
          }
          if (
            !tok.includes(",") &&
            !tok.includes("!") &&
            tok.length > 1 &&
            tok.length < 90
          ) {
            const matched = m[1].match(tokenRegex) || [];
            expect(matched).toContain(tok);
          }
        }
      }
    }

    expect(droppedBangTokens).toEqual([]);
    expect(longTokens).toEqual([]);
    expect(commaTokens).toEqual([]);

    const summitDawnCss = readProjectFile("src/app/summit-dawn.css");
    expect(summitDawnCss).toContain(".home-ready-card .sd-eyebrow");
    expect(summitDawnCss).toContain(".home-cta-final .sd-eyebrow");
    expect(summitDawnCss).toContain(".home-cta-final .sd-lead");
    expect(summitDawnCss).toContain(".page-hero-bleed .sd-eyebrow");
    expect(summitDawnCss).toContain(".sd-card--glass .sd-eyebrow");
  });
});

describe("Gate 2 Challenger Shard 1 — 4. RTL, Directional CSS & Chat Preservation Probes", () => {
  it("preserves uncommitted chat-widget.tsx, globals.css chat-panel rules, and messages/*.json chatTitle", () => {
    const enMsgs = getMessages("en");
    const heMsgs = getMessages("he");
    expect(enMsgs.chatTitle).toBe("Shalom Treks Guide");
    expect(heMsgs.chatTitle).toBe("מדריך שלום טרקס");

    const globalsCss = readProjectFile("src/app/globals.css");
    expect(globalsCss).toContain(".chat-panel {");
    expect(globalsCss).toContain(".chat-panel--expanded {");
    expect(globalsCss).toContain(".chat-composer-input:focus");
    expect(globalsCss).toContain(".chat-panel-enter {");
    expect(globalsCss).toContain(".chat-typing-dot {");

    const chatWidget = readProjectFile(
      "src/features/chat/components/chat-widget.tsx",
    );
    expect(chatWidget).toContain("chat-panel--expanded");
    expect(chatWidget).toContain("chat-composer-input");

    expect(fs.existsSync(path.join(ROOT, "design"))).toBe(true);
  });

  it("does not mix logical start-1/2 or end-1/2 with physical -translate-x-1/2 in about/page.tsx", () => {
    const aboutSource = readProjectFile("src/app/[locale]/about/page.tsx");
    expect(aboutSource).not.toMatch(/\b(?:start|end)-1\/2\b[^\n]*-translate-x-1\/2/);
    expect(aboutSource).toContain("left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2");
  });

  it("checks rendered Hebrew (he) HTML across new & upgraded components for un-isolated multi-digit altitudes/prices/times", async () => {
    const [
      { TrekQuizClient, DEFAULT_QUIZ_ANSWERS },
      { ReadinessPlanClient },
      { CompareTreksClient },
      { SeasonPlannerClient },
      { GroupDeparturesClient },
      { StoriesJournalClient },
      { PackingListClient },
      { LiveTrackerPreviewClient },
      { FamilySharePreviewClient },
      { PostTripMemoriesClient },
      { SafetyCenterClient },
      { HonestPricingClient },
      { ReviewsHubClient },
      { NepalRulesClient },
      { GuidesDirectorySection },
    ] = await Promise.all([
      import("@/features/tools/components/trek-quiz-client"),
      import("@/features/tools/components/readiness-plan-client"),
      import("@/features/tools/components/compare-treks-client"),
      import("@/features/tools/components/season-planner-client"),
      import("@/features/tools/components/group-departures-client"),
      import("@/features/tools/components/stories-journal-client"),
      import("@/features/tools/components/packing-list-client"),
      import("@/features/tools/components/live-tracker-preview-client"),
      import("@/features/tools/components/family-share-preview-client"),
      import("@/features/tools/components/post-trip-memories-client"),
      import("@/features/content/components/safety-center-client"),
      import("@/features/content/components/honest-pricing-client"),
      import("@/features/content/components/reviews-hub-client"),
      import("@/features/content/components/nepal-rules-client"),
      import("@/features/content/components/guides-directory-section"),
    ]);

    const tools = getToolsCopy("he");
    const trust = getTrustPagesCopy("he");

    const components: Array<{ name: string; html: string }> = [
      {
        name: "TrekQuizClient",
        html: renderToStaticMarkup(
          createElement(TrekQuizClient, {
            locale: "he",
            copy: tools.findMyTrek,
            common: tools.common,
            initialAnswers: DEFAULT_QUIZ_ANSWERS,
            initialShowResults: true,
          }),
        ),
      },
      {
        name: "ReadinessPlanClient",
        html: renderToStaticMarkup(
          createElement(ReadinessPlanClient, {
            locale: "he",
            copy: tools.readiness,
            common: tools.common,
          }),
        ),
      },
      {
        name: "CompareTreksClient",
        html: renderToStaticMarkup(
          createElement(CompareTreksClient, {
            locale: "he",
            copy: tools.compare,
            common: tools.common,
            treks: CURATED_TREKS,
            initialSlugs: [
              "everest-base-camp",
              "annapurna-base-camp",
              "langtang-valley",
            ],
          }),
        ),
      },
      {
        name: "SeasonPlannerClient",
        html: renderToStaticMarkup(
          createElement(SeasonPlannerClient, {
            locale: "he",
            copy: tools.seasonPlanner,
            treks: CURATED_TREKS,
          }),
        ),
      },
      {
        name: "GroupDeparturesClient",
        html: renderToStaticMarkup(
          createElement(GroupDeparturesClient, {
            locale: "he",
            copy: tools.departures,
            common: tools.common,
            departures: SAMPLE_DEPARTURES,
            hasLiveDepartures: false,
          }),
        ),
      },
      {
        name: "StoriesJournalClient",
        html: renderToStaticMarkup(
          createElement(StoriesJournalClient, {
            locale: "he",
            copy: tools.stories,
            common: tools.common,
          }),
        ),
      },
      {
        name: "PackingListClient",
        html: renderToStaticMarkup(
          createElement(PackingListClient, {
            locale: "he",
            copy: tools.packingList,
            common: tools.common,
          }),
        ),
      },
      {
        name: "LiveTrackerPreviewClient",
        html: renderToStaticMarkup(
          createElement(LiveTrackerPreviewClient, {
            locale: "he",
            copy: tools.tracker,
            common: tools.common,
          }),
        ),
      },
      {
        name: "FamilySharePreviewClient",
        html: renderToStaticMarkup(
          createElement(FamilySharePreviewClient, {
            initialLocale: "he",
            copyByLocale: {
              en: TOOLS_COPY.en.familyShare,
              he: TOOLS_COPY.he.familyShare,
            },
            commonByLocale: {
              en: TOOLS_COPY.en.common,
              he: TOOLS_COPY.he.common,
            },
          }),
        ),
      },
      {
        name: "PostTripMemoriesClient",
        html: renderToStaticMarkup(
          createElement(PostTripMemoriesClient, {
            locale: "he",
            copy: tools.memories,
            common: tools.common,
          }),
        ),
      },
      {
        name: "SafetyCenterClient",
        html: renderToStaticMarkup(
          createElement(SafetyCenterClient, {
            locale: "he",
            copy: trust.safety,
            badges: trust.badges,
          }),
        ),
      },
      {
        name: "HonestPricingClient",
        html: renderToStaticMarkup(
          createElement(HonestPricingClient, {
            locale: "he",
            copy: trust.honestPricing,
            badges: trust.badges,
          }),
        ),
      },
      {
        name: "ReviewsHubClient",
        html: renderToStaticMarkup(
          createElement(ReviewsHubClient, {
            locale: "he",
            copy: trust.reviews,
            badges: trust.badges,
          }),
        ),
      },
      {
        name: "NepalRulesClient",
        html: renderToStaticMarkup(
          createElement(NepalRulesClient, {
            locale: "he",
            copy: trust.rules,
          }),
        ),
      },
      {
        name: "GuidesDirectorySection",
        html: renderToStaticMarkup(
          createElement(GuidesDirectorySection, {
            locale: "he",
            copy: trust.guidesDir,
            badges: trust.badges,
          }),
        ),
      },
    ];

    // Verify structured display prices, altitudes-with-units, and telemetry/video times
    // fixed in C4 remain strictly isolated inside <bdi dir="ltr"> / dir="ltr"
    const honestPricingHtml =
      components.find((c) => c.name === "HonestPricingClient")?.html ?? "";
    expect(
      extractUnisolatedRtlText(honestPricingHtml).match(
        /\$\d[\d,]*(?:\.\d+)?|\b\d{1,2},\d{3}\s*[mM]\b|\b\d{2}:\d{2}\b/g,
      ) ?? [],
    ).toEqual([]);

    const familyShareHtml =
      components.find((c) => c.name === "FamilySharePreviewClient")?.html ?? "";
    expect(
      extractUnisolatedRtlText(familyShareHtml).match(
        /\$\d[\d,]*(?:\.\d+)?|\b\d{1,2},\d{3}(?:\s*[mM])?\b|\b\d{2}:\d{2}\b/g,
      ) ?? [],
    ).toEqual([]);

    const storiesHtml =
      components.find((c) => c.name === "StoriesJournalClient")?.html ?? "";
    expect(
      extractUnisolatedRtlText(storiesHtml).match(
        /\b\d{1,2},\d{3}\s*[mM]\b|\b\d{2}:\d{2}\b/g,
      ) ?? [],
    ).toEqual([]);

    const trackerHtml =
      components.find((c) => c.name === "LiveTrackerPreviewClient")?.html ?? "";
    expect(
      extractUnisolatedRtlText(trackerHtml).match(
        /\b\d{1,2},\d{3}\s*[mM]\b|\b\d{2}:\d{2}\b/g,
      ) ?? [],
    ).toEqual([]);

    const rulesHtml =
      components.find((c) => c.name === "NepalRulesClient")?.html ?? "";
    expect(
      extractUnisolatedRtlText(rulesHtml).match(
        /\$\d[\d,]*(?:\.\d+)?|\b\d{1,2},\d{3}\s*[mM]\b|\b\d{2}:\d{2}\b/g,
      ) ?? [],
    ).toEqual([]);

    const safetyHtml =
      components.find((c) => c.name === "SafetyCenterClient")?.html ?? "";
    expect(
      extractUnisolatedRtlText(safetyHtml).match(/\$\d[\d,]*(?:\.\d+)?/g) ??
        [],
    ).toEqual([]);

    const packingHtml =
      components.find((c) => c.name === "PackingListClient")?.html ?? "";
    expect(
      extractUnisolatedRtlText(packingHtml).match(/\$\d[\d,]*(?:\.\d+)?/g) ??
        [],
    ).toEqual([]);
  });
});
