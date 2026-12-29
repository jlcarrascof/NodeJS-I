// archivo: 01-introduccion.js

// Importamos UN solo modulo core
const os = require('os');

// Usamos el módulo
console.log('Plataforma: ', os.platform());
console.log('CPU: ', os.cpus().length, 'núcleos');
console.log('Memoria Total: ', os.totalmem(), 'bytes');
