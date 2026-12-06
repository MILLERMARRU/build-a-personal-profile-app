'use strict';

// ══ Servicio del perfil ─────────────────────────────────
// Decide qué datos y mensajes se exponen. No sabe nada de HTTP
// ni de dónde vienen los datos: depende solo del contrato del repositorio.

/**
 * @typedef {object} PublicProfile
 * @property {string} name
 * @property {string[]} hobbies
 * @property {string[]} skills
 */

/**
 * @typedef {object} ProfileService
 * @property {() => PublicProfile} getPublicProfile
 * @property {() => string} getHomeMessage
 * @property {() => string} getHobbiesMessage
 * @property {() => string} getSkillsMessage
 */

/**
 * @param {{ profileRepository: import('../repositories/profile.repository').ProfileRepository }} deps
 * @returns {ProfileService}
 */
function createProfileService({ profileRepository } = {}) {
  if (!profileRepository || typeof profileRepository.findProfile !== 'function') {
    throw new TypeError('createProfileService necesita un profileRepository con findProfile()');
  }

  const getMessages = () => profileRepository.findProfile().messages;

  return {
    // Solo los campos públicos: los mensajes internos no salen en la API
    getPublicProfile() {
      const { name, hobbies, skills } = profileRepository.findProfile();
      return { name, hobbies, skills };
    },
    getHomeMessage: () => getMessages().home,
    getHobbiesMessage: () => getMessages().hobbies,
    getSkillsMessage: () => getMessages().skills,
  };
}

module.exports = { createProfileService };
