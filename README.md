# personal-profile-app

Servidor HTTP con Express que publica el perfil de Camper Bot: tres páginas de texto y una API JSON.

```bash
npm install
npm start
# Servidor escuchando en http://localhost:3000
```

```bash
curl http://localhost:3000/api/profile
# {"name":"Camper Bot","hobbies":["cycling","boating","guitar"],"skills":["JavaScript","Node.js","Express.js"]}
```

## Requisitos

- Node.js 18 o superior
- npm

## Rutas

| Método | Ruta           | Tipo de respuesta  | Contenido                                |
| ------ | -------------- | ------------------ | ---------------------------------------- |
| GET    | `/`            | `text/plain`       | `Welcome to Camper Bot's homepage!`      |
| GET    | `/hobbies`     | `text/plain`       | `I cycle, go boating, and play guitar.`  |
| GET    | `/skills`      | `text/plain`       | `JavaScript, Node.js, and Express.js!`   |
| GET    | `/api/profile` | `application/json` | Objeto con `name`, `hobbies` y `skills`  |

Cualquier otra ruta responde `404` con un cuerpo JSON:

```json
{ "error": "Not Found", "message": "No existe la ruta GET /no-existe" }
```

Los errores no controlados se registran en consola y responden `500` sin exponer detalles internos.

## Configuración

| Variable | Valor por defecto | Descripción                          |
| -------- | ----------------- | ------------------------------------ |
| `PORT`   | `3000`            | Puerto en el que escucha el servidor |

Si `PORT` no es un entero positivo, se usa `3000`.

```bash
PORT=8080 npm start
```

El proceso atiende `SIGINT` y `SIGTERM`: deja de aceptar conexiones, termina las peticiones en curso y sale.

## Arquitectura

El código está separado por capas. Cada una depende solo de la siguiente y la recibe por parámetro, sin importarla directamente:

```
rutas  ->  controlador  ->  servicio  ->  repositorio  ->  datos
```

- **Repositorio** (`profile.repository.js`): obtiene el perfil. La versión actual lo lee de memoria y devuelve una copia, así ninguna capa puede alterar los datos originales.
- **Servicio** (`profile.service.js`): decide qué se expone. Por ejemplo, `getPublicProfile()` devuelve solo `name`, `hobbies` y `skills`, aunque el repositorio tenga más campos.
- **Controlador** (`profile.controller.js`): convierte cada petición en una llamada al servicio y elige el formato de respuesta. No tiene lógica de negocio.
- **Rutas** (`profile.routes.js`): asocian cada URL con su método del controlador.
- **Contenedor** (`container.js`): es el único archivo que crea las piezas y las conecta.

Esta separación sigue los principios SOLID donde aportan algo concreto:

- **Responsabilidad única**: configuración, datos, acceso a datos, lógica, HTTP y arranque viven en módulos distintos.
- **Abierto/cerrado**: `createApp()` recibe una lista de routers. Una sección nueva se agrega pasando otro router, sin modificar `app.js`.
- **Sustitución de Liskov**: cualquier objeto con un método `findProfile()` sirve como repositorio. Las pruebas lo comprueban montando la app con un repositorio distinto.
- **Segregación de interfaces**: el servicio solo exige `findProfile()` y el controlador solo los métodos del servicio que usa.
- **Inversión de dependencias**: el servicio depende del contrato del repositorio, no de una implementación. Cambiar los datos en memoria por una base de datos solo requiere un repositorio nuevo y una línea en `container.js`.

`index.js` es el único archivo que abre el puerto. Las pruebas importan `buildApp()` desde el contenedor y levantan la app en un puerto aleatorio, de modo que no chocan con un servidor que ya esté corriendo.

## Desarrollo

```bash
git clone https://github.com/MILLERMARRU/build-a-personal-profile-app.git
cd build-a-personal-profile-app
npm install
npm test
```

Las pruebas usan el runner nativo `node:test`, sin dependencias adicionales:

- `test/config.test.js`: puerto por defecto, `PORT` válido y valores inválidos.
- `test/profile.service.test.js`: el servicio con un repositorio falso.
- `test/routes.test.js`: peticiones HTTP reales a cada ruta, la respuesta 404, la ausencia de `X-Powered-By` y el reemplazo del repositorio.

```
.
├── index.js                        # Punto de entrada: abre el puerto y gestiona el cierre
├── src/
│   ├── app.js                      # Crea la app Express a partir de routers
│   ├── container.js                # Conecta las capas
│   ├── config/index.js             # Lectura de variables de entorno
│   ├── data/profile.data.js        # Datos del perfil
│   ├── repositories/profile.repository.js
│   ├── services/profile.service.js
│   ├── controllers/profile.controller.js
│   ├── routes/profile.routes.js
│   └── middlewares/
│       ├── not-found.middleware.js
│       └── error-handler.middleware.js
└── test/
    ├── config.test.js
    ├── profile.service.test.js
    └── routes.test.js
```

## Contexto

Proyecto de certificación [Build a Personal Profile App](https://www.freecodecamp.org/espanol/learn/back-end-development-and-apis-v9/lab-personal-profile-app/lab-personal-profile-app) del currículo de desarrollo back-end y APIs de freeCodeCamp.

## Licencia

[MIT](LICENSE)
