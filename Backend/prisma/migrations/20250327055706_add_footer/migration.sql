-- CreateTable
CREATE TABLE `Footer` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tagline` TEXT NOT NULL,
    `companyEmail` TEXT NOT NULL,
    `facebook` VARCHAR(1000) NOT NULL,
    `instagram` VARCHAR(1000) NOT NULL,
    `x` VARCHAR(1000) NOT NULL,
    `youtube` VARCHAR(1000) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
