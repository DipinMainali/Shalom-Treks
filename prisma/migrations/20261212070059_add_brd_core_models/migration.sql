-- CreateTable
CREATE TABLE "Departure" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "tripId" TEXT NOT NULL,
    "startDate" DATETIME NOT NULL,
    "endDate" DATETIME NOT NULL,
    "maxCapacity" INTEGER NOT NULL DEFAULT 12,
    "bookedSeats" INTEGER NOT NULL DEFAULT 0,
    "priceOverrideCents" INTEGER,
    "status" TEXT NOT NULL DEFAULT 'OPEN',
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Departure_tripId_fkey" FOREIGN KEY ("tripId") REFERENCES "Trip" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "PricingRule" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "ruleType" TEXT NOT NULL,
    "calcMethod" TEXT NOT NULL,
    "value" INTEGER NOT NULL,
    "tripId" TEXT,
    "code" TEXT,
    "minTravelers" INTEGER,
    "maxTravelers" INTEGER,
    "startDate" DATETIME,
    "endDate" DATETIME,
    "priority" INTEGER NOT NULL DEFAULT 100,
    "stackable" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "version" INTEGER NOT NULL DEFAULT 1,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "PricingRule_tripId_fkey" FOREIGN KEY ("tripId") REFERENCES "Trip" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Refund" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reference" TEXT NOT NULL,
    "bookingId" TEXT NOT NULL,
    "paymentRecordId" TEXT,
    "amountCents" INTEGER NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'USD',
    "reason" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'RECORDED',
    "processedByEmail" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Refund_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "Booking" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "WhatsAppMessageLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "messageId" TEXT NOT NULL,
    "idempotencyKey" TEXT,
    "to" TEXT NOT NULL,
    "recipientName" TEXT NOT NULL,
    "trigger" TEXT NOT NULL,
    "templateName" TEXT NOT NULL,
    "bodyPreview" TEXT NOT NULL,
    "provider" TEXT NOT NULL DEFAULT 'AUDIT_MODE',
    "status" TEXT NOT NULL DEFAULT 'SENT_MOCK',
    "errorMessage" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "AdminAuditLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "actorUserId" TEXT,
    "actorEmail" TEXT NOT NULL,
    "actorRole" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "entityType" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "metadataJson" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "NewsletterSubscription" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "locale" TEXT NOT NULL DEFAULT 'en',
    "status" TEXT NOT NULL DEFAULT 'SUBSCRIBED',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Booking" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reference" TEXT NOT NULL,
    "customerId" TEXT NOT NULL,
    "quoteId" TEXT,
    "tripId" TEXT,
    "departureId" TEXT,
    "tripTitle" TEXT NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'USD',
    "travelersCount" INTEGER NOT NULL,
    "departureDate" DATETIME NOT NULL,
    "totalAmountCents" INTEGER NOT NULL,
    "depositAmountCents" INTEGER NOT NULL,
    "paidAmountCents" INTEGER NOT NULL DEFAULT 0,
    "balanceDueCents" INTEGER NOT NULL,
    "refundedAmountCents" INTEGER NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'PENDING_PAYMENT',
    "paymentOption" TEXT NOT NULL DEFAULT 'DEPOSIT_ONLY',
    "specialRequests" TEXT,
    "cancellationReason" TEXT,
    "emergencyContact" TEXT,
    "passportDetails" TEXT,
    "confirmedAt" DATETIME,
    "cancelledAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Booking_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Booking_quoteId_fkey" FOREIGN KEY ("quoteId") REFERENCES "Quote" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Booking_tripId_fkey" FOREIGN KEY ("tripId") REFERENCES "Trip" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Booking_departureId_fkey" FOREIGN KEY ("departureId") REFERENCES "Departure" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Booking" ("balanceDueCents", "cancelledAt", "confirmedAt", "createdAt", "currency", "customerId", "departureDate", "depositAmountCents", "emergencyContact", "id", "paidAmountCents", "passportDetails", "paymentOption", "quoteId", "reference", "specialRequests", "status", "totalAmountCents", "travelersCount", "tripId", "tripTitle", "updatedAt") SELECT "balanceDueCents", "cancelledAt", "confirmedAt", "createdAt", "currency", "customerId", "departureDate", "depositAmountCents", "emergencyContact", "id", "paidAmountCents", "passportDetails", "paymentOption", "quoteId", "reference", "specialRequests", "status", "totalAmountCents", "travelersCount", "tripId", "tripTitle", "updatedAt" FROM "Booking";
DROP TABLE "Booking";
ALTER TABLE "new_Booking" RENAME TO "Booking";
CREATE UNIQUE INDEX "Booking_reference_key" ON "Booking"("reference");
CREATE UNIQUE INDEX "Booking_quoteId_key" ON "Booking"("quoteId");
CREATE INDEX "Booking_status_idx" ON "Booking"("status");
CREATE INDEX "Booking_reference_idx" ON "Booking"("reference");
CREATE INDEX "Booking_departureId_idx" ON "Booking"("departureId");
CREATE TABLE "new_Quote" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reference" TEXT NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,
    "parentQuoteId" TEXT,
    "customerId" TEXT NOT NULL,
    "enquiryId" TEXT,
    "tripId" TEXT,
    "departureId" TEXT,
    "tripTitle" TEXT NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'USD',
    "travelersCount" INTEGER NOT NULL,
    "durationDays" INTEGER NOT NULL,
    "baseSubtotalCents" INTEGER NOT NULL,
    "addonsSubtotalCents" INTEGER NOT NULL,
    "grossSubtotalCents" INTEGER NOT NULL,
    "discountPercent" INTEGER NOT NULL DEFAULT 0,
    "discountAmountCents" INTEGER NOT NULL DEFAULT 0,
    "customAdjustmentCents" INTEGER NOT NULL DEFAULT 0,
    "netTotalCents" INTEGER NOT NULL,
    "perPersonCents" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ISSUED',
    "terms" TEXT,
    "notes" TEXT,
    "pricingSnapshotJson" TEXT,
    "rejectionReason" TEXT,
    "changeRequestNote" TEXT,
    "validUntil" DATETIME NOT NULL,
    "acceptedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Quote_parentQuoteId_fkey" FOREIGN KEY ("parentQuoteId") REFERENCES "Quote" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Quote_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Quote_enquiryId_fkey" FOREIGN KEY ("enquiryId") REFERENCES "Enquiry" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Quote_tripId_fkey" FOREIGN KEY ("tripId") REFERENCES "Trip" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Quote" ("acceptedAt", "addonsSubtotalCents", "baseSubtotalCents", "createdAt", "currency", "customAdjustmentCents", "customerId", "discountAmountCents", "discountPercent", "durationDays", "enquiryId", "grossSubtotalCents", "id", "netTotalCents", "notes", "perPersonCents", "reference", "status", "terms", "travelersCount", "tripId", "tripTitle", "updatedAt", "validUntil", "version") SELECT "acceptedAt", "addonsSubtotalCents", "baseSubtotalCents", "createdAt", "currency", "customAdjustmentCents", "customerId", "discountAmountCents", "discountPercent", "durationDays", "enquiryId", "grossSubtotalCents", "id", "netTotalCents", "notes", "perPersonCents", "reference", "status", "terms", "travelersCount", "tripId", "tripTitle", "updatedAt", "validUntil", "version" FROM "Quote";
DROP TABLE "Quote";
ALTER TABLE "new_Quote" RENAME TO "Quote";
CREATE UNIQUE INDEX "Quote_reference_key" ON "Quote"("reference");
CREATE INDEX "Quote_status_idx" ON "Quote"("status");
CREATE INDEX "Quote_reference_idx" ON "Quote"("reference");
CREATE INDEX "Quote_parentQuoteId_idx" ON "Quote"("parentQuoteId");
CREATE TABLE "new_Trip" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "titleEn" TEXT NOT NULL,
    "titleHe" TEXT NOT NULL,
    "summaryEn" TEXT NOT NULL,
    "summaryHe" TEXT NOT NULL,
    "descriptionEn" TEXT NOT NULL,
    "descriptionHe" TEXT NOT NULL,
    "featuredImage" TEXT,
    "durationDays" INTEGER NOT NULL,
    "difficulty" TEXT NOT NULL,
    "maxAltitudeMeters" INTEGER,
    "bestSeasons" TEXT NOT NULL,
    "startingPoint" TEXT,
    "endingPoint" TEXT,
    "basePriceCents" INTEGER NOT NULL,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "bookingMode" TEXT NOT NULL DEFAULT 'HYBRID',
    "depositPercent" INTEGER NOT NULL DEFAULT 20,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "destinationId" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,
    "inclusionsEn" TEXT,
    "inclusionsHe" TEXT,
    "exclusionsEn" TEXT,
    "exclusionsHe" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Trip_destinationId_fkey" FOREIGN KEY ("destinationId") REFERENCES "Destination" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Trip_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "TripCategory" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Trip" ("basePriceCents", "bestSeasons", "categoryId", "createdAt", "descriptionEn", "descriptionHe", "destinationId", "difficulty", "durationDays", "endingPoint", "exclusionsEn", "exclusionsHe", "featured", "featuredImage", "id", "inclusionsEn", "inclusionsHe", "maxAltitudeMeters", "slug", "startingPoint", "summaryEn", "summaryHe", "titleEn", "titleHe", "updatedAt") SELECT "basePriceCents", "bestSeasons", "categoryId", "createdAt", "descriptionEn", "descriptionHe", "destinationId", "difficulty", "durationDays", "endingPoint", "exclusionsEn", "exclusionsHe", "featured", "featuredImage", "id", "inclusionsEn", "inclusionsHe", "maxAltitudeMeters", "slug", "startingPoint", "summaryEn", "summaryHe", "titleEn", "titleHe", "updatedAt" FROM "Trip";
DROP TABLE "Trip";
ALTER TABLE "new_Trip" RENAME TO "Trip";
CREATE UNIQUE INDEX "Trip_slug_key" ON "Trip"("slug");
CREATE INDEX "Trip_isPublished_featured_idx" ON "Trip"("isPublished", "featured");
CREATE TABLE "new_TripAddon" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "tripId" TEXT,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameHe" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionHe" TEXT,
    "priceCents" INTEGER NOT NULL,
    "pricingType" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "incompatibleWithSlug" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "TripAddon_tripId_fkey" FOREIGN KEY ("tripId") REFERENCES "Trip" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_TripAddon" ("category", "createdAt", "descriptionEn", "descriptionHe", "id", "nameEn", "nameHe", "priceCents", "pricingType", "slug", "tripId", "updatedAt") SELECT "category", "createdAt", "descriptionEn", "descriptionHe", "id", "nameEn", "nameHe", "priceCents", "pricingType", "slug", "tripId", "updatedAt" FROM "TripAddon";
DROP TABLE "TripAddon";
ALTER TABLE "new_TripAddon" RENAME TO "TripAddon";
CREATE UNIQUE INDEX "TripAddon_slug_key" ON "TripAddon"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "Departure_tripId_startDate_idx" ON "Departure"("tripId", "startDate");

-- CreateIndex
CREATE INDEX "Departure_status_idx" ON "Departure"("status");

-- CreateIndex
CREATE UNIQUE INDEX "PricingRule_code_key" ON "PricingRule"("code");

-- CreateIndex
CREATE INDEX "PricingRule_ruleType_isActive_idx" ON "PricingRule"("ruleType", "isActive");

-- CreateIndex
CREATE INDEX "PricingRule_tripId_idx" ON "PricingRule"("tripId");

-- CreateIndex
CREATE UNIQUE INDEX "Refund_reference_key" ON "Refund"("reference");

-- CreateIndex
CREATE INDEX "Refund_bookingId_idx" ON "Refund"("bookingId");

-- CreateIndex
CREATE UNIQUE INDEX "WhatsAppMessageLog_messageId_key" ON "WhatsAppMessageLog"("messageId");

-- CreateIndex
CREATE UNIQUE INDEX "WhatsAppMessageLog_idempotencyKey_key" ON "WhatsAppMessageLog"("idempotencyKey");

-- CreateIndex
CREATE INDEX "WhatsAppMessageLog_trigger_idx" ON "WhatsAppMessageLog"("trigger");

-- CreateIndex
CREATE INDEX "WhatsAppMessageLog_status_idx" ON "WhatsAppMessageLog"("status");

-- CreateIndex
CREATE INDEX "WhatsAppMessageLog_createdAt_idx" ON "WhatsAppMessageLog"("createdAt");

-- CreateIndex
CREATE INDEX "AdminAuditLog_entityType_entityId_idx" ON "AdminAuditLog"("entityType", "entityId");

-- CreateIndex
CREATE INDEX "AdminAuditLog_createdAt_idx" ON "AdminAuditLog"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "NewsletterSubscription_email_key" ON "NewsletterSubscription"("email");
