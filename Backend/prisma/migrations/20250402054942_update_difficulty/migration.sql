-- DropForeignKey
ALTER TABLE `tour` DROP FOREIGN KEY `Tour_difficultyId_fkey`;

-- DropIndex
DROP INDEX `Tour_difficultyId_fkey` ON `tour`;

-- CreateTable
CREATE TABLE `_DifficultyToTour` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_DifficultyToTour_AB_unique`(`A`, `B`),
    INDEX `_DifficultyToTour_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `_DifficultyToTour` ADD CONSTRAINT `_DifficultyToTour_A_fkey` FOREIGN KEY (`A`) REFERENCES `Difficulty`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_DifficultyToTour` ADD CONSTRAINT `_DifficultyToTour_B_fkey` FOREIGN KEY (`B`) REFERENCES `Tour`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
