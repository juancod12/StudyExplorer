// index.js (main)
import { createRequire } from "module";
import { fileURLToPath } from "url";
import path, { dirname, join } from "path";

const require = createRequire(import.meta.url);
const { app, BrowserWindow, ipcMain } = require("electron");
const { initWhatsapp } = require("./api/whatsapp.js");

// 🔹 Reconstruir __dirname y __filename (porque en módulos ES no existen)
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let splash;
let mainWindow;

function createSplash() {
    splash = new BrowserWindow({
        width: 600,
        height: 350,
        frame: false,
        transparent: true,
        alwaysOnTop: true,
        webPreferences: {
            preload: join(__dirname, "preload.js"),
            nodeIntegration: true,
            contextIsolation: false,
        },
    });

    splash.loadFile(join(__dirname, "splash.html"));
    return splash;
}

function createMainWindow() {
    mainWindow = new BrowserWindow({
        width: 1000,
        height: 700,
        webPreferences: {
            preload: join(__dirname, "preload.js"),
        },
    });

    mainWindow.loadFile(join(__dirname, "index.html"));
}

ipcMain.on("open-main", () => {
    if (splash) splash.close();
    createMainWindow();
});

app.whenReady().then(async () => {
    splash = createSplash();

    try {
        console.log("Inicializando cliente de WhatsApp...");
        await initWhatsapp();
        console.log("✅ WhatsApp sincronizado correctamente.");
    } catch (err) {
        console.error("❌ Error iniciando WhatsApp:", err);
    }

    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            splash = createSplash();
        }
    });
});

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
});

ipcMain.on("abrir-ventana-config", (event) => {
    const ventanaConfig = new BrowserWindow({
        width: 400,
        height: 300,
        resizable: false,
        modal: true,
        parent: BrowserWindow.getFocusedWindow(),
        title: "Nueva Carpeta",
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
        },
    });

    ventanaConfig.loadFile(join(__dirname, "config.html"));
});
