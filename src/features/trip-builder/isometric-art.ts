import type { BuilderStep } from "./trip-builder-copy";

export const ISOMETRIC_BASE_PATH = "/images/isometric";

/**
 * Custom flat-vector SaaS-style isometric illustrations rendered in Shalom Treks'
 * Himalayan Navy, Mountain Blue, Glacier Cyan, Ice Blue, and Cloud White palette.
 */
export const ISOMETRIC_ART = {
  routeSelect: `${ISOMETRIC_BASE_PATH}/step-route-select.png`,
  partyDates: `${ISOMETRIC_BASE_PATH}/step-party-dates.png`,
  addonsCustomize: `${ISOMETRIC_BASE_PATH}/step-addons-customize.png`,
  reviewQuote: `${ISOMETRIC_BASE_PATH}/step-review-quote.png`,
} as const;

export const STEP_ISOMETRIC_ART: Record<BuilderStep, string> = {
  1: ISOMETRIC_ART.routeSelect,
  2: ISOMETRIC_ART.partyDates,
  3: ISOMETRIC_ART.addonsCustomize,
  4: ISOMETRIC_ART.reviewQuote,
};
