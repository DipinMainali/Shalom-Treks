-- CreateTable
CREATE TABLE "Destination" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameHe" TEXT NOT NULL,
    "descriptionEn" TEXT NOT NULL,
    "descriptionHe" TEXT NOT NULL,
    "heroImage" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "TripCategory" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameHe" TEXT NOT NULL,
    "descriptionEn" TEXT,
    "descriptionHe" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Trip" (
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

-- CreateTable
CREATE TABLE "ItineraryDay" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "tripId" TEXT NOT NULL,
    "dayNumber" INTEGER NOT NULL,
    "titleEn" TEXT NOT NULL,
    "titleHe" TEXT NOT NULL,
    "descriptionEn" TEXT NOT NULL,
    "descriptionHe" TEXT NOT NULL,
    "accommodation" TEXT,
    "meals" TEXT,
    "altitudeMeters" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "ItineraryDay_tripId_fkey" FOREIGN KEY ("tripId") REFERENCES "Trip" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "TripAddon" (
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
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "TripAddon_tripId_fkey" FOREIGN KEY ("tripId") REFERENCES "Trip" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Destination_slug_key" ON "Destination"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "TripCategory_slug_key" ON "TripCategory"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Trip_slug_key" ON "Trip"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "ItineraryDay_tripId_dayNumber_key" ON "ItineraryDay"("tripId", "dayNumber");

-- CreateIndex
CREATE UNIQUE INDEX "TripAddon_slug_key" ON "TripAddon"("slug");
