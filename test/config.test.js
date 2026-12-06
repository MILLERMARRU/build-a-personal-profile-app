'use strict';

// ══ Pruebas de la configuración ─────────────────────────

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadConfig, DEFAULT_PORT } = require('../src/config');

test('usa el puerto 3000 cuando PORT no está definido', () => {
  assert.equal(DEFAULT_PORT, 3000);
  assert.equal(loadConfig({}).port, 3000);
});

test('usa el valor de PORT cuando es un número válido', () => {
  assert.equal(loadConfig({ PORT: '8080' }).port, 8080);
});

test('vuelve a 3000 cuando PORT no es válido', () => {
  for (const PORT of ['abc', '0', '-1', '']) {
    assert.equal(loadConfig({ PORT }).port, 3000, `PORT=${JSON.stringify(PORT)}`);
  }
});

test('la configuración no se puede modificar', () => {
  assert.ok(Object.isFrozen(loadConfig({})));
});
