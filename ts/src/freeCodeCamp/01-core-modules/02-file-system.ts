// archivo: 02-file-system.ts

import { promises as fs } from 'fs';

async function gestionarArchivo(): Promise<void> {
    try {
        // 1.- Crear Archivo
        await fs.writeFile('notas.txt', 'Hola Node.js');
        console.log('✅ Archivo creado!!.');

        // 2.- Leer Archivo
        const contenido: string = await fs.readFile('notas.txt', 'utf-8');
        console.log('📖 Contenido: ', contenido);

        // 3.- Agregar Contenido
        await fs.appendFile('notas.txt', '\n\nLinea Agregada');
        console.log('➕ Contenido Agreado');

        // 4.- Leer de nuevo.
        const nuevoContenido: string = await fs.readFile('notas.txt', 'utf-8');
        console.log('📖 Nuevo Contenido:', nuevoContenido);

        // 5.- Eliminar el archivo.
        await fs.unlink('notas.txt');
        console.log('🗑️ Archivo eliminado!!');
    } catch (error: unknown) {
        console.error('❌ Ocurrió un error: ', error);
    }
}

gestionarArchivo();

export {};
