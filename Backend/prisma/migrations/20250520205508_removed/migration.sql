/*
  Warnings:

  - You are about to drop the column `pickupCityId` on the `transportation` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `transportation` DROP FOREIGN KEY `Transportation_pickupCityId_fkey`;

-- DropIndex
DROP INDEX `Transportation_pickupCityId_fkey` ON `transportation`;

-- AlterTable
ALTER TABLE `transportation` DROP COLUMN `pickupCityId`;
