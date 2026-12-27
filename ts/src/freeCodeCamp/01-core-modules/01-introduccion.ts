// archivo: 01-introduccion.ts

// Importamos UN solo modulo core
import os from 'os';

// Usamos el módulo
console.log('Plataforma: ', os.platform());
console.log('CPU: ', os.cpus().length, 'núcleos');
console.log('Memoria Total: ', os.totalmem(), 'bytes');

export {};
