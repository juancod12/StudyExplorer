/*
  Warnings:

  - The primary key for the `chat` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `nombre` on the `chat` table. All the data in the column will be lost.
  - You are about to drop the column `waId` on the `chat` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX `Chat_waId_key` ON `chat`;

-- AlterTable
ALTER TABLE `chat` DROP PRIMARY KEY,
    DROP COLUMN `nombre`,
    DROP COLUMN `waId`,
    ADD COLUMN `name` VARCHAR(191) NULL,
    MODIFY `id` VARCHAR(191) NOT NULL,
    ALTER COLUMN `isGroup` DROP DEFAULT,
    ADD PRIMARY KEY (`id`);
