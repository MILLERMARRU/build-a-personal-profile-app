'use strict';

// ══ Repositorio del perfil ──────────────────────────────

/**
 * @typedef {object} ProfileRecord
 * @property {string} name
 * @property {string[]} hobbies
 * @property {string[]} skills
 * @property {{ home: string, hobbies: string, skills: string }} messages
 */

/**
 * Contrato que debe cumplir cualquier repositorio del perfil
 * (en memoria, archivo, base de datos...).
 *
 * @typedef {object} ProfileRepository
 * @property {() => ProfileRecord} findProfile
 */

/**
 * Repositorio en memoria. Devuelve una copia para que ninguna capa
 * pueda modificar los datos originales por accidente.
 *
 * @param {ProfileRecord} data
 * @returns {ProfileRepository}
 */
function createInMemoryProfileRepository(data) {
  if (!data) {
    throw new TypeError('createInMemoryProfileRepository necesita los datos del perfil');
  }

  return {
    findProfile() {
      return structuredClone(data);
    },
  };
}

module.exports = { createInMemoryProfileRepository };
