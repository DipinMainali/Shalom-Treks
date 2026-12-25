"use server";

import { revalidatePath } from "next/cache";
import {
  createBookingSchema,
  CreateBookingInput,
  sandboxPaymentSchema,
  SandboxPaymentInput,
  manualPaymentSchema,
  ManualPaymentInput,
  cancelBookingSchema,
  recordRefundSchema,
} from "./schemas/booking.schema";
import {
  createBookingFromQuote,
  getBookingByReference,
  recordPayment,
  cancelBooking,
  recordRefund,
} from "@/server/db/repositories/booking-repository";
import { recordAnalyticsEvent } from "@/server/db/repositories/analytics-repository";
import { recordAdminAudit } from "@/server/db/repositories/audit-repository";
import { notificationService } from "@/server/integrations/notifications/notification-service";
import { whatsappService } from "@/server/integrations/whatsapp/whatsapp-service";
import { requireAdminRole } from "@/server/auth/admin-session";
import { z } from "zod";

export type ActionResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

export async function createBookingAction(
  rawInput: CreateBookingInput,
  locale: "en" | "he" = "en",
): Promise<
  ActionResponse<{
    bookingReference: string;
    status: string;
    totalAmountCents: number;
    depositAmountCents: number;
    currency: string;
  }>
> {
  try {
    const validated = createBookingSchema.parse(rawInput);
    const departureDate = new Date(validated.departureDate);
    if (Number.isNaN(departureDate.getTime())) {
      return { success: false, error: "Invalid departure date" };
    }

    const booking = await createBookingFromQuote({
      quoteReference: validated.quoteReference,
      departureDate,
      departureId: validated.departureId,
      paymentOption: validated.paymentOption,
      specialRequests: validated.specialRequests,
      emergencyContact: {
        name: validated.emergencyContactName,
        phone: validated.emergencyContactPhone,
        relationship: validated.emergencyRelationship,
      },
      passportDetails: {
        passportNumber: validated.passportNumber,
        expiryDate: validated.passportExpiry,
        nationality: validated.passportNationality,
      },
    });

    await notificationService.sendEmail({
      to: booking.customer.email,
      subject: `Shalom Treks Booking Received: ${booking.reference} (${booking.tripTitle})`,
      text: `Shalom ${booking.customer.name}, your booking request ${booking.reference} has been recorded. Deposit required: ${booking.depositAmountCents / 100} ${booking.currency}.`,
      metadata: { bookingReference: booking.reference },
    });

    revalidatePath(`/${locale}/quotes/${validated.quoteReference}`);
    revalidatePath(`/${locale}/admin/bookings`);

    return {
      success: true,
      data: {
        bookingReference: booking.reference,
        status: booking.status,
        totalAmountCents: booking.totalAmountCents,
        depositAmountCents: booking.depositAmountCents,
        currency: booking.currency,
      },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to create booking",
    };
  }
}

export async function processSandboxPaymentAction(
  rawInput: SandboxPaymentInput,
  locale: "en" | "he" = "en",
): Promise<
  ActionResponse<{
    bookingReference: string;
    status: string;
    paidAmountCents: number;
    balanceDueCents: number;
    paymentReference: string;
  }>
> {
  if (
    process.env.NODE_ENV === "production" &&
    process.env.ALLOW_SANDBOX_PAYMENTS !== "true"
  ) {
    return {
      success: false,
      error:
        "Sandbox payments are disabled in production until a live payment gateway is connected.",
    };
  }

  try {
    const validated = sandboxPaymentSchema.parse(rawInput);
    const booking = await getBookingByReference(validated.bookingReference);

    if (!booking) {
      return { success: false, error: "Booking record not found" };
    }

    if (booking.status === "CANCELLED") {
      return {
        success: false,
        error: "Cancelled bookings cannot accept payments.",
      };
    }

    if (booking.status === "CONFIRMED" && booking.balanceDueCents <= 0) {
      return {
        success: false,
        error: "This booking is already fully paid and confirmed.",
      };
    }

    let chargeAmountCents = booking.depositAmountCents;
    if (validated.paymentOption === "FULL_PAYMENT") {
      chargeAmountCents = booking.balanceDueCents;
    } else {
      chargeAmountCents =
        booking.paidAmountCents === 0
          ? booking.depositAmountCents
          : booking.balanceDueCents;
    }

    // Deterministic idempotency key prevents duplicate charges on double-submit
    const idempotencyKey =
      validated.idempotencyKey ||
      `idem_sbx_${booking.reference}_${validated.paymentOption}_${booking.paidAmountCents}`;

    const { booking: updatedBooking, payment } = await recordPayment({
      bookingId: booking.id,
      amountCents: chargeAmountCents,
      currency: booking.currency,
      provider: "SANDBOX",
      providerTransactionId: `txn_sbx_${idempotencyKey}`,
      idempotencyKey,
      paymentMethod: "CREDIT_CARD",
      notes: `Sandbox test payment (${validated.simulatedCard}). Deposit / permit allocation verified.`,
    });

    await Promise.allSettled([
      notificationService.sendEmail({
        to: updatedBooking.customer.email,
        subject: `Shalom Treks Payment Confirmed: ${payment.reference}`,
        text: `Shalom ${updatedBooking.customer.name}, payment of ${chargeAmountCents / 100} ${booking.currency} for booking ${updatedBooking.reference} was processed in sandbox mode. Booking Status: ${updatedBooking.status}.`,
        metadata: {
          bookingReference: updatedBooking.reference,
          paymentReference: payment.reference,
        },
      }),
      ...(updatedBooking.status === "CONFIRMED"
        ? [
            whatsappService.sendTemplateNotification({
              to: updatedBooking.customer.phone,
              trigger: "BOOKING_DEPOSIT_CONFIRMED",
              recipientName: updatedBooking.customer.name,
              templateName: "booking_confirmed_v1",
              parameters: {
                bookingRef: updatedBooking.reference,
                tripTitle: updatedBooking.tripTitle,
              },
              idempotencyKey: `wa_bk_${updatedBooking.reference}`,
            }),
            recordAnalyticsEvent({
              eventName: "BOOKING_CONFIRMED",
              tripSlug: updatedBooking.trip?.slug,
              locale,
              currency: updatedBooking.currency,
              valueCents: chargeAmountCents,
              sessionId: `booking-${updatedBooking.reference}`,
            }),
          ]
        : []),
    ]);

    revalidatePath(`/${locale}/booking/${updatedBooking.reference}`);
    revalidatePath(`/${locale}/admin/bookings`);
    revalidatePath(`/${locale}/admin/messages`);
    revalidatePath(`/${locale}/admin/reports`);

    return {
      success: true,
      data: {
        bookingReference: updatedBooking.reference,
        status: updatedBooking.status,
        paidAmountCents: updatedBooking.paidAmountCents,
        balanceDueCents: updatedBooking.balanceDueCents,
        paymentReference: payment.reference,
      },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Payment processing failed",
    };
  }
}

export async function staffRecordManualPaymentAction(
  rawInput: ManualPaymentInput,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ bookingReference: string; status: string }>> {
  const parsedLocale = z.enum(["en", "he"]).safeParse(locale);
  if (!parsedLocale.success) {
    return { success: false, error: "Invalid locale" };
  }

  const admin = await requireAdminRole(
    parsedLocale.data,
    `/${parsedLocale.data}/admin/bookings`,
    "payments:write",
  );

  try {
    const validated = manualPaymentSchema.parse(rawInput);
    const booking = await getBookingByReference(validated.bookingReference);

    if (!booking) {
      return { success: false, error: "Booking record not found" };
    }

    const idempotencyKey =
      validated.idempotencyKey ||
      `idem_staff_${booking.reference}_${validated.amountCents}_${booking.paidAmountCents}`;

    const { booking: updatedBooking, payment } = await recordPayment({
      bookingId: booking.id,
      amountCents: validated.amountCents,
      currency: booking.currency,
      provider: "CASH_OFFICE",
      providerTransactionId: `manual_staff_${paymentKeyTimestamp()}`,
      idempotencyKey,
      paymentMethod: validated.paymentMethod,
      notes:
        validated.notes || "Recorded manually by Kathmandu operations desk",
    });

    await Promise.allSettled([
      recordAdminAudit({
        actorUserId: admin.id,
        actorEmail: admin.email,
        actorRole: admin.role,
        action: "MANUAL_PAYMENT_RECORDED",
        entityType: "Booking",
        entityId: updatedBooking.reference,
        metadata: {
          paymentReference: payment.reference,
          amountCents: validated.amountCents,
          method: validated.paymentMethod,
        },
      }),
      ...(updatedBooking.status === "CONFIRMED"
        ? [
            whatsappService.sendTemplateNotification({
              to: updatedBooking.customer.phone,
              trigger: "BOOKING_DEPOSIT_CONFIRMED",
              recipientName: updatedBooking.customer.name,
              templateName: "booking_confirmed_v1",
              parameters: {
                bookingRef: updatedBooking.reference,
                tripTitle: updatedBooking.tripTitle,
              },
              idempotencyKey: `wa_bk_${updatedBooking.reference}`,
            }),
            recordAnalyticsEvent({
              eventName: "BOOKING_CONFIRMED",
              tripSlug: updatedBooking.trip?.slug,
              locale: parsedLocale.data,
              currency: updatedBooking.currency,
              valueCents: validated.amountCents,
              sessionId: `booking-${updatedBooking.reference}`,
            }),
          ]
        : []),
    ]);

    revalidatePath(`/${parsedLocale.data}/booking/${updatedBooking.reference}`);
    revalidatePath(`/${parsedLocale.data}/admin/bookings`);
    revalidatePath(`/${parsedLocale.data}/admin/reports`);

    return {
      success: true,
      data: {
        bookingReference: updatedBooking.reference,
        status: updatedBooking.status,
      },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to record manual payment",
    };
  }
}

export async function staffCancelBookingAction(
  rawInput: z.infer<typeof cancelBookingSchema>,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ bookingReference: string; status: string }>> {
  const parsedLocale = z.enum(["en", "he"]).safeParse(locale);
  if (!parsedLocale.success) {
    return { success: false, error: "Invalid locale" };
  }

  const admin = await requireAdminRole(
    parsedLocale.data,
    `/${parsedLocale.data}/admin/bookings`,
    "bookings:write",
  );

  try {
    const validated = cancelBookingSchema.parse(rawInput);
    const updated = await cancelBooking(
      validated.bookingReference,
      validated.reason,
    );

    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "BOOKING_CANCELLED",
      entityType: "Booking",
      entityId: updated.reference,
      metadata: { reason: validated.reason },
    });

    revalidatePath(`/${parsedLocale.data}/booking/${updated.reference}`);
    revalidatePath(`/${parsedLocale.data}/admin/bookings`);
    revalidatePath(`/${parsedLocale.data}/admin/reports`);

    return {
      success: true,
      data: { bookingReference: updated.reference, status: updated.status },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to cancel booking",
    };
  }
}

export async function staffRecordRefundAction(
  rawInput: z.infer<typeof recordRefundSchema>,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ refundReference: string; refundedTotalCents: number }>> {
  const parsedLocale = z.enum(["en", "he"]).safeParse(locale);
  if (!parsedLocale.success) {
    return { success: false, error: "Invalid locale" };
  }

  const admin = await requireAdminRole(
    parsedLocale.data,
    `/${parsedLocale.data}/admin/bookings`,
    "refunds:write",
  );

  try {
    const validated = recordRefundSchema.parse(rawInput);
    const { booking, refund } = await recordRefund({
      bookingReference: validated.bookingReference,
      amountCents: validated.amountCents,
      reason: validated.reason,
      processedByEmail: admin.email,
    });

    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "REFUND_RECORDED",
      entityType: "Booking",
      entityId: booking.reference,
      metadata: {
        refundReference: refund.reference,
        amountCents: refund.amountCents,
        reason: refund.reason,
      },
    });

    revalidatePath(`/${parsedLocale.data}/booking/${booking.reference}`);
    revalidatePath(`/${parsedLocale.data}/admin/bookings`);
    revalidatePath(`/${parsedLocale.data}/admin/reports`);

    return {
      success: true,
      data: {
        refundReference: refund.reference,
        refundedTotalCents: booking.refundedAmountCents,
      },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to record refund",
    };
  }
}

function paymentKeyTimestamp(): string {
  return Date.now().toString(36);
}
