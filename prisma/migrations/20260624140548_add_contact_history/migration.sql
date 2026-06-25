-- CreateEnum
CREATE TYPE "ContactHistoryAction" AS ENUM ('UPDATED');

-- CreateTable
CREATE TABLE "ContactHistory" (
    "id" TEXT NOT NULL,
    "action" "ContactHistoryAction" NOT NULL DEFAULT 'UPDATED',
    "fieldName" TEXT NOT NULL,
    "oldValue" TEXT,
    "newValue" TEXT,
    "contactId" TEXT NOT NULL,
    "changedByUserId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ContactHistory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ContactHistory_contactId_idx" ON "ContactHistory"("contactId");

-- CreateIndex
CREATE INDEX "ContactHistory_changedByUserId_idx" ON "ContactHistory"("changedByUserId");

-- CreateIndex
CREATE INDEX "ContactHistory_createdAt_idx" ON "ContactHistory"("createdAt");

-- AddForeignKey
ALTER TABLE "ContactHistory" ADD CONSTRAINT "ContactHistory_contactId_fkey" FOREIGN KEY ("contactId") REFERENCES "Contact"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ContactHistory" ADD CONSTRAINT "ContactHistory_changedByUserId_fkey" FOREIGN KEY ("changedByUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
