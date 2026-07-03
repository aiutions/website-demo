-- CreateTable
CREATE TABLE "Door" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "tier" TEXT NOT NULL,
    "account" TEXT NOT NULL,
    "area" TEXT NOT NULL,
    "rep" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'Not Pitched',
    "datePitched" DATETIME,
    "dateDelivered" DATETIME,
    "bundleValueAED" REAL NOT NULL,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "SellThroughEntry" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "doorId" INTEGER NOT NULL,
    "weekNumber" INTEGER NOT NULL,
    "cumulativePercent" REAL NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "SellThroughEntry_doorId_fkey" FOREIGN KEY ("doorId") REFERENCES "Door" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Outcome" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "doorId" INTEGER NOT NULL,
    "returnsAED" REAL NOT NULL DEFAULT 0,
    "specClaims" TEXT,
    "converted" TEXT,
    "standingOrderAEDPerWeek" REAL,
    "dateConverted" DATETIME,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Outcome_doorId_fkey" FOREIGN KEY ("doorId") REFERENCES "Door" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Activity" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "doorId" INTEGER,
    "account" TEXT,
    "action" TEXT NOT NULL,
    "detail" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "SellThroughEntry_doorId_weekNumber_key" ON "SellThroughEntry"("doorId", "weekNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Outcome_doorId_key" ON "Outcome"("doorId");
