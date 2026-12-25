import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import {
  ADMIN_ACCESS_COOKIE,
  ADMIN_REFRESH_COOKIE,
} from "@/server/auth/admin-tokens";
import {
  ADMIN_SESSION_HINT_COOKIE,
  clearAdminAuthCookies,
  setAdminAuthCookies,
} from "@/server/auth/admin-cookies";
import {
  getAllAddons,
  getAllTrips,
  getTripBySlug,
  getTripSearchOptions,
} from "@/server/db/repositories/trip-repository";
import {
  getAllDestinations,
  getDestinationBySlug,
} from "@/server/db/repositories/destination-repository";
import { getActivePricingRules } from "@/server/db/repositories/pricing-rule-repository";
import { getOperationalFinancialSummary } from "@/server/db/repositories/analytics-repository";
import { getAllCustomersWithStats } from "@/server/db/repositories/customer-repository";

let mockedPathname = "/en/missing-route";

vi.mock("next/navigation", () => ({
  usePathname: () => mockedPathname,
}));

const ROOT = process.cwd();

function readProjectFile(relPath: string) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

describe("Milestone 1: Design System Tokens & CSS Split", () => {
  it("contains zero amber, yellow, or emerald utility tokens in M1 UI and CSS files", () => {
    const m1Files = [
      "src/components/ui/badge.tsx",
      "src/features/chat/components/chat-widget.tsx",
      "src/app/[locale]/error.tsx",
      "src/app/[locale]/not-found.tsx",
      "scripts/build-css.js",
      "src/app/globals.css",
      "src/app/site-chrome.css",
      "src/app/home.css",
    ];

    for (const file of m1Files) {
      const content = readProjectFile(file);
      expect(content, `${file} should not contain amber/yellow/emerald`).not.toMatch(
        /\b(amber|yellow|emerald)-\d+/i,
      );
      expect(content, `${file} should not contain legacy mint #b4f5e9`).not.toContain(
        "#b4f5e9",
      );
      expect(content, `${file} should not contain legacy forest shadow`).not.toContain(
        "rgb(24 53 45 / 4%)",
      );
    }
  });

  it("defines semantic status CSS tokens in globals.css and scopes home.css to the home route", () => {
    const globalsCss = readProjectFile("src/app/globals.css");
    const siteChromeCss = readProjectFile("src/app/site-chrome.css");
    const homePage = readProjectFile("src/app/[locale]/page.tsx");

    expect(globalsCss).not.toContain('@import "./home.css"');
    expect(globalsCss).toContain("--status-confirmed-bg:");
    expect(globalsCss).toContain("--status-pending-bg:");
    expect(globalsCss).toContain("--status-warning-bg:");
    expect(siteChromeCss).toContain(".sf__grid");
    expect(siteChromeCss).toContain(".tc__media");
    expect(siteChromeCss).toContain(".sec--dark");
    expect(homePage).toContain('import "../home.css"');
  });
});

describe("Milestone 1: Localized not-found.tsx Rendering", () => {
  it("renders English copy and links to /en for English paths", async () => {
    mockedPathname = "/en/does-not-exist";
    const { default: NotFound } = await import("@/app/[locale]/not-found");
    const html = renderToStaticMarkup(createElement(NotFound));

    expect(html).toContain('dir="ltr"');
    expect(html).toContain("Trail Not Found");
    expect(html).toContain('href="/en"');
  });

  it("renders Hebrew RTL copy and links to /he for Hebrew paths", async () => {
    mockedPathname = "/he/does-not-exist";
    const { default: NotFound } = await import("@/app/[locale]/not-found");
    const html = renderToStaticMarkup(createElement(NotFound));

    expect(html).toContain('dir="rtl"');
    expect(html).toContain("המסלול לא נמצא");
    expect(html).toContain('href="/he"');
  });
});

describe("Milestone 1: Repository Separation & Newsletter", () => {
  it("keeps Prisma out of src/features/home/actions.ts via newsletter-repository", () => {
    const actionsSource = readProjectFile("src/features/home/actions.ts");
    const repoSource = readProjectFile(
      "src/server/db/repositories/newsletter-repository.ts",
    );

    expect(actionsSource).not.toContain("@/server/db/client");
    expect(actionsSource).toContain("newsletter-repository");
    expect(repoSource).toContain('import "server-only"');
    expect(repoSource).toContain("newsletterSubscription.upsert");
  });
});

describe("Milestone 1: Admin Session Hint Cookie & 401 Cleanup", () => {
  it("sets and clears st_admin_session_hint alongside HttpOnly admin tokens", () => {
    const writes: Array<{
      name: string;
      value: string;
      options: Record<string, unknown>;
    }> = [];
    const writer = {
      set(
        name: string,
        value: string,
        options: {
          httpOnly: boolean;
          maxAge: number;
          path: string;
          sameSite: "lax";
          secure: boolean;
        },
      ) {
        writes.push({ name, value, options });
      },
    };

    setAdminAuthCookies(writer, "access-token", "refresh-token");

    const accessWrite = writes.find((w) => w.name === ADMIN_ACCESS_COOKIE);
    const refreshWrite = writes.find((w) => w.name === ADMIN_REFRESH_COOKIE);
    const hintWrite = writes.find((w) => w.name === ADMIN_SESSION_HINT_COOKIE);

    expect(accessWrite?.options.httpOnly).toBe(true);
    expect(refreshWrite?.options.httpOnly).toBe(true);
    expect(hintWrite?.value).toBe("1");
    expect(hintWrite?.options.httpOnly).toBe(false);
    expect(hintWrite?.options.path).toBe("/");

    writes.length = 0;
    clearAdminAuthCookies(writer);
    const clearedHint = writes.find((w) => w.name === ADMIN_SESSION_HINT_COOKIE);
    expect(clearedHint?.value).toBe("");
    expect(clearedHint?.options.maxAge).toBe(0);
    expect(clearedHint?.options.httpOnly).toBe(false);
  });

  it("gates client refresh on st_admin_session_hint=1 and clears cookies on 401", () => {
    const loginForm = readProjectFile(
      "src/features/admin-auth/components/admin-login-form.tsx",
    );
    const refreshRoute = readProjectFile(
      "src/app/api/admin/auth/refresh/route.ts",
    );

    expect(loginForm).toContain("st_admin_session_hint=1");
    expect(refreshRoute).toContain("clearAdminAuthCookies");
  });
});

describe("Milestone 1: Catalog Caching, Date Rehydration & Uncached Departures", () => {
  it("returns Date instances from cached catalog and pricing rule reads while keeping departures uncached", async () => {
    const [trips, searchOptions, addons, destinations, annapurnaDest, rules, tripDetail] =
      await Promise.all([
        getAllTrips(),
        getTripSearchOptions(),
        getAllAddons(),
        getAllDestinations(),
        getDestinationBySlug("annapurna"),
        getActivePricingRules(),
        getTripBySlug("annapurna-circuit"),
      ]);

    expect(trips.length).toBeGreaterThan(0);
    expect(trips[0].createdAt).toBeInstanceOf(Date);
    expect(trips[0].destination.createdAt).toBeInstanceOf(Date);
    expect(searchOptions.durations.length).toBeGreaterThan(0);
    expect(addons.length).toBeGreaterThan(0);
    expect(addons[0].createdAt).toBeInstanceOf(Date);
    expect(destinations.length).toBeGreaterThan(0);
    expect(destinations[0].createdAt).toBeInstanceOf(Date);
    if (annapurnaDest) {
      expect(annapurnaDest.createdAt).toBeInstanceOf(Date);
    }

    for (const rule of rules) {
      if (rule.startDate !== null && rule.startDate !== undefined) {
        expect(rule.startDate).toBeInstanceOf(Date);
      }
      if (rule.endDate !== null && rule.endDate !== undefined) {
        expect(rule.endDate).toBeInstanceOf(Date);
      }
    }

    expect(tripDetail).not.toBeNull();
    for (const dep of tripDetail?.departures ?? []) {
      expect(dep.startDate).toBeInstanceOf(Date);
      expect(dep.endDate).toBeInstanceOf(Date);
    }

    const departureRepoSource = readProjectFile(
      "src/server/db/repositories/departure-repository.ts",
    );
    expect(departureRepoSource).not.toContain("unstable_cache");
  });

  it("computes operational financial summary via aggregates and bounds customer listing", async () => {
    const [summary, boundedCustomers] = await Promise.all([
      getOperationalFinancialSummary(),
      getAllCustomersWithStats(undefined, 2),
    ]);

    expect(typeof summary.totalQuotesIssued).toBe("number");
    expect(typeof summary.totalQuotedCents).toBe("number");
    expect(typeof summary.totalBookingsCount).toBe("number");
    expect(typeof summary.totalBookedCents).toBe("number");
    expect(typeof summary.totalRevenuePaidCents).toBe("number");
    expect(typeof summary.totalOutstandingBalanceCents).toBe("number");
    expect(boundedCustomers.length).toBeLessThanOrEqual(2);
  });
});
