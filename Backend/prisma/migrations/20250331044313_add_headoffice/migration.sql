/*
  Warnings:

  - You are about to drop the column `HeadOfficeAddress` on the `headoffice` table. All the data in the column will be lost.
  - You are about to drop the column `HeadOfficeLocation` on the `headoffice` table. All the data in the column will be lost.
  - You are about to drop the column `HeadOfficeName` on the `headoffice` table. All the data in the column will be lost.
  - Added the required column `headOfficeAddress` to the `HeadOffice` table without a default value. This is not possible if the table is not empty.
  - Added the required column `headOfficeLocation` to the `HeadOffice` table without a default value. This is not possible if the table is not empty.
  - Added the required column `headOfficeName` to the `HeadOffice` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `headoffice` DROP COLUMN `HeadOfficeAddress`,
    DROP COLUMN `HeadOfficeLocation`,
    DROP COLUMN `HeadOfficeName`,
    ADD COLUMN `headOfficeAddress` VARCHAR(191) NOT NULL,
    ADD COLUMN `headOfficeLocation` VARCHAR(1000) NOT NULL,
    ADD COLUMN `headOfficeName` VARCHAR(191) NOT NULL;
