import { z } from "zod";

export const createBookingSchema = z.object({
  quoteReference: z.string().min(1, "Quote reference is required"),
  departureDate: z.string().min(1, "Target departure date is required"),
  departureId: z.string().optional(),
  paymentOption: z
    .enum(["DEPOSIT_ONLY", "FULL_PAYMENT"])
    .default("DEPOSIT_ONLY"),
  specialRequests: z.string().max(1000).optional(),
  emergencyContactName: z.string().min(2, "Emergency contact name is required"),
  emergencyContactPhone: z
    .string()
    .min(7, "Emergency contact phone is required"),
  emergencyRelationship: z.string().optional(),
  passportNumber: z
    .string()
    .min(4, "Passport number is required for official Nepal trekking permits"),
  passportExpiry: z.string().optional(),
  passportNationality: z.string().default("Israel"),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const sandboxPaymentSchema = z.object({
  bookingReference: z.string().min(1, "Booking reference is required"),
  paymentOption: z.enum(["DEPOSIT_ONLY", "FULL_PAYMENT"]),
  simulatedCard: z.string().min(1, "Test payment method is required"),
  idempotencyKey: z.string().max(120).optional(),
});

export type SandboxPaymentInput = z.infer<typeof sandboxPaymentSchema>;

export const manualPaymentSchema = z.object({
  bookingReference: z.string().min(1, "Booking reference is required"),
  amountCents: z.coerce
    .number()
    .int()
    .positive("Payment amount must be greater than zero"),
  paymentMethod: z
    .enum(["CREDIT_CARD", "BANK_WIRE", "CASH"])
    .default("BANK_WIRE"),
  notes: z.string().optional(),
  idempotencyKey: z.string().max(120).optional(),
});

export type ManualPaymentInput = z.infer<typeof manualPaymentSchema>;

export const cancelBookingSchema = z.object({
  bookingReference: z.string().min(1),
  reason: z.string().trim().min(3, "Cancellation reason is required").max(500),
});

export const recordRefundSchema = z.object({
  bookingReference: z.string().min(1),
  amountCents: z.coerce.number().int().positive("Refund must be positive"),
  reason: z.string().trim().min(3, "Refund reason is required").max(500),
});
