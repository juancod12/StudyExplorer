// api/whatsapp.js
import pkg from "whatsapp-web.js";
import qrcode from "qrcode-terminal";
import { syncChats } from "./syncChats.js";

const { Client, LocalAuth } = pkg;

export async function initWhatsapp() {
    try {
        const client = new Client({
            authStrategy: new LocalAuth({
                dataPath: "./session", // ruta donde guardará la sesión
            }),
            puppeteer: {
                headless: true,
                args: ["--no-sandbox", "--disable-setuid-sandbox"],
            },
        });

        client.on("qr", (qr) => {
            console.log("📱 Escanea este código QR para iniciar sesión:");
            qrcode.generate(qr, { small: true });
        });

        client.on("ready", async () => {
            console.log("✅ Cliente de WhatsApp listo.");
            await syncChats(client);
        });

        client.on("message", async (message) => {
            console.log(`📩 Mensaje de ${message.from}: ${message.body}`);
        });

        await client.initialize();
    } catch (err) {
        console.error("❌ Error en initWhatsapp:", err);
        throw err;
    }
}
