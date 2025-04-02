/*
  Warnings:

  - You are about to drop the `_difficultytotour` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `_difficultytotour` DROP FOREIGN KEY `_DifficultyToTour_A_fkey`;

-- DropForeignKey
ALTER TABLE `_difficultytotour` DROP FOREIGN KEY `_DifficultyToTour_B_fkey`;

-- DropTable
DROP TABLE `_difficultytotour`;

-- AddForeignKey
ALTER TABLE `Tour` ADD CONSTRAINT `Tour_difficultyId_fkey` FOREIGN KEY (`difficultyId`) REFERENCES `Difficulty`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
