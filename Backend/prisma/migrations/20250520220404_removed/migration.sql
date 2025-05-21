/*
  Warnings:

  - You are about to drop the column `transportationId` on the `tourpickupprice` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `tourpickupprice` DROP FOREIGN KEY `TourPickupPrice_transportationId_fkey`;

-- DropIndex
DROP INDEX `TourPickupPrice_transportationId_fkey` ON `tourpickupprice`;

-- AlterTable
ALTER TABLE `tourpickupprice` DROP COLUMN `transportationId`;
