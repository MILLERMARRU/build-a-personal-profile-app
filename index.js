'use strict';

const { loadConfig } = require('./src/config');
const { buildApp } = require('./src/container');

// ══ Punto de entrada ────────────────────────────────────

const { port } = loadConfig();
const app = buildApp();

const server = app.listen(port, (error) => {
  // En Express 5 los errores al abrir el puerto llegan a este callback
  if (error) {
    throw error;
  }
  console.log(`Servidor escuchando en http://localhost:${port}`);
});

// ══ Cierre ordenado ─────────────────────────────────────
// Deja terminar las peticiones en curso antes de salir (Ctrl+C o un SIGTERM)

function shutdown(signal) {
  console.log(`\n${signal} recibido, cerrando el servidor...`);
  server.close(() => process.exit(0));
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
