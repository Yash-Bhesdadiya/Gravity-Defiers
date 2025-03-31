/*
  Warnings:

  - You are about to drop the column `contactNo` on the `headoffice` table. All the data in the column will be lost.
  - Added the required column `headOfficeContactNo` to the `HeadOffice` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `headoffice` DROP COLUMN `contactNo`,
    ADD COLUMN `headOfficeContactNo` VARCHAR(191) NOT NULL;
