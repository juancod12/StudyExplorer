/*
  Warnings:

  - You are about to alter the column `tipo` on the `archivo` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(1))`.
  - A unique constraint covering the columns `[filehash]` on the table `Archivo` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[archivoId]` on the table `CarpetaRelacion` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[waId]` on the table `Chat` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[archivoId]` on the table `Documento` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[waId]` on the table `Mensaje` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[filehash]` on the table `Mensaje` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updatedAt` to the `Archivo` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Carpeta` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Chat` table without a default value. This is not possible if the table is not empty.
  - Added the required column `waId` to the `Chat` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Documento` table without a default value. This is not possible if the table is not empty.
  - Added the required column `timestamp` to the `Mensaje` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipo` to the `Mensaje` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Mensaje` table without a default value. This is not possible if the table is not empty.
  - Added the required column `waId` to the `Mensaje` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `archivo` ADD COLUMN `filehash` VARCHAR(191) NULL,
    ADD COLUMN `mimetype` VARCHAR(191) NULL,
    ADD COLUMN `size` INTEGER NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL,
    MODIFY `tipo` ENUM('IMAGEN', 'PDF', 'DOCX', 'VIDEO', 'AUDIO', 'OTRO') NOT NULL;

-- AlterTable
ALTER TABLE `carpeta` ADD COLUMN `updatedAt` DATETIME(3) NOT NULL;

-- AlterTable
ALTER TABLE `chat` ADD COLUMN `isGroup` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL,
    ADD COLUMN `waId` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `documento` ADD COLUMN `archivoId` INTEGER NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL;

-- AlterTable
ALTER TABLE `mensaje` ADD COLUMN `body` VARCHAR(191) NULL,
    ADD COLUMN `filehash` VARCHAR(191) NULL,
    ADD COLUMN `fromUser` VARCHAR(191) NULL,
    ADD COLUMN `hasMedia` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `mimetype` VARCHAR(191) NULL,
    ADD COLUMN `size` INTEGER NULL,
    ADD COLUMN `timestamp` BIGINT NOT NULL,
    ADD COLUMN `tipo` ENUM('CHAT', 'IMAGEN', 'VIDEO', 'DOCUMENTO', 'AUDIO', 'OTRO') NOT NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL,
    ADD COLUMN `waId` VARCHAR(191) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Archivo_filehash_key` ON `Archivo`(`filehash`);

-- CreateIndex
CREATE INDEX `Archivo_ruta_idx` ON `Archivo`(`ruta`);

-- CreateIndex
CREATE INDEX `Carpeta_nombre_idx` ON `Carpeta`(`nombre`);

-- CreateIndex
CREATE UNIQUE INDEX `CarpetaRelacion_archivoId_key` ON `CarpetaRelacion`(`archivoId`);

-- CreateIndex
CREATE UNIQUE INDEX `Chat_waId_key` ON `Chat`(`waId`);

-- CreateIndex
CREATE INDEX `Chat_waId_idx` ON `Chat`(`waId`);

-- CreateIndex
CREATE UNIQUE INDEX `Documento_archivoId_key` ON `Documento`(`archivoId`);

-- CreateIndex
CREATE INDEX `Documento_estado_idx` ON `Documento`(`estado`);

-- CreateIndex
CREATE UNIQUE INDEX `Mensaje_waId_key` ON `Mensaje`(`waId`);

-- CreateIndex
CREATE UNIQUE INDEX `Mensaje_filehash_key` ON `Mensaje`(`filehash`);

-- CreateIndex
CREATE INDEX `Mensaje_timestamp_idx` ON `Mensaje`(`timestamp`);

-- AddForeignKey
ALTER TABLE `Documento` ADD CONSTRAINT `Documento_archivoId_fkey` FOREIGN KEY (`archivoId`) REFERENCES `Archivo`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
