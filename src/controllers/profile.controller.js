'use strict';

// ══ Controlador HTTP del perfil ─────────────────────────
// Traduce cada petición HTTP en una llamada al servicio y da formato
// a la respuesta. No contiene lógica de negocio.

/**
 * @param {{ profileService: import('../services/profile.service').ProfileService }} deps
 */
function createProfileController({ profileService } = {}) {
  if (!profileService) {
    throw new TypeError('createProfileController necesita un profileService');
  }

  // Los textos se envían como texto plano, no como HTML
  const sendText = (res, text) => res.type('text').send(text);

  return {
    showHome(req, res) {
      sendText(res, profileService.getHomeMessage());
    },
    showHobbies(req, res) {
      sendText(res, profileService.getHobbiesMessage());
    },
    showSkills(req, res) {
      sendText(res, profileService.getSkillsMessage());
    },
    // res.json agrega el encabezado Content-Type: application/json
    getProfile(req, res) {
      res.json(profileService.getPublicProfile());
    },
  };
}

module.exports = { createProfileController };
