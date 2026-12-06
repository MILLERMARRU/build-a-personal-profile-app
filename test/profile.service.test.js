'use strict';

// ══ Pruebas unitarias del servicio ──────────────────────
// Usan un repositorio falso: el servicio no depende de los datos reales.

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createProfileService } = require('../src/services/profile.service');

const fakeRepository = {
  findProfile: () => ({
    name: 'Test Bot',
    hobbies: ['reading'],
    skills: ['Testing'],
    messages: { home: 'home text', hobbies: 'hobbies text', skills: 'skills text' },
  }),
};

test('getPublicProfile expone solo name, hobbies y skills', () => {
  const service = createProfileService({ profileRepository: fakeRepository });

  assert.deepEqual(service.getPublicProfile(), {
    name: 'Test Bot',
    hobbies: ['reading'],
    skills: ['Testing'],
  });
});

test('devuelve el mensaje de cada sección', () => {
  const service = createProfileService({ profileRepository: fakeRepository });

  assert.equal(service.getHomeMessage(), 'home text');
  assert.equal(service.getHobbiesMessage(), 'hobbies text');
  assert.equal(service.getSkillsMessage(), 'skills text');
});

test('lanza un TypeError si no recibe un repositorio válido', () => {
  assert.throws(() => createProfileService(), TypeError);
  assert.throws(() => createProfileService({ profileRepository: {} }), TypeError);
});
