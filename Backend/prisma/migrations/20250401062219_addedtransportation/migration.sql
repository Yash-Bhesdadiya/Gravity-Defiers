/*
  Warnings:

  - You are about to drop the column `mode` on the `transportation` table. All the data in the column will be lost.
  - You are about to drop the column `priceAdjustment` on the `transportation` table. All the data in the column will be lost.
  - Added the required column `type` to the `Transportation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `transportation` DROP COLUMN `mode`,
    DROP COLUMN `priceAdjustment`,
    ADD COLUMN `type` VARCHAR(191) NOT NULL;
