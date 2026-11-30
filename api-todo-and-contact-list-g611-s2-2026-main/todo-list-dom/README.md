# Agenda de Tareas y Contactos (DOM + Node.js + Express)

Aplicación web full-stack de práctica para gestionar **Tareas** (`/tareas`) y **Contactos** (`/contactos`) mediante manipulación del DOM en el navegador y una API REST organizada en arquitectura MVC con Node.js y Express.

## Estructura del proyecto

todo-list-dom/
├── docs/
│   ├── modelo-datos.md
│   └── sql/
│       └── practica.sql
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── src/
│   ├── controllers/
│   │   ├── tareaController.js
│   │   └── contactoController.js
│   ├── models/
│   │   ├── tareaModel.js
│   │   └── contactoModel.js
│   ├── routes/
│   │   ├── tareaRoutes.js
│   │   └── contactoRoutes.js
│   └── server.js
├── api.http
├── package.json
└── README.md

## Cómo ejecutar el proyecto

1. Clonar o ubicarse en el repositorio:
   git clone https://github.com/yosmanfaridd/todo-list-dom.git
   cd todo-list-dom
2. Instalar dependencias:
   npm install
3. Iniciar el servidor en modo desarrollo (con `nodemon`) o producción:
   npm run dev
   npm start
4. Abrir en el navegador:
   http://localhost:3000

## Endpoints de la API REST

### Tareas (`/tareas`)

| Método | Ruta | Descripción | Respuestas habituales |
| :--- | :--- | :--- | :--- |
| `GET` | `/tareas` | Lista todas las tareas | `200 OK` |
| `POST` | `/tareas` | Crea una nueva tarea (`titulo`, `fecha`) | `201 Created`, `400 Bad Request` |
| `PUT` | `/tareas/:id` | Actualiza título, fecha o estado `completada` | `200 OK`, `400 Bad Request`, `404 Not Found` |
| `DELETE` | `/tareas/:id` | Elimina una tarea por `id` | `204 No Content`, `400 Bad Request`, `404 Not Found` |

### Contactos (`/contactos`)

| Método | Ruta | Descripción | Respuestas habituales |
| :--- | :--- | :--- | :--- |
| `GET` | `/contactos` | Lista todos los contactos | `200 OK` |
| `POST` | `/contactos` | Crea un contacto (`nombre`, `telefono`, `correo`) | `201 Created`, `400 Bad Request` |
| `PUT` | `/contactos/:id` | Actualiza los datos de un contacto | `200 OK`, `400 Bad Request`, `404 Not Found` |
| `DELETE` | `/contactos/:id` | Elimina un contacto por `id` | `204 No Content`, `400 Bad Request`, `404 Not Found` |

## Aprendizajes

* Separar responsabilidades en **rutas**, **controladores** y **modelos** hace que el código del servidor sea más ordenado, fácil de leer y de mantener.
* Conectar `fetch` desde `public/app.js` con los endpoints de Express permite sincronizar la interfaz del DOM con las operaciones CRUD (`GET`, `POST`, `PUT`, `DELETE`).
* Validar entradas y códigos de estado HTTP (`200`, `201`, `204`, `400`, `404`) ayuda a identificar errores de formato o recursos inexistentes de forma clara.
* Diseñar el modelo de datos y las sentencias SQL en `docs/` prepara el proyecto para migrar la persistencia desde memoria a una base de datos relacional.

## Uso de Inteligencia Artificial

* **Herramienta utilizada:** Gemini (asistente de IA).
* **Para qué se utilizó:** apoyar la organización de carpetas MVC, redactar ejemplos de peticiones en `api.http`, estructurar el modelo de datos y consultas SQL en `docs/`, y revisar el flujo entre frontend y Express.
* **Ejemplos de lo solicitado:**
  * Estructura de rutas, controladores y modelos para `/tareas` y `/contactos`.
  * Código para `public/index.html`, `public/styles.css` y `public/app.js` con cambio de tema y manipulación del DOM.
  * Pruebas de éxito y error en `api.http` y documentación en `docs/modelo-datos.md` y `docs/sql/practica.sql`.
* **Qué se corrigió o verificó:** se verificó la ubicación real de `src/server.js` dentro de `src/` (evitando que quedara dentro de `src/routes/`), se configuraron los scripts `start` y `dev` en `package.json`, se revisó el comportamiento visual en el navegador (`http://localhost:3000`) y se ajustó el campo de correo para facilitar las pruebas sin bloqueos del navegador.