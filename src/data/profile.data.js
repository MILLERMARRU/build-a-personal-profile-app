'use strict';

// ══ Datos del perfil de Camper Bot ──────────────────────
// Fuente de datos estática. Si el perfil pasara a una base de datos,
// solo cambiaría el repositorio; el resto de la aplicación no se entera.

const profileData = Object.freeze({
  name: 'Camper Bot',
  hobbies: Object.freeze(['cycling', 'boating', 'guitar']),
  skills: Object.freeze(['JavaScript', 'Node.js', 'Express.js']),
  messages: Object.freeze({
    home: "Welcome to Camper Bot's homepage!",
    hobbies: 'I cycle, go boating, and play guitar.',
    skills: 'JavaScript, Node.js, and Express.js!',
  }),
});

module.exports = { profileData };
