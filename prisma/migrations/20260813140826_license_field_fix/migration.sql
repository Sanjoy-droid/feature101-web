/*
  Warnings:

  - You are about to drop the column `dodoPaymentId` on the `license` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[dodoExternalId]` on the table `license` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "license_dodoPaymentId_key";

-- AlterTable
ALTER TABLE "license" DROP COLUMN "dodoPaymentId",
ADD COLUMN     "dodoExternalId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "license_dodoExternalId_key" ON "license"("dodoExternalId");
