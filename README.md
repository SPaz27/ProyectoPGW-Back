# Vida Universitaria — API Backend (Clubes y actividades estudiantiles)

API REST de la aplicación web para la gestión de clubes y actividades de la Universidad de Lima, desarrollada para el curso **Programación Web (2026-2)**. Está construida con Node.js, Express, Sequelize y PostgreSQL para dar soporte a las historias de usuario **HU-1 a HU-7**.

## Integrantes

| Integrante | Historia de usuario |
|---|---|
| Fabrizio Renato Salazar Delgado | HU-1: Cuenta y acceso |
| Fabrizio Brambilla Carbajal | HU-2: Perfil del club |
| Daniel Alonso Bernabel Cespedes | HU-3: Directorio y membresías |
| Salvador Alejandro Paz Coquis | HU-4: Actividades |
| Luis Santiago Alarcón Hinojosa | HU-5: Inscripciones y asistencia |
| Johanes Alexander Osmayo Gamarra | HU-6: Tablón del club |
| Equipo | HU-7: Administración y métricas |

## Tecnologías

- **Node.js** (módulos ES `"type": "module"`) y **Express** (`^5.3.0`)
- **Sequelize ORM** (`^6.37.8`) y driver de PostgreSQL (**`pg`** `^8.23.1`)
- **PostgreSQL** como base de datos relacional
- **Middlewares y utilidades:** `cors` (`^2.8.6`), `body-parser` (`^2.4.0`) y `nodemon` (`^3.1.14` en desarrollo)
- Arquitectura modular por modelos, repositorios, controladores y rutas REST (`/api/...`)

## Requisitos

- Node.js (versión compatible con ES Modules y `process.loadEnvFile`)
- npm
- PostgreSQL (en ejecución local o instancia remota accesible, como Neon o Azure)
- Git

## Instalación y ejecución

1. Clonar el repositorio e ingresar al directorio del backend:

   ```bash
   git clone https://github.com/SPaz27/ProyectoPGW-Back.git
   cd ProyectoPGW-Back
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Configurar las variables de entorno en `.env` (puedes tomar como base `.env.example`):

   ```env
   PORT=3005

   # Configuración de PostgreSQL
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=proyG3
   DB_USER=postgres
   DB_PASSWORD=tu_password_aqui
   DB_DIALECT=postgres
   DB_SSL=false

   # Opcional para despliegue en nube (Vercel / Azure Web App)
   # DATABASE_URL=postgres://usuario:password@host:5432/proyG3
   ```

4. Sincronizar tablas y cargar los datos iniciales en la base de datos:

   ```bash
   npm run migrate
   ```

   *(Si necesitas recrear las tablas desde cero en desarrollo, puedes iniciar una vez con `npm run sync:force` antes de migrar).*

5. Iniciar el servidor en modo desarrollo (o `npm start` en producción):

   ```bash
   npm run dev
   ```

   Comprueba que la API responda en `http://localhost:3005` (endpoint de salud `GET /` → `{ "message": "HEALTHY", "code": 200 }`).

### Otros comandos

| Comando | Descripción |
|---|---|
| `npm start` | Inicia el servidor con Node.js (`node index.js`) |
| `npm run dev` | Inicia el servidor en modo desarrollo con recarga automática (`nodemon index.js`) |
| `npm run sync:force` | Ejecuta `node index.js --force` para sincronizar y recrear las tablas |
| `npm run migrate` | Ejecuta el script de migración y carga inicial (`node src/data/migrate.js`) |
| `npm test` | Script de pruebas (actualmente sin suite configurada) |

### Endpoints principales

| Módulo / Recurso | Ruta base | Historias vinculadas |
|---|---|---|
| Usuarios y autenticación | `/api/usuarios` | HU-1, HU-7 |
| Estudiantes e intereses | `/api/estudiantes`, `/api/estudiante-intereses` | HU-1 |
| Tokens de restablecimiento | `/api/tokens-restablecimiento` | HU-1 |
| Catálogos base | `/api/carreras`, `/api/intereses`, `/api/categorias` | HU-1, HU-2, HU-3 |
| Clubes y galería | `/api/clubes`, `/api/galerias` | HU-2, HU-3, HU-7 |
| Membresías y roles internos | `/api/membresias`, `/api/roles-internos` | HU-2, HU-3, HU-7 |
| Actividades y catálogos | `/api/actividades`, `/api/lugares`, `/api/pabellones`, `/api/tipos`, `/api/estados` | HU-4 |
| Inscripciones y asistencia | `/api/inscripciones-actividad` | HU-5 |
| Anuncios, comentarios y prioridades | `/api/anuncios`, `/api/comentarios-anuncio`, `/api/prioridades` | HU-6 |
| Historial de cambios de club | `/api/historial-cambios-club` | HU-2, HU-7 |

## Estructura del proyecto

```text
ProyectoPGW-Back/
├── src/
│   ├── config/          # Conexión a PostgreSQL con Sequelize (database.js)
│   ├── controllers/     # Lógica de negocio y validación de endpoints
│   ├── data/            # Script de migración y datos iniciales (migrate.js)
│   ├── models/          # Modelos Sequelize y relaciones (relaciones.js)
│   ├── repositories/    # Acceso a datos y consultas sobre modelos
│   ├── routes/          # Definición de rutas REST (/api/...)
│   ├── services/        # Servicios auxiliares
│   └── tests/           # Colección de pruebas HTTP (api.http)
├── .env.example         # Plantilla de variables de entorno
├── app.js               # Configuración de Express, CORS y registro de rutas
├── index.js             # Punto de entrada y arranque del servidor
└── package.json         # Dependencias y scripts del proyecto
```
