/*
  Warnings:

  - You are about to drop the column `dateTime` on the `FoodServingUnit` table. All the data in the column will be lost.
  - Added the required column `dateTime` to the `Meal` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "FoodServingUnit" DROP COLUMN "dateTime";

-- AlterTable
ALTER TABLE "Meal" ADD COLUMN     "dateTime" TIMESTAMP(3) NOT NULL;
