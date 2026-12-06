'use strict';

const { Router } = require('express');

// ══ Rutas del perfil ────────────────────────────────────

/**
 * @param {{ profileController: ReturnType<typeof import('../controllers/profile.controller').createProfileController> }} deps
 * @returns {import('express').Router}
 */
function createProfileRouter({ profileController }) {
  const router = Router();

  router.get('/', profileController.showHome);
  router.get('/hobbies', profileController.showHobbies);
  router.get('/skills', profileController.showSkills);
  router.get('/api/profile', profileController.getProfile);

  return router;
}

module.exports = { createProfileRouter };
