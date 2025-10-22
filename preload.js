// preload.js
const { contextBridge, ipcRenderer } = require('electron');

// Exponemos un API seguro al renderer (no darle acceso directo a Node)
contextBridge.exposeInMainWorld('electronAPI', {
    // Recepción de eventos de WhatsApp
    onWhatsappQR: (cb) => ipcRenderer.on('whatsapp-qr', (e, qr) => cb(qr)),
    onWhatsappReady: (cb) => ipcRenderer.on('whatsapp-ready', () => cb()),
    onWhatsappAuthenticated: (cb) => ipcRenderer.on('whatsapp-authenticated', () => cb()),
    onWhatsappSyncProgress: (cb) => ipcRenderer.on('whatsapp-sync-progress', (e, data) => cb(data)),
    onWhatsappSyncDone: (cb) => ipcRenderer.on('whatsapp-sync-done', () => cb()),
    onWhatsappSyncError: (cb) => ipcRenderer.on('whatsapp-sync-error', (e, msg) => cb(msg)),

    // Para pedirle al main que abra la ventana principal
    sendOpenMain: () => ipcRenderer.send('open-main')
});
