'use strict';

// ══ Configuración de la aplicación ──────────────────────

const DEFAULT_PORT = 3000;

/**
 * Lee la configuración desde las variables de entorno.
 * Si PORT no existe o no es válido, usa el puerto 3000.
 *
 * @param {NodeJS.ProcessEnv} [env=process.env]
 * @returns {Readonly<{ port: number }>}
 */
function loadConfig(env = process.env) {
  const port = Number.parseInt(env.PORT, 10);

  return Object.freeze({
    port: Number.isInteger(port) && port > 0 ? port : DEFAULT_PORT,
  });
}

module.exports = { loadConfig, DEFAULT_PORT };
