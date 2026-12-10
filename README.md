# API Back-End – Talento Tech

**Proyecto final del curso Back-End con Node JS de Talento Tech 2026.**


Proyecto de una API REST desarrollada con Node.js y Express para consultar, crear y eliminar productos almacenados en Firebase Firestore. Incluye un endpoint de inicio de sesión que genera tokens JWT y middleware para proteger las operaciones de creación y eliminación.

## Tecnologías utilizadas

- Node.js (módulos ES).
- Express 5.
- Firebase y Cloud Firestore.
- JSON Web Token (`jsonwebtoken`) para la autenticación.
- CORS y Body Parser.
- dotenv para cargar variables de entorno.

## Estructura del proyecto

```text
.
├── index.js
├── package.json
└── src/
    ├── controllers/
    │   ├── auth.controller.js
    │   └── products.controller.js
    ├── data/
    │   └── data.js
    ├── middlewares/
    │   ├── authentication.js
    │   └── uri-malformed-handling.js
    ├── models/
    │   └── products.model.js
    ├── routes/
    │   ├── auth.routes.js
    │   └── products.routes.js
    ├── services/
    │   └── products.service.js
    └── utils/
        └── token-generator.js
```

## Requisitos

- Node.js y npm instalados.
- Un proyecto de Firebase con Cloud Firestore habilitado.
- Las credenciales de configuración de Firebase.

## Instalación y ejecución

1. Cloná o descargá este repositorio y ubicate en la carpeta del proyecto.
2. Instalá las dependencias:

   ```bash
   npm install
   ```

3. Creá un archivo `.env` en la raíz del proyecto con las variables requeridas:

   ```env
   FIREBASE_API_KEY=tu_firebase_api_key
   FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
   FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
   FIREBASE_APP_ID=tu_firebase_app_id
   JWT_SECRET_KEY=una_clave_secreta_larga_y_segura
   ```

   El `projectId` (`proyecto-final-backendnodejs`) y el `messagingSenderId` están definidos directamente en `src/data/data.js`. Si tu proyecto de Firebase utiliza otros valores, actualizalos allí.

4. Iniciá el servidor:

   ```bash
   npm start
   ```

   Por defecto, la API queda escuchando en `http://localhost:80`.

> **Nota:** el puerto está definido como constante (`80`) en `index.js`. Para utilizar otro puerto, modificá ese valor en el código.

## Endpoints

La API utiliza respuestas JSON. Las rutas de productos están agrupadas bajo `/api/products` y la autenticación bajo `/auth`.

| Método | Endpoint | Autenticación | Descripción |
|---|---|---|---|
| `POST` | `/auth/login` | No | Valida las credenciales y devuelve un token JWT. |
| `GET` | `/api/products` | No | Obtiene todos los productos. |
| `GET` | `/api/products/:id` | No | Obtiene un producto por su ID de Firestore. |
| `POST` | `/api/products/create` | Sí | Crea un producto en Firestore. |
| `DELETE` | `/api/products/:id` | Sí | Elimina un producto por su ID de Firestore. |

### 1. Iniciar sesión

**Solicitud**

```http
POST /auth/login
Content-Type: application/json
```

```json
{
  "email": "user@email.com",
  "password": "strongPass123"
}
```

Con las credenciales de demostración que están actualmente definidas en `src/controllers/auth.controller.js`, la respuesta exitosa contiene un token:

```json
{
  "message": "Login successful.",
  "token": "<jwt>"
}
```

El token tiene una duración de **1 hora**.

### 2. Consultar todos los productos

```http
GET /api/products
```

Devuelve una lista en `data` cuando hay productos. Si la colección está vacía, responde con `404 Not Found`.

### 3. Consultar un producto por ID

```http
GET /api/products/:id
```

Reemplazá `:id` por el ID del documento de Firestore. La respuesta exitosa incluye el producto dentro de `data`.

### 4. Crear un producto

```http
POST /api/products/create
Content-Type: application/json
Authorization: Bearer <jwt>
```

Enviá en el cuerpo el objeto JSON con los datos del producto. El backend guarda ese objeto en la colección `products` de Firestore. El proyecto no define un esquema ni una validación específica de los campos del producto.

Ejemplo ilustrativo de cuerpo:

```json
{
  "nombre": "Producto de ejemplo",
  "precio": 100
}
```

### 5. Eliminar un producto

```http
DELETE /api/products/:id
Authorization: Bearer <jwt>
```

Reemplazá `:id` por el ID del documento que querés eliminar. La operación requiere un token JWT válido.

## Autenticación

El endpoint `POST /auth/login` comprueba las credenciales definidas actualmente en el controlador y genera un JWT firmado con `JWT_SECRET_KEY`. Para las rutas protegidas, enviá el token en el encabezado `Authorization` con el formato:

```http
Authorization: Bearer <jwt>
```

Las operaciones protegidas son la creación y la eliminación de productos. Las consultas (`GET`) no requieren autenticación.

## Manejo de errores

La API contempla respuestas para solicitudes incorrectas (`400`), falta o invalidez de autenticación (`401` y `403`), recursos inexistentes (`404`) y errores internos (`500`). También incluye un middleware para detectar rutas con URI malformadas.

## Consideraciones

- Las credenciales de acceso de demostración están escritas directamente en `src/controllers/auth.controller.js`. No es recomendable mantener usuarios ni contraseñas codificados en el código para un entorno productivo.
- Configurá una `JWT_SECRET_KEY` privada y robusta. No compartas el archivo `.env` ni lo subas al repositorio.
- La configuración CORS actual permite cualquier origen. Revisá esa política antes de publicar la API.
- El proyecto no incluye una definición de esquema para los productos ni pruebas automatizadas configuradas. El comando `npm test` conserva el script predeterminado que indica que no hay pruebas especificadas.
- No hay un endpoint para actualizar productos en la versión actual.
