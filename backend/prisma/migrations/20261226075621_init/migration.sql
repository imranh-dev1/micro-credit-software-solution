/*
  Warnings:

  - Added the required column `profileImage` to the `employees` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "employees" ADD COLUMN     "profileImage" TEXT NOT NULL;
