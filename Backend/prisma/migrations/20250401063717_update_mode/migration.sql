/*
  Warnings:

  - Added the required column `priceAdjustment` to the `Transportation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `transportation` ADD COLUMN `priceAdjustment` DOUBLE NOT NULL;
