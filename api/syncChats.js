// api/syncChats.js
import { PrismaClient } from "../generated/prisma/index.js";

const prisma = new PrismaClient();

export async function syncChats(client) {
    try {
        const chats = await client.getChats();

        for (const chat of chats) {
            await prisma.chat.upsert({
                where: { id: chat.id._serialized },
                update: {
                    name: chat.name || chat.formattedTitle || "Desconocido",
                    isGroup: chat.isGroup,
                },
                create: {
                    id: chat.id._serialized,
                    name: chat.name || chat.formattedTitle || "Desconocido",
                    isGroup: chat.isGroup,
                },
            });
        }

        console.log("✅ Chats sincronizados correctamente con la base de datos.");
    } catch (err) {
        console.error("❌ Error al sincronizar chats:", err);
    } finally {
        await prisma.$disconnect();
    }
}
