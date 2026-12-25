import { NextRequest, NextResponse } from "next/server";
import { paymentGateway } from "@/server/integrations/payments/payment-gateway";
import {
  getBookingByReference,
  recordPayment,
} from "@/server/db/repositories/booking-repository";
import { recordAnalyticsEvent } from "@/server/db/repositories/analytics-repository";
import { notificationService } from "@/server/integrations/notifications/notification-service";
import { whatsappService } from "@/server/integrations/whatsapp/whatsapp-service";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature =
      req.headers.get("x-shalom-signature") ||
      req.headers.get("stripe-signature") ||
      "";

    const verifiedEvent = await paymentGateway.verifyWebhook(
      rawBody,
      signature,
    );
    if (!verifiedEvent || !verifiedEvent.signatureVerified) {
      return NextResponse.json(
        { error: "Invalid webhook signature" },
        { status: 401 },
      );
    }

    const booking = await getBookingByReference(verifiedEvent.bookingReference);
    if (!booking) {
      return NextResponse.json(
        { error: "Booking reference not found" },
        { status: 404 },
      );
    }

    if (booking.status === "CANCELLED") {
      return NextResponse.json(
        { received: true, ignored: "booking_cancelled" },
        { status: 200 },
      );
    }

    const { booking: updatedBooking, payment } = await recordPayment({
      bookingId: booking.id,
      amountCents: verifiedEvent.amountCents,
      currency: verifiedEvent.currency,
      status: verifiedEvent.status,
      provider: verifiedEvent.provider,
      providerTransactionId: verifiedEvent.transactionId,
      idempotencyKey: verifiedEvent.idempotencyKey,
      paymentMethod: "CREDIT_CARD",
      notes: `Webhook ${verifiedEvent.eventId} (${verifiedEvent.status})`,
    });

    if (verifiedEvent.status === "COMPLETED") {
      await Promise.allSettled([
        notificationService.sendEmail({
          to: updatedBooking.customer.email,
          subject: `Shalom Treks Payment Confirmed: ${payment.reference}`,
          text: `Shalom ${updatedBooking.customer.name}, your payment of ${verifiedEvent.amountCents / 100} ${verifiedEvent.currency} for ${updatedBooking.reference} has been confirmed.`,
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
                locale: "en",
                currency: updatedBooking.currency,
                valueCents: verifiedEvent.amountCents,
                sessionId: `webhook-${verifiedEvent.eventId}`,
              }),
            ]
          : []),
      ]);
    }

    return NextResponse.json({
      received: true,
      bookingReference: updatedBooking.reference,
      bookingStatus: updatedBooking.status,
      paymentReference: payment.reference,
      paymentStatus: payment.status,
    });
  } catch (error) {
    console.error("[PaymentWebhook:Error]", error);
    return NextResponse.json(
      { error: "Failed to process payment webhook" },
      { status: 400 },
    );
  }
}
