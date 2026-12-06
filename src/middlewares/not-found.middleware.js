'use strict';

// ══ Ruta inexistente (404) ──────────────────────────────

/** @type {import('express').RequestHandler} */
function notFoundHandler(req, res) {
  res.status(404).json({
    error: 'Not Found',
    message: `No existe la ruta ${req.method} ${req.originalUrl}`,
  });
}

module.exports = { notFoundHandler };
