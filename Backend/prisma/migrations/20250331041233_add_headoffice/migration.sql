-- CreateTable
CREATE TABLE `HeadOffice` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `HeadOfficeName` VARCHAR(191) NOT NULL,
    `HeadOfficeAddress` VARCHAR(191) NOT NULL,
    `contactNo` VARCHAR(191) NOT NULL,
    `HeadOfficeLocation` VARCHAR(1000) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
