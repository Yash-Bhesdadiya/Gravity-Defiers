/*
  Warnings:

  - You are about to drop the column `pickupCityId` on the `tourpickupprice` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `tourpickupprice` DROP FOREIGN KEY `TourPickupPrice_pickupCityId_fkey`;

-- DropIndex
DROP INDEX `TourPickupPrice_pickupCityId_fkey` ON `tourpickupprice`;

-- AlterTable
ALTER TABLE `tourpickupprice` DROP COLUMN `pickupCityId`;
