// Automated QA audit for all 53 Shalom Treks Design System v2 ("Summit Dawn") artboards.
// Usage: node design/audit.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));

const EXPECTED = [
  // System boards (6)
  "system/S0-cover.html",
  "system/S1-color.html",
  "system/S2-typography.html",
  "system/S3-components-core.html",
  "system/S4-components-domain.html",
  "system/S5-psychology-patterns.html",
  // Discover & Decide (9)
  "pages/desktop/D1-home.html",
  "pages/desktop/D2a-quiz-question.html",
  "pages/desktop/D2b-quiz-results.html",
  "pages/desktop/D3-readiness.html",
  "pages/desktop/D4-discover-map.html",
  "pages/desktop/D5-trip-detail.html",
  "pages/desktop/D6-compare.html",
  "pages/desktop/D7-season-planner.html",
  "pages/desktop/D8-region-everest.html",
  // Trust & Safety (7)
  "pages/desktop/T1-trust-credentials.html",
  "pages/desktop/T2-safety-center.html",
  "pages/desktop/T3a-guides-directory.html",
  "pages/desktop/T3b-guide-profile.html",
  "pages/desktop/T4-reviews.html",
  "pages/desktop/T5-honest-pricing.html",
  "pages/desktop/T6-nepal-rules.html",
  // Community & Identity (4)
  "pages/rtl/R-C1-israeli-hub.html",
  "pages/desktop/C2-group-departures.html",
  "pages/desktop/C3-stories.html",
  "pages/desktop/C4-impact.html",
  // Book & Prepare (6)
  "pages/desktop/B1-checkout-travellers.html",
  "pages/desktop/B2-checkout-safety.html",
  "pages/desktop/B3-checkout-payment.html",
  "pages/desktop/B4-booking-confirmed.html",
  "pages/desktop/B5-portal-dashboard.html",
  "pages/desktop/B6-packing-list.html",
  // On-Trek & After (3)
  "pages/desktop/O1-live-tracker.html",
  "pages/desktop/O2-family-share.html",
  "pages/desktop/O3-post-trip.html",
  // Admin & Operations (6)
  "pages/desktop/A1-ops-command.html",
  "pages/desktop/A2-guides-roster.html",
  "pages/desktop/A3-reviews-moderation.html",
  "pages/desktop/A4-safety-console.html",
  "pages/desktop/A5-trust-cms.html",
  "pages/desktop/A6-seo-content.html",
  // Mobile 390 (8)
  "pages/mobile/M-D1-home.html",
  "pages/mobile/M-D2-quiz.html",
  "pages/mobile/M-D3-readiness.html",
  "pages/mobile/M-D5-trip-detail.html",
  "pages/mobile/M-B3-payment.html",
  "pages/mobile/M-B5-portal.html",
  "pages/mobile/M-O1-tracker.html",
  "pages/mobile/M-O2-family-share.html",
  // Hebrew RTL variants (4)
  "pages/rtl/R-D1-home.html",
  "pages/rtl/R-D5-trip-detail.html",
  "pages/rtl/R-B5-portal-dashboard.html",
  "pages/rtl-mobile/RM-D1-home.html",
];

const PROPOSED_REQUIRED = new Set([
  "pages/desktop/O1-live-tracker.html",
  "pages/desktop/O2-family-share.html",
  "pages/mobile/M-O1-tracker.html",
  "pages/mobile/M-O2-family-share.html",
]);

const BANNED_HEX_RE = /#(fbbf24|f59e0b|fcd34d|fde68a|d97706|b45309|eab308|facc15|ca8a04|b4f5e9|22c55e|10b981|14b8a6|059669|16a34a|0d9488|f59e0b|eab308|fde047|bef264|84cc16|4ade80|34d399|2dd4bf|0f766e|115e59|166534|15803d|ca8a04|a16207)\b/gi;
const BANNED_WORD_COLOR_RE = /(?:color|background(?:-color)?|border(?:-color)?|fill|stroke|stop-color|outline(?:-color)?)\s*[:=]\s*["']?\s*(?:yellow|amber|gold|emerald|teal|green|lime|chartreuse|olive|yellowgreen|lightgreen|darkgreen|seagreen)\b/gi;
const BANNED_TW_RE = /\b(?:bg|text|border|ring|from|to|via)-(?:amber|yellow|emerald|teal|green|lime)-\d+\b/gi;

function pngName(rel) {
  const dir = path.dirname(rel).replace(/\//g, "-");
  const base = path.basename(rel, ".html");
  return `${dir}--${base}.png`;
}

function extractColorContexts(html) {
  const parts = [];
  for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) parts.push(m[1]);
  for (const m of html.matchAll(/\bstyle\s*=\s*"([^"]*)"/gi)) parts.push(m[1]);
  for (const m of html.matchAll(/\bstyle\s*=\s*'([^']*)'/gi)) parts.push(m[1]);
  for (const m of html.matchAll(/\b(?:fill|stroke|stop-color)\s*=\s*["']([^"']+)["']/gi)) {
    parts.push(`fill:${m[1]}`);
  }
  return parts.join("\n");
}

// Check tokens.css & components.css too
const cssErrors = [];
for (const cssFile of ["tokens.css", "components.css"]) {
  const content = fs.readFileSync(path.join(ROOT, cssFile), "utf8");
  const stripped = content.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const re of [BANNED_HEX_RE, BANNED_WORD_COLOR_RE, BANNED_TW_RE]) {
    const matches = [...stripped.matchAll(re)].map((m) => m[0]);
    if (matches.length) cssErrors.push(`${cssFile}: banned color(s) ${[...new Set(matches)].join(", ")}`);
  }
}

const errors = [...cssErrors];
const missingHtml = [];
const missingPng = [];
let passed = 0;

for (const rel of EXPECTED) {
  const full = path.join(ROOT, rel);
  const png = path.join(ROOT, "exports", pngName(rel));
  if (!fs.existsSync(full)) {
    missingHtml.push(rel);
    errors.push(`${rel}: MISSING HTML`);
    continue;
  }
  const html = fs.readFileSync(full, "utf8");
  const fileIssues = [];

  if (!fs.existsSync(png)) {
    missingPng.push(pngName(rel));
    fileIssues.push(`missing PNG exports/${pngName(rel)}`);
  } else {
    const stat = fs.statSync(png);
    if (stat.size <= 10240) fileIssues.push(`PNG too small (${stat.size} bytes)`);
  }

  if (!/class="[^"]*\bsample-tag\b/.test(html)) fileIssues.push("missing .sample-tag");
  if (!/<!--\s*PSYCH:/.test(html)) fileIssues.push("missing <!-- PSYCH: ... --> comment");

  const isRtl = rel.startsWith("pages/rtl/") || rel.startsWith("pages/rtl-mobile/");
  if (isRtl) {
    if (!/<html[^>]*\blang="he"[^>]*\bdir="rtl"/i.test(html) && !/<html[^>]*\bdir="rtl"[^>]*\blang="he"/i.test(html)) {
      fileIssues.push('expected <html lang="he" dir="rtl">');
    }
  } else {
    if (!/<html[^>]*\blang="en"[^>]*\bdir="ltr"/i.test(html) && !/<html[^>]*\bdir="ltr"[^>]*\blang="en"/i.test(html)) {
      fileIssues.push('expected <html lang="en" dir="ltr">');
    }
  }

  if (PROPOSED_REQUIRED.has(rel) && !/\bproposed-flag\b/.test(html)) {
    fileIssues.push("missing .proposed-flag");
  }

  const colorText = extractColorContexts(html);
  for (const re of [BANNED_HEX_RE, BANNED_WORD_COLOR_RE, BANNED_TW_RE]) {
    const matches = [...colorText.matchAll(re)].map((m) => m[0]);
    if (matches.length) fileIssues.push(`banned color(s): ${[...new Set(matches)].join(", ")}`);
  }

  if (/lorem ipsum/i.test(html)) fileIssues.push("contains lorem ipsum");

  // Check local relative img/src paths exist
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/gi)) {
    const ref = m[1];
    if (/^(https?:|data:|#|mailto:|tel:)/.test(ref)) continue;
    const resolved = path.resolve(path.dirname(full), ref);
    if (!fs.existsSync(resolved)) {
      fileIssues.push(`broken local path: ${ref}`);
    }
  }

  if (fileIssues.length) {
    errors.push(`${rel}: ${fileIssues.join("; ")}`);
  } else {
    passed++;
  }
}

// Check render report if present
const reportPath = path.join(ROOT, "exports", "_render-report.json");
let renderIssues = 0;
if (fs.existsSync(reportPath)) {
  const rep = JSON.parse(fs.readFileSync(reportPath, "utf8"));
  for (const row of rep) {
    if (row.broken?.length || row.errors?.length) {
      renderIssues++;
      errors.push(`RENDER ${row.frame}: broken=${JSON.stringify(row.broken)} errors=${JSON.stringify(row.errors)}`);
    }
  }
  console.log(`Render report entries: ${rep.length}, issues: ${renderIssues}`);
}

console.log(`Expected: ${EXPECTED.length} | Passed static+PNG checks: ${passed} | Missing HTML: ${missingHtml.length} | Missing PNG: ${missingPng.length}`);
if (errors.length) {
  console.log("ISSUES:");
  for (const e of errors) console.log(" - " + e);
  process.exit(1);
}
console.log("AUDIT OK — all 53 artboards passed!");
