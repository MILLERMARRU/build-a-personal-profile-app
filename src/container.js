'use strict';

const { createApp } = require('./app');
const { profileData } = require('./data/profile.data');
const { createInMemoryProfileRepository } = require('./repositories/profile.repository');
const { createProfileService } = require('./services/profile.service');
const { createProfileController } = require('./controllers/profile.controller');
const { createProfileRouter } = require('./routes/profile.routes');

// ══ Contenedor de dependencias ──────────────────────────
// Único lugar donde se conectan las piezas. Cada capa recibe lo que
// necesita en lugar de crearlo, así se puede reemplazar cualquier
// dependencia (por ejemplo, el repositorio en las pruebas).

/**
 * @param {{ profileRepository?: import('./repositories/profile.repository').ProfileRepository }} [overrides]
 * @returns {import('express').Express}
 */
function buildApp({ profileRepository = createInMemoryProfileRepository(profileData) } = {}) {
  const profileService = createProfileService({ profileRepository });
  const profileController = createProfileController({ profileService });
  const profileRouter = createProfileRouter({ profileController });

  return createApp({ routers: [profileRouter] });
}

module.exports = { buildApp };
