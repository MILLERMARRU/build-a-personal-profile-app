'use strict';

// ══ Pruebas de integración de las rutas ─────────────────
// Levantan la app en un puerto libre y hacen peticiones HTTP reales.

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { buildApp } = require('../src/container');

/** Levanta una app en un puerto aleatorio y devuelve su URL base */
async function startServer(app) {
  const server = await new Promise((resolve, reject) => {
    const instance = app.listen(0, (error) => (error ? reject(error) : resolve(instance)));
  });
  return { server, baseUrl: `http://localhost:${server.address().port}` };
}

function stopServer(server) {
  server.closeAllConnections();
  return new Promise((resolve) => server.close(resolve));
}

let server;
let baseUrl;

before(async () => {
  ({ server, baseUrl } = await startServer(buildApp()));
});

after(() => stopServer(server));

const textRoutes = [
  ['/', "Welcome to Camper Bot's homepage!"],
  ['/hobbies', 'I cycle, go boating, and play guitar.'],
  ['/skills', 'JavaScript, Node.js, and Express.js!'],
];

for (const [path, expected] of textRoutes) {
  test(`GET ${path} responde el texto esperado`, async () => {
    const response = await fetch(`${baseUrl}${path}`);

    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^text\/plain/);
    assert.equal(await response.text(), expected);
  });
}

test('GET /api/profile responde el perfil en JSON', async () => {
  const response = await fetch(`${baseUrl}/api/profile`);

  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /application\/json/);
  assert.deepEqual(await response.json(), {
    name: 'Camper Bot',
    hobbies: ['cycling', 'boating', 'guitar'],
    skills: ['JavaScript', 'Node.js', 'Express.js'],
  });
});

test('una ruta inexistente responde 404 en JSON', async () => {
  const response = await fetch(`${baseUrl}/no-existe`);

  assert.equal(response.status, 404);
  assert.equal((await response.json()).error, 'Not Found');
});

test('no expone el encabezado X-Powered-By', async () => {
  const response = await fetch(`${baseUrl}/`);

  assert.equal(response.headers.get('x-powered-by'), null);
});

test('acepta otro repositorio sin cambiar el resto de la app', async () => {
  const customRepository = {
    findProfile: () => ({
      name: 'Otro Bot',
      hobbies: ['chess'],
      skills: ['Go'],
      messages: { home: 'hola', hobbies: 'ajedrez', skills: 'Go' },
    }),
  };
  const custom = await startServer(buildApp({ profileRepository: customRepository }));

  try {
    const profile = await (await fetch(`${custom.baseUrl}/api/profile`)).json();
    assert.deepEqual(profile, { name: 'Otro Bot', hobbies: ['chess'], skills: ['Go'] });
  } finally {
    await stopServer(custom.server);
  }
});
