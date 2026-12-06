'use strict';

const express = require('express');
const { notFoundHandler } = require('./middlewares/not-found.middleware');
const { errorHandler } = require('./middlewares/error-handler.middleware');

// ══ Aplicación Express ──────────────────────────────────
// Recibe los routers ya construidos. Para agregar una sección nueva
// basta con pasar otro router: este archivo no necesita cambiar.

/**
 * @param {{ routers?: import('express').Router[] }} [options]
 * @returns {import('express').Express}
 */
function createApp({ routers = [] } = {}) {
  const app = express();

  // No revela qué framework usa el servidor
  app.disable('x-powered-by');

  for (const router of routers) {
    app.use(router);
  }

  // Siempre al final: primero lo que no coincidió con ninguna ruta, luego los errores
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
