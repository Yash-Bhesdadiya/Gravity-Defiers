/*
  Warnings:

  - Added the required column `officeLocation` to the `Contact` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `contact` ADD COLUMN `officeLocation` VARCHAR(1000) NOT NULL;
