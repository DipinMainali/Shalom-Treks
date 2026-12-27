-- CreateTable
CREATE TABLE "SeoMetadata" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "routeKey" TEXT NOT NULL,
    "entityType" TEXT NOT NULL DEFAULT 'STATIC_PAGE',
    "entitySlug" TEXT,
    "metaTitleEn" TEXT NOT NULL,
    "metaTitleHe" TEXT NOT NULL,
    "metaDescriptionEn" TEXT NOT NULL,
    "metaDescriptionHe" TEXT NOT NULL,
    "ogTitleEn" TEXT,
    "ogTitleHe" TEXT,
    "ogDescriptionEn" TEXT,
    "ogDescriptionHe" TEXT,
    "ogImageUrl" TEXT,
    "canonicalUrl" TEXT,
    "keywords" TEXT,
    "robotsIndex" BOOLEAN NOT NULL DEFAULT true,
    "robotsFollow" BOOLEAN NOT NULL DEFAULT true,
    "structuredDataJson" TEXT,
    "updatedById" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "SeoMetadata_routeKey_key" ON "SeoMetadata"("routeKey");

-- CreateIndex
CREATE INDEX "SeoMetadata_entityType_entitySlug_idx" ON "SeoMetadata"("entityType", "entitySlug");
