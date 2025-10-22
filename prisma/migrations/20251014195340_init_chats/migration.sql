/*
  Warnings:

  - You are about to drop the `archivo` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `carpeta` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `carpetarelacion` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `documento` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `mensaje` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `archivo` DROP FOREIGN KEY `Archivo_chatId_fkey`;

-- DropForeignKey
ALTER TABLE `archivo` DROP FOREIGN KEY `Archivo_mensajeId_fkey`;

-- DropForeignKey
ALTER TABLE `carpetarelacion` DROP FOREIGN KEY `CarpetaRelacion_archivoId_fkey`;

-- DropForeignKey
ALTER TABLE `carpetarelacion` DROP FOREIGN KEY `CarpetaRelacion_carpetaId_fkey`;

-- DropForeignKey
ALTER TABLE `carpetarelacion` DROP FOREIGN KEY `CarpetaRelacion_chatId_fkey`;

-- DropForeignKey
ALTER TABLE `carpetarelacion` DROP FOREIGN KEY `CarpetaRelacion_mensajeId_fkey`;

-- DropForeignKey
ALTER TABLE `documento` DROP FOREIGN KEY `Documento_archivoId_fkey`;

-- DropForeignKey
ALTER TABLE `mensaje` DROP FOREIGN KEY `Mensaje_chatId_fkey`;

-- DropIndex
DROP INDEX `Chat_waId_idx` ON `chat`;

-- DropTable
DROP TABLE `archivo`;

-- DropTable
DROP TABLE `carpeta`;

-- DropTable
DROP TABLE `carpetarelacion`;

-- DropTable
DROP TABLE `documento`;

-- DropTable
DROP TABLE `mensaje`;
