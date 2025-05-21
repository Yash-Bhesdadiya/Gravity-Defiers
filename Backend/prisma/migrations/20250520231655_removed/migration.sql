/*
  Warnings:

  - You are about to drop the `tourpickupprice` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `tourpickupprice` DROP FOREIGN KEY `TourPickupPrice_tourId_fkey`;

-- DropTable
DROP TABLE `tourpickupprice`;
