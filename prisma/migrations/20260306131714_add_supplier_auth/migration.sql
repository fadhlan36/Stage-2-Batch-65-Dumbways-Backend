/*
  Warnings:

  - Added the required column `password` to the `Supplier` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Role" AS ENUM ('SUPPLIER', 'ADMIN');

-- AlterTable
ALTER TABLE "Supplier" ADD COLUMN     "password" TEXT NOT NULL,
ADD COLUMN     "resetToken" TEXT,
ADD COLUMN     "role" "Role" NOT NULL DEFAULT 'SUPPLIER';
