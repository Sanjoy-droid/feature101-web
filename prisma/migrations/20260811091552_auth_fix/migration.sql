/*
  Warnings:

  - You are about to drop the `licenses` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "LicensePlan" AS ENUM ('PRO_YEARLY', 'PRO_LIFETIME');

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "LicenseStatus" ADD VALUE 'EXPIRED';
ALTER TYPE "LicenseStatus" ADD VALUE 'CANCELLED';

-- DropForeignKey
ALTER TABLE "licenses" DROP CONSTRAINT "licenses_userId_fkey";

-- DropTable
DROP TABLE "licenses";

-- CreateTable
CREATE TABLE "license" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "plan" "LicensePlan" NOT NULL,
    "status" "LicenseStatus" NOT NULL DEFAULT 'ACTIVE',
    "key" TEXT NOT NULL,
    "dodoPaymentId" TEXT,
    "dodoCustomerId" TEXT,
    "expiresAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "license_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "license_key_key" ON "license"("key");

-- CreateIndex
CREATE UNIQUE INDEX "license_dodoPaymentId_key" ON "license"("dodoPaymentId");

-- CreateIndex
CREATE INDEX "license_email_idx" ON "license"("email");

-- AddForeignKey
ALTER TABLE "license" ADD CONSTRAINT "license_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
