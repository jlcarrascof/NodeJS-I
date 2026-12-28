// archivo: 02-file-system.js

const fs = require('fs').promises;

async function gestionarArchivo() {
    try {
        // 1.- Crear Archivo
        await fs.writeFile('notas.txt', 'Hola Node.js');
        console.log('✅ Archivo creado!!.');

        // 2.- Leer Archivo
        const contenido = await fs.readFile('notas.txt', 'utf-8');
        console.log('📖 Contenido: ', contenido);

        // 3.- Agregar Contenido
        await fs.appendFile('notas.txt', '\n\nLinea Agregada');
        console.log('➕ Contenido Agreado');

        // 4.- Leer de nuevo.
        const nuevoContenido = await fs.readFile('notas.txt', 'utf-8');
        console.log('📖 Nuevo Contenido:', nuevoContenido);

        // 5.- Eliminar el archivo.
        await fs.unlink('notas.txt');
        console.log('🗑️ Archivo eliminado!!');

    } catch (error) {
        console.error('❌ Ocurrió un error: ', error);
    }
}

gestionarArchivo();