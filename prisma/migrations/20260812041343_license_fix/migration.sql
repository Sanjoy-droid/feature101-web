/*
  Warnings:

  - A unique constraint covering the columns `[userId]` on the table `license` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "license" ALTER COLUMN "email" DROP NOT NULL,
ALTER COLUMN "plan" SET DEFAULT 'PRO_LIFETIME';

-- CreateIndex
CREATE UNIQUE INDEX "license_userId_key" ON "license"("userId");
