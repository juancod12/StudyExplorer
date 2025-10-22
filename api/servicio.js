import pkg from "whatsapp-web.js";
const { Client, LocalAuth } = pkg;

import prisma from "../until/prismaClient.js";

const prisma = new PrismaClient();

const client = new Client({
  authStrategy: new LocalAuth({
    clientId: "default", // usa tu carpeta .wweb_auth
  }),
  puppeteer: {
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
});

client.on("ready", async () => {
  console.log("✅ Cliente conectado. Obteniendo chats...");

  const chats = await client.getChats();

  for (const chat of chats) {
    const waId = chat.id._serialized;
    const nombre = chat.name || chat.formattedTitle || "Sin nombre";
    const isGroup = chat.isGroup;

    // upsert = crea si no existe, actualiza si ya está
    await prisma.chat.upsert({
      where: { waId },
      update: { nombre, isGroup },
      create: { waId, nombre, isGroup },
    });

    console.log(`💾 Guardado: ${nombre} (${waId})`);
  }

  console.log("🎉 Todos los chats han sido guardados en la base de datos.");
  await prisma.$disconnect();
  process.exit(0);
});

client.initialize();
