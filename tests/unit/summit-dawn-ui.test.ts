import fs from "node:fs";
import path from "node:path";
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { getTrustPagesCopy } from "@/features/content/trust-pages-copy";
import { getToolsCopy, TOOLS_COPY } from "@/features/tools/tools-copy";
import { getDestinationsCopy } from "@/features/destinations/destinations-copy";
import { getGuidesContent } from "@/features/content/guides-content";
import { getHomeCopy } from "@/features/home/home-content";
import {
  CURATED_TREKS,
  SAMPLE_DEPARTURES,
} from "@/features/tools/data/curated-treks";

const mockedPathname = "/en";

vi.mock("next/navigation", () => ({
  usePathname: () => mockedPathname,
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
  }) =>
    createElement("img", {
      src,
      alt,
      width,
      height,
      className,
    }),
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

function collectLeafPaths(obj: unknown, prefix = ""): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      Object.assign(out, collectLeafPaths(item, `${prefix}[${idx}]`));
    });
    return out;
  }
  if (obj && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj)) {
      const next = prefix ? `${prefix}.${k}` : k;
      Object.assign(out, collectLeafPaths(v, next));
    }
    return out;
  }
  out[prefix] = obj;
  return out;
}

const NEW_USER_ROUTES_16 = [
  "find-my-trek",
  "readiness",
  "compare",
  "season-planner",
  "departures",
  "stories",
  "impact",
  "safety",
  "reviews",
  "honest-pricing",
  "rules",
  "packing-list",
  "tracker",
  "family-share",
  "memories",
  "guides/[slug]",
] as const;

const PUBLIC_NEW_SITEMAP_ROUTES_12 = [
  "/find-my-trek",
  "/readiness",
  "/compare",
  "/season-planner",
  "/departures",
  "/stories",
  "/impact",
  "/safety",
  "/reviews",
  "/honest-pricing",
  "/rules",
  "/packing-list",
] as const;

describe("Summit Dawn UI: 1. Bilingual EN/HE Copy Parity & Non-Empty Strings", () => {
  const dictionaries: Array<{
    name: string;
    getEn: () => unknown;
    getHe: () => unknown;
  }> = [
    {
      name: "getTrustPagesCopy",
      getEn: () => getTrustPagesCopy("en"),
      getHe: () => getTrustPagesCopy("he"),
    },
    {
      name: "getToolsCopy",
      getEn: () => getToolsCopy("en"),
      getHe: () => getToolsCopy("he"),
    },
    {
      name: "getDestinationsCopy",
      getEn: () => getDestinationsCopy("en"),
      getHe: () => getDestinationsCopy("he"),
    },
    {
      name: "getGuidesContent",
      getEn: () => getGuidesContent("en"),
      getHe: () => getGuidesContent("he"),
    },
    {
      name: "getHomeCopy",
      getEn: () => getHomeCopy("en"),
      getHe: () => getHomeCopy("he"),
    },
  ];

  it.each(dictionaries)(
    "$name preserves 100% EN/HE leaf-key parity and non-empty strings",
    ({ name, getEn, getHe }) => {
      const enLeaves = collectLeafPaths(getEn());
      const heLeaves = collectLeafPaths(getHe());

      expect(Object.keys(enLeaves).sort(), `${name} EN vs HE keys`).toEqual(
        Object.keys(heLeaves).sort(),
      );

      for (const [key, enVal] of Object.entries(enLeaves)) {
        const heVal = heLeaves[key];
        if (typeof enVal === "string") {
          expect(
            typeof heVal,
            `${name}.he.${key} should be a string`,
          ).toBe("string");
          // Intentional empty English prefix before <bdi dir="ltr">{days}</bdi>-day split
          if (name === "getTrustPagesCopy" && key === "honestPricing.daySplitBefore") {
            continue;
          }
          expect(
            enVal.trim().length,
            `${name}.en.${key} should be non-empty`,
          ).toBeGreaterThan(0);
          expect(
            typeof heVal === "string" && heVal.trim().length > 0,
            `${name}.he.${key} should be non-empty string`,
          ).toBe(true);
        }
      }
    },
  );

  it("preserves existing Guides TOC anchors and Home guide href anchors", () => {
    for (const locale of ["en", "he"] as const) {
      expect(getGuidesContent(locale).toc.map((t) => t.id)).toEqual([
        "regions",
        "permits",
        "altitude",
        "packing",
        "kosher",
        "faq",
      ]);
      expect(getHomeCopy(locale).guides.items.map((i) => i.href)).toEqual([
        "/guides#regions",
        "/guides#permits",
        "/guides#packing",
      ]);
    }
  });
});

describe("Summit Dawn UI: 2. Design & Build Guardrails", () => {
  const codeAndStyleFiles = [
    "src/app/summit-dawn.css",
    "src/app/home.css",
    "src/app/globals.css",
    "src/app/site-chrome.css",
    ...collectFiles("src/features/tools", new Set([".ts", ".tsx"])),
    ...collectFiles("src/features/content", new Set([".ts", ".tsx"])),
    ...collectFiles("src/features/destinations", new Set([".ts", ".tsx"])),
    ...collectFiles("src/features/home", new Set([".ts", ".tsx"])),
    ...collectFiles("src/features/trips", new Set([".ts", ".tsx"])),
    ...collectFiles("src/app/[locale]", new Set([".ts", ".tsx", ".css"])),
  ];

  it("contains zero banned colors across Summit Dawn CSS and TSX files", () => {
    const bannedColorPattern =
      /\b(amber|yellow|emerald|teal)-\d+|#(fbbf24|f59e0b|fcd34d|fde68a|d97706|b45309|eab308|facc15|ca8a04|b4f5e9)\b|dark:bg-slate-900/i;

    for (const file of codeAndStyleFiles) {
      const content = readProjectFile(file);
      expect(content, `${file} contains banned color token`).not.toMatch(
        bannedColorPattern,
      );
    }
  });

  it("contains zero Georgia or Avenir Next font declarations in core CSS files", () => {
    for (const cssFile of [
      "src/app/globals.css",
      "src/app/home.css",
      "src/app/site-chrome.css",
      "src/app/summit-dawn.css",
    ]) {
      const content = readProjectFile(cssFile);
      expect(content, `${cssFile} must not declare Georgia`).not.toMatch(
        /\bGeorgia\b/i,
      );
      expect(content, `${cssFile} must not declare Avenir Next`).not.toMatch(
        /Avenir\s+Next/i,
      );
    }
  });

  it("contains zero clip-path: polygon( anywhere in src/", () => {
    const srcFiles = collectFiles("src", new Set([".ts", ".tsx", ".css"]));
    for (const file of srcFiles) {
      const content = readProjectFile(file);
      expect(content, `${file} must not use clip-path: polygon(`).not.toMatch(
        /clip-path:\s*polygon\(/i,
      );
    }
  });

  it("contains zero unmapped Tailwind v4 arbitrary comma utilities or unmapped v2 class tokens in src/ TSX", () => {
    const tsxFiles = collectFiles("src", new Set([".tsx"]));
    const commaArbitraryRegex = /\b(?:[a-z-]+:)*[a-z-]+-\[[^\]]*,[^\]]*\]/;
    // Check unmapped Summit Dawn v2 Tailwind class tokens (bg-ember-*, text-ember-*, bg-rhodo-*,
    // text-rhodo-*, bg-glacier-*, bg-paper, bg-snow, text-ink-*, border-stone-*, standalone "font-display",
    // bg-[var(--grad-...), or !-prefixed Tailwind overrides (!text-..., !mb-..., !px-...))
    // without matching CSS variable names such as "--font-display-serif" or JS negations like "!isHe".
    const unmappedTokenRegex =
      /(?<![-\w])(bg-ember-\d+|text-ember-\d+|bg-rhodo-\d+|text-rhodo-\d+|bg-paper|bg-snow|text-ink-\d+|border-stone-\d+|font-display|bg-glacier-\d+|bg-\[var\(--grad-[^\]]*\])(?![-\w])|(?<=["'\s`])!(?:[a-z]+-[a-z0-9-[\]/:]*|hidden|block|flex|grid|inline|relative|absolute|fixed|sticky)\b/;

    const violations: string[] = [];

    for (const file of tsxFiles) {
      const normalized = file.replace(/\\/g, "/");
      const content = readProjectFile(file);

      // chat-widget.tsx is an untouched pre-existing local file outside Summit Dawn UI milestones
      if (normalized !== "src/features/chat/components/chat-widget.tsx") {
        const commaMatch = content.match(commaArbitraryRegex);
        if (commaMatch) {
          violations.push(`${normalized} [comma-arbitrary: ${commaMatch[0]}]`);
        }
        const unmappedMatch = content.match(unmappedTokenRegex);
        if (unmappedMatch) {
          violations.push(`${normalized} [unmapped: ${unmappedMatch[0]}]`);
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("contains zero direct Prisma imports in tools, content, or the 16 new user-facing routes", () => {
    const checkedFiles = [
      ...collectFiles("src/features/tools", new Set([".ts", ".tsx"])),
      ...collectFiles("src/features/content", new Set([".ts", ".tsx"])),
      ...NEW_USER_ROUTES_16.map((r) => `src/app/[locale]/${r}/page.tsx`),
    ];
    const directPrismaImport =
      /from\s+["'](@\/server\/db\/client|@prisma\/client)["']/;

    for (const file of checkedFiles) {
      const content = readProjectFile(file);
      expect(
        content,
        `${file} must not import Prisma directly`,
      ).not.toMatch(directPrismaImport);
    }
  });
});

describe("Summit Dawn UI: 3. Data Honesty, Indexing & R-C1 Route Rules", () => {
  it("does not create standalone /israeli-hub or /israelis routes under src/app/[locale]/", () => {
    expect(
      fs.existsSync(path.join(ROOT, "src/app/[locale]/israeli-hub")),
    ).toBe(false);
    expect(
      fs.existsSync(path.join(ROOT, "src/app/[locale]/israelis")),
    ).toBe(false);
  });

  it("sets robots: { index: false, follow: false } on /tracker, /family-share, /memories, and /guides/[slug]", async () => {
    const [trackerMod, familyMod, memoriesMod, guideProfileMod] =
      await Promise.all([
        import("@/app/[locale]/tracker/page"),
        import("@/app/[locale]/family-share/page"),
        import("@/app/[locale]/memories/page"),
        import("@/app/[locale]/guides/[slug]/page"),
      ]);

    for (const locale of ["en", "he"] as const) {
      const trackerMeta = await trackerMod.generateMetadata({
        params: Promise.resolve({ locale }),
      });
      const familyMeta = await familyMod.generateMetadata({
        params: Promise.resolve({ locale }),
      });
      const memoriesMeta = await memoriesMod.generateMetadata({
        params: Promise.resolve({ locale }),
      });
      const guideMeta = await guideProfileMod.generateMetadata({
        params: Promise.resolve({ locale, slug: "pemba-s" }),
      });

      expect(trackerMeta.robots).toEqual({ index: false, follow: false });
      expect(familyMeta.robots).toEqual({ index: false, follow: false });
      expect(memoriesMeta.robots).toEqual({ index: false, follow: false });
      expect(guideMeta.robots).toEqual({ index: false, follow: false });
    }
  });

  it("includes the 12 new public static routes in sitemap() and excludes noindex & R-C1 non-routes", async () => {
    const prevDbUrl = process.env.DATABASE_URL;
    delete process.env.DATABASE_URL;
    try {
      const { default: sitemap } = await import("@/app/sitemap");
      const entries = await sitemap();
      const urls = entries.map((e) => e.url);

      for (const route of PUBLIC_NEW_SITEMAP_ROUTES_12) {
        expect(
          urls.some((u) => u.endsWith(`/en${route}`)),
          `sitemap missing /en${route}`,
        ).toBe(true);
        expect(
          urls.some((u) => u.endsWith(`/he${route}`)),
          `sitemap missing /he${route}`,
        ).toBe(true);
      }

      for (const excluded of [
        "/tracker",
        "/family-share",
        "/memories",
        "/guides/",
        "/israeli-hub",
        "/israelis",
      ]) {
        expect(
          urls.some((u) => u.includes(excluded)),
          `sitemap must exclude ${excluded}`,
        ).toBe(false);
      }
    } finally {
      if (prevDbUrl !== undefined) {
        process.env.DATABASE_URL = prevDbUrl;
      }
    }
  });

  it("replaces legacy #7842 and +977-1-4250000 claims and renders honesty markers on trust pages", async () => {
    const quotePage = readProjectFile("src/app/[locale]/quotes/[reference]/page.tsx");
    const contactPage = readProjectFile("src/app/[locale]/contact/page.tsx");
    const trustCopy = readProjectFile("src/features/content/trust-pages-copy.ts");

    expect(quotePage).not.toContain("#7842");
    expect(contactPage).not.toContain("+977-1-4250000");
    expect(trustCopy).not.toContain("+977-1-4250000");
    expect(trustCopy).not.toContain("+977-9851000000");

    expect(trustCopy).toContain("[to supply]");
    expect(trustCopy).toContain("Proposed");
    expect(trustCopy).toContain("מוצע");

    const { default: AboutPage } = await import("@/app/[locale]/about/page");
    for (const locale of ["en", "he"] as const) {
      const html = renderToStaticMarkup(
        await AboutPage({ params: Promise.resolve({ locale }) }),
      );
      const badges = getTrustPagesCopy(locale).badges;
      expect(html).toContain(badges.proposed);
      expect(html).toContain(badges.illustrative);
    }
  });
});

describe("Summit Dawn UI: 4. EN (LTR) & HE (RTL) SSR Component Smoke Rendering", () => {
  it("renders FamilySharePreviewClient in EN (ltr) and HE (rtl) with Proposed & Sample markers and bdi isolation", async () => {
    const { FamilySharePreviewClient } = await import(
      "@/features/tools/components/family-share-preview-client"
    );

    const enHtml = renderToStaticMarkup(
      createElement(FamilySharePreviewClient, {
        initialLocale: "en",
        copyByLocale: {
          en: TOOLS_COPY.en.familyShare,
          he: TOOLS_COPY.he.familyShare,
        },
        commonByLocale: {
          en: TOOLS_COPY.en.common,
          he: TOOLS_COPY.he.common,
        },
      }),
    );
    expect(enHtml).toContain('dir="ltr"');
    expect(enHtml).toContain('lang="en"');
    expect(enHtml).toContain("Proposed");
    expect(enHtml).toContain("Sample");

    const heHtml = renderToStaticMarkup(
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
    );
    expect(heHtml).toContain('dir="rtl"');
    expect(heHtml).toContain('lang="he"');
    expect(heHtml).toContain("מוצע");
    expect(heHtml).toContain("דוגמה");
    expect(heHtml).toContain('<bdi dir="ltr">');
  });

  it("renders LiveTrackerPreviewClient and PostTripMemoriesClient in EN and HE with honesty markers & bdi", async () => {
    const [{ LiveTrackerPreviewClient }, { PostTripMemoriesClient }] =
      await Promise.all([
        import("@/features/tools/components/live-tracker-preview-client"),
        import("@/features/tools/components/post-trip-memories-client"),
      ]);

    for (const locale of ["en", "he"] as const) {
      const toolsCopy = getToolsCopy(locale);
      const trackerHtml = renderToStaticMarkup(
        createElement(LiveTrackerPreviewClient, {
          locale,
          copy: toolsCopy.tracker,
          common: toolsCopy.common,
        }),
      );
      expect(trackerHtml).toContain(toolsCopy.common.proposedFlag);
      expect(trackerHtml).toContain('<bdi dir="ltr">');

      const memoriesHtml = renderToStaticMarkup(
        createElement(PostTripMemoriesClient, {
          locale,
          copy: toolsCopy.memories,
          common: toolsCopy.common,
        }),
      );
      expect(memoriesHtml).toContain(toolsCopy.common.sampleBadge);
      expect(memoriesHtml).toContain('<bdi dir="ltr">');
    }
  });

  it("renders PackingListClient safely under SSR without reading localStorage in useState", async () => {
    const packingSource = readProjectFile(
      "src/features/tools/components/packing-list-client.tsx",
    );
    expect(packingSource).not.toMatch(/useState\([^)]*localStorage/);
    expect(packingSource).toContain("useSyncExternalStore");

    const { PackingListClient } = await import(
      "@/features/tools/components/packing-list-client"
    );
    for (const locale of ["en", "he"] as const) {
      const toolsCopy = getToolsCopy(locale);
      const html = renderToStaticMarkup(
        createElement(PackingListClient, {
          locale,
          copy: toolsCopy.packingList,
          common: toolsCopy.common,
        }),
      );
      expect(html.length).toBeGreaterThan(500);
      expect(html).toContain('<bdi dir="ltr">');
    }
  });

  it("smoke-renders remaining interactive tools and trust hub components in EN and HE", async () => {
    const [
      { TrekQuizClient, DEFAULT_QUIZ_ANSWERS },
      { ReadinessPlanClient },
      { CompareTreksClient },
      { SeasonPlannerClient },
      { GroupDeparturesClient },
      { StoriesJournalClient },
      { SafetyCenterClient },
      { HonestPricingClient },
      { ReviewsHubClient },
      { NepalRulesClient },
    ] = await Promise.all([
      import("@/features/tools/components/trek-quiz-client"),
      import("@/features/tools/components/readiness-plan-client"),
      import("@/features/tools/components/compare-treks-client"),
      import("@/features/tools/components/season-planner-client"),
      import("@/features/tools/components/group-departures-client"),
      import("@/features/tools/components/stories-journal-client"),
      import("@/features/content/components/safety-center-client"),
      import("@/features/content/components/honest-pricing-client"),
      import("@/features/content/components/reviews-hub-client"),
      import("@/features/content/components/nepal-rules-client"),
    ]);

    for (const locale of ["en", "he"] as const) {
      const tools = getToolsCopy(locale);
      const trust = getTrustPagesCopy(locale);

      const bdiRenders = [
        renderToStaticMarkup(
          createElement(TrekQuizClient, {
            locale,
            copy: tools.findMyTrek,
            common: tools.common,
            initialAnswers: DEFAULT_QUIZ_ANSWERS,
            initialShowResults: false,
          }),
        ),
        renderToStaticMarkup(
          createElement(ReadinessPlanClient, {
            locale,
            copy: tools.readiness,
            common: tools.common,
          }),
        ),
        renderToStaticMarkup(
          createElement(CompareTreksClient, {
            locale,
            copy: tools.compare,
            common: tools.common,
            treks: CURATED_TREKS,
            initialSlugs: ["everest-base-camp", "annapurna-base-camp"],
          }),
        ),
        renderToStaticMarkup(
          createElement(SeasonPlannerClient, {
            locale,
            copy: tools.seasonPlanner,
            treks: CURATED_TREKS,
          }),
        ),
        renderToStaticMarkup(
          createElement(GroupDeparturesClient, {
            locale,
            copy: tools.departures,
            common: tools.common,
            departures: SAMPLE_DEPARTURES,
            hasLiveDepartures: false,
          }),
        ),
        renderToStaticMarkup(
          createElement(StoriesJournalClient, {
            locale,
            copy: tools.stories,
            common: tools.common,
          }),
        ),
        renderToStaticMarkup(
          createElement(SafetyCenterClient, {
            locale,
            copy: trust.safety,
            badges: trust.badges,
          }),
        ),
        renderToStaticMarkup(
          createElement(HonestPricingClient, {
            locale,
            copy: trust.honestPricing,
            badges: trust.badges,
          }),
        ),
        renderToStaticMarkup(
          createElement(ReviewsHubClient, {
            locale,
            copy: trust.reviews,
            badges: trust.badges,
          }),
        ),
      ];

      for (const html of bdiRenders) {
        expect(html.length).toBeGreaterThan(500);
        expect(html).toContain('<bdi dir="ltr">');
      }

      const rulesHtml = renderToStaticMarkup(
        createElement(NepalRulesClient, {
          locale,
          copy: trust.rules,
        }),
      );
      expect(rulesHtml.length).toBeGreaterThan(500);
      expect(rulesHtml).toContain(trust.rules.mandatory.cardBadge);
      expect(rulesHtml).toContain(trust.rules.mandatory.cardPlaceholder);
    }
  });

  it("renders GuideProfilePage server route in EN and HE with Illustrative & placeholder indicators", async () => {
    const { default: GuideProfilePage } = await import(
      "@/app/[locale]/guides/[slug]/page"
    );

    for (const locale of ["en", "he"] as const) {
      const element = await GuideProfilePage({
        params: Promise.resolve({ locale, slug: "pemba-s" }),
        searchParams: Promise.resolve({}),
      });
      const html = renderToStaticMarkup(element);
      const trust = getTrustPagesCopy(locale);

      expect(html).toContain(trust.badges.illustrative);
      expect(html).toContain('<bdi dir="ltr">');
      expect(html).toContain(trust.guidesDir.profile.licencePlaceholder);
    }
  });
});
