// whatsapp/client.js
import { Client, LocalAuth } from "whatsapp-web.js";
import qrcode from "qrcode-terminal";
import { syncChats } from "./syncChats.js";

export function iniciarWhatsApp() {
    const client = new Client({
        authStrategy: new LocalAuth({
            dataPath: "./.wweb_auth"
        }),
        puppeteer: {
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        }
    });

    // Evento: QR
    client.on("qr", qr => {
        console.log(" Escanea el QR para vincular tu cuenta:");
        qrcode.generate(qr, { small: true });
    });

    // Evento: Sesión lista
    client.on("ready", async () => {
        console.log("✅ WhatsApp conectado correctamente.");
        await syncChats(client); // descarga automática de los chats
    });

    // Eventos de error o desconexión
    client.on("auth_failure", msg => console.error("❌ Error de autenticación:", msg));
    client.on("disconnected", reason => console.log("⚠️ Desconectado:", reason));

    client.initialize();

    return client;
}
