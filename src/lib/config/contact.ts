export const CONTACT_CONFIG = {
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "9779851000000",
  supportEmail:
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "info@shalomtreks.com",
  bookingsEmail:
    process.env.NEXT_PUBLIC_BOOKINGS_EMAIL || "bookings@shalomtreks.com",
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const digits = CONTACT_CONFIG.whatsappNumber.replace(/[^0-9]/g, "");
  if (!message) {
    return `https://wa.me/${digits}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
