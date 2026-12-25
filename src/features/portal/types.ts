/**
 * PROPOSED (BRD §3.3, §4; docs/backend /v1/portal/*):
 * Sanitized traveler portal summary DTO.
 * Explicitly omits passportDetails, emergencyContact, rejectionReason,
 * specialRequests, and internal staff notes.
 */
export interface PortalLookupSummary {
  kind: "QUOTE" | "BOOKING";
  reference: string;
  status: string;
  tripTitleEn: string;
  tripTitleHe: string;
  travelersCount: number;
  durationDays: number | null;
  departureDate: string | null;
  currency: string;
  totalAmountCents: number;
  depositAmountCents: number | null;
  paidAmountCents: number | null;
  balanceDueCents: number | null;
  validUntil: string | null;
  targetPath: string;
}
