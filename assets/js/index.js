const container = document.getElementById("container");
const btnNuevaCarpeta = document.getElementById("btn-nueva-carpeta");

let mainWindow;

// función para crear un bloque
function crearBloque(nombre = "Carpeta nueva") {
    const div = document.createElement("div");
    div.className = "priority-box d-flex justify-content-between align-items-center";
    div.innerHTML = `
        <h5 class="m-0">${nombre}</h5>
    `;
    return div;
}

function abrirVentanaConfiguracion() {
    const ventanaConfig = new BrowserWindow({
        width: 400,
        height: 300,
        resizable: false,
        modal: true,
        parent: mainWindow,
        title: "Configuración de Carpeta",
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
        },
    });

    // HTML incrustado directamente (sin archivo externo)
    const htmlContenido = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <title>Nueva Carpeta</title>
        <style>
            body {
                font-family: sans-serif;
                padding: 20px;
                background-color: #f9f9f9;
            }
            h3 { margin-bottom: 10px; }
            label {
                display: block;
                margin-top: 10px;
                font-weight: bold;
            }
            input, select {
                width: 100%;
                padding: 6px;
                margin-top: 5px;
                border: 1px solid #ccc;
                border-radius: 4px;
            }
            .botones {
                display: flex;
                justify-content: flex-end;
                gap: 10px;
                margin-top: 20px;
            }
            button {
                border: none;
                border-radius: 6px;
                padding: 6px 12px;
                cursor: pointer;
                font-weight: bold;
            }
            #agregar { background: #4CAF50; color: white; }
            #cancelar { background: #ccc; }
        </style>
    </head>
    <body>
        <h3>Configuración de Carpeta</h3>
        <label for="nombre">Nombre de la carpeta:</label>
        <input type="text" id="nombre">

        <label for="chats">Chats o grupos a vincular:</label>
        <select id="chats">
            <option value="">Selecciona una opción</option>
            <option value="grupo1">Grupo 1</option>
            <option value="grupo2">Grupo 2</option>
            <option value="grupo3">Grupo 3</option>
        </select>

        <div class="botones">
            <button id="cancelar">Cancelar</button>
            <button id="agregar">Agregar</button>
        </div>

        <script>
            const { ipcRenderer } = require("electron");

            document.getElementById("cancelar").addEventListener("click", () => {
                window.close();
            });

            document.getElementById("agregar").addEventListener("click", () => {
                const data = {
                    nombre: document.getElementById("nombre").value,
                    chat: document.getElementById("chats").value
                };
                ipcRenderer.send("config-carpeta-datos", data);
                window.close();
            });
        </script>
    </body>
    </html>`;

    // carga el HTML directamente desde memoria
    ventanaConfig.loadURL("data:text/html;charset=UTF-8," + encodeURIComponent(htmlContenido));

    // opcional: centrado
    ventanaConfig.center();
}




// acción del botón "Nueva Carpeta"
btnNuevaCarpeta.addEventListener("click", () => {
    abrirVentanaConfiguracion();
    container.appendChild(crearBloque());
});
