<div align="center">

<img src=".github/readme/header.svg" width="100%" alt="🚀 Personal Library"/>

</div>

**FCC Quality Assurance Project**

Biblioteca personal con comentarios por libro, expuesta como API REST. Corresponde al proyecto "Personal Library" del certificado Quality Assurance de freeCodeCamp.

Personal book library with per-book comments, exposed as a REST API. It implements the "Personal Library" project of the freeCodeCamp Quality Assurance certificate.

![Node.js](https://img.shields.io/badge/Node.js-000000?style=flat-square&logo=nodedotjs&logoColor=e6edf3)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=e6edf3)
![JavaScript](https://img.shields.io/badge/JavaScript-000000?style=flat-square&logo=javascript&logoColor=e6edf3)
![Mocha](https://img.shields.io/badge/Mocha-000000?style=flat-square&logo=mocha&logoColor=e6edf3)
![Chai](https://img.shields.io/badge/Chai-000000?style=flat-square&logo=chai&logoColor=e6edf3)
![freeCodeCamp](https://img.shields.io/badge/freeCodeCamp-000000?style=flat-square&logo=freecodecamp&logoColor=e6edf3)
[![Tests](https://github.com/AMluisXVI/fcc-project-personal-library/actions/workflows/tests.yml/badge.svg)](https://github.com/AMluisXVI/fcc-project-personal-library/actions/workflows/tests.yml)
![tests](https://img.shields.io/badge/tests-11%2F11-39d353?style=flat-square&labelColor=000000)

<a id="-características--features"></a>
<img src=".github/readme/s01.svg" width="100%" alt="Características / Features"/>


- Carga, listado y borrado de libros.
- Comentarios por libro con id, título y lista de comentarios.
- Borrado total de la colección en una sola llamada.
- Almacenamiento en memoria (`Map`) — sin base de datos.

- Add, list and delete books.
- Per-book comments with id, title and comment list.
- Full collection delete in a single call.
- In-memory storage (`Map`) — no database.

<a id="-inicio-rápido--quick-start"></a>
<img src=".github/readme/s02.svg" width="100%" alt="Inicio rápido / Quick Start"/>


```bash
npm install
cp sample.env .env
npm start
```

Luego abre `http://localhost:3000`.

Then open `http://localhost:3000`.

> 💡 El `sample.env` ya incluye `PORT=3000`. Para correr los tests, activa `NODE_ENV=test` en `.env`.
>
> 💡 `sample.env` already includes `PORT=3000`. To run the tests, enable `NODE_ENV=test` in `.env`.

<a id="-configuración--configuration"></a>
<img src=".github/readme/s03.svg" width="100%" alt="Configuración / Configuration"/>


| 🔧 Variable | 📝 Uso / Usage |
|----------|-------------|
| `PORT` | Puerto del servidor (por defecto `3000`) / Server port (default `3000`). |
| `NODE_ENV=test` | Activa el runner de tests y el endpoint `/_api/get-tests`, que freeCodeCamp usa para leer los resultados / Enables the test runner and the `/_api/get-tests` endpoint used by freeCodeCamp to read results. |

<a id="-api"></a>
<img src=".github/readme/s04.svg" width="100%" alt="API"/>


Los errores **no** se devuelven como JSON: son strings planos enviados con `res.send`. / Errors are **not** returned as JSON: they are plain strings sent with `res.send`.

### 📥 POST /api/books

Crea un libro. / Creates a book.

Request body / Request body:

```json
{"title":"Cien años de soledad"}
```

Response / Respuesta:

```json
{"_id":"3f44a2e9-...-...-...-a3c7bf9d1e2b","title":"Cien años de soledad"}
```

### 📤 GET /api/books

Lista todos los libros con su cantidad de comentarios. / Lists all books with their comment count.

```json
[{"_id":"3f44a2e9-...-...-...-a3c7bf9d1e2b","title":"Cien años de soledad","commentcount":2}]
```

### 📤 GET /api/books/:id

Obtiene un libro con todos sus comentarios. / Gets a book with all its comments.

```json
{"_id":"3f44a2e9-...-...-...-a3c7bf9d1e2b","title":"Cien años de soledad","comments":["Great book","Masterpiece"]}
```

### 📥 POST /api/books/:id

Agrega un comentario al libro. / Adds a comment to the book.

Request body / Request body:

```json
{"comment":"Masterpiece"}
```

Response / Respuesta:

```json
{"_id":"3f44a2e9-...-...-...-a3c7bf9d1e2b","title":"Cien años de soledad","comments":["Great book","Masterpiece"]}
```

### 🗑️ DELETE /api/books/:id

Borra un libro. / Deletes a book.

Response / Respuesta:

```text
delete successful
```

### 🗑️ DELETE /api/books

Borra todos los libros. / Deletes all books.

Response / Respuesta:

```text
complete delete successful
```

### ❌ Errores / Errors

| Caso / Case | Respuesta / Response |
|-------------|----------------------|
| `POST /api/books` sin `title` | `missing required field title` |
| `GET`/`POST`/`DELETE` de `:id` inexistente / non-existent | `no book exists` |
| `POST /api/books/:id` sin `comment` | `missing required field comment` |

<a id="-tests--pruebas"></a>
<img src=".github/readme/s05.svg" width="100%" alt="Tests / Pruebas"/>


```bash
npm test
```

Necesita `NODE_ENV=test` en `.env`. / Requires `NODE_ENV=test` in `.env`.

Resultado: **11 functional tests passing**.

Result: **11 functional tests passing**.

> 💡 freeCodeCamp lee los resultados vía `/_api/get-tests` cuando el servidor corre con `NODE_ENV=test`.
>
> 💡 freeCodeCamp reads the results via `/_api/get-tests` when the server runs with `NODE_ENV=test`.

---

En cada push y pull request, GitHub Actions ejecuta `npm test` (`.github/workflows/tests.yml`).

On every push and pull request, GitHub Actions runs `npm test` (`.github/workflows/tests.yml`).

<a id="-estructura--file-structure"></a>
<img src=".github/readme/s06.svg" width="100%" alt="Estructura / File structure"/>


| 📄 Archivo / File | 📝 Descripción |
|----------------|-------------|
| `server.js` | Arranque del servidor Express / Express server bootstrap. |
| `routes/api.js` | Rutas de `/api/books` y `/api/books/:id` con almacenamiento en memoria / `/api/books` and `/api/books/:id` routes with in-memory storage. |
| `tests/2_functional-tests.js` | Functional tests de la API / API functional tests. |
| `views/index.html` | Vista de prueba en el navegador / Demo view in the browser. |
| `public/client.js` | Lógica frontend de la vista de ejemplo / Frontend logic of the demo view. |

<a id="-notas-técnicas--technical-notes"></a>
<img src=".github/readme/s07.svg" width="100%" alt="Notas técnicas / Technical notes"/>


**ES:** El challenge original menciona MongoDB, pero el boilerplate moderno de fCC no lo incluye y fCC no exige persistencia: los libros viven en un `Map` en memoria, igual que los demás QA projects modernos. Los mensajes de error se envían con `res.send()` (texto plano), no `res.json()`, tal como espera el test suite de fCC. Los `_id` se generan con `crypto.randomUUID()` y `commentcount` se deriva de la longitud del array `comments`.

**EN:** The original challenge mentions MongoDB, but the modern fCC boilerplate does not include it and fCC does not require persistence: books live in an in-memory `Map`, like the other modern QA projects. Error messages are sent with `res.send()` (plain text), not `res.json()`, as expected by the fCC test suite. `_id` values are generated with `crypto.randomUUID()` and `commentcount` is derived from the length of the `comments` array.

<a id="-enlaces--links"></a>
<img src=".github/readme/s08.svg" width="100%" alt="Enlaces / Links"/>


[![Challenge](https://img.shields.io/badge/Challenge-freeCodeCamp-e6edf3?style=flat-square&logo=freecodecamp&logoColor=e6edf3&labelColor=000000)](https://www.freecodecamp.org/learn/quality-assurance/quality-assurance-projects/personal-library)
[![Repo](https://img.shields.io/badge/Repo-GitHub-e6edf3?style=flat-square&logo=github&logoColor=e6edf3&labelColor=000000)](https://github.com/AMluisXVI/fcc-project-personal-library)

<br>

<div align="center">

<a href="https://github.com/AMluisXVI"><img src="https://img.shields.io/badge/MORE_PROJECTS-000000?style=flat-square&logo=github&logoColor=e6edf3"/></a>
<a href="https://amluisxvi.github.io"><img src="https://img.shields.io/badge/PORTFOLIO-000000?style=flat-square&logo=googlechrome&logoColor=e6edf3"/></a>
<a href="https://www.linkedin.com/in/amluis16/"><img src="https://img.shields.io/badge/LINKEDIN-000000?style=flat-square&logo=linkedin&logoColor=e6edf3"/></a>

<br><br>
<img src=".github/readme/footer.svg" width="100%"/>

</div>
