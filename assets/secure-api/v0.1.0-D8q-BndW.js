import"../portal-Dxqvaj1b.js";import{m as e}from"../mountDocs-r_PaW6nZ.js";e({site:{id:"secure-api",name:"Secure API",description:"Generación atomatica de APIs CRUD sobre bases de datos relacionales.",category:"Backend",icon:"shield",version:"0.1.0",versions:["0.1.0"],latestPath:"secure-api/",repositoryUrl:"https://github.com/DavidGomez-coder/secure-api",language:"es",defaultPage:"overview",sections:[{title:"Introducción",pages:[{id:"overview",title:"Descripción general",description:"Objetivo y contexto del proyecto."},{id:"architecture",title:"Arquitectura",description:"Organización y flujo de componentes."}]},{title:"Primeros pasos",pages:[{id:"getting-started",title:"Instalación y ejecución",description:"Instalar, configurar y ejecutar Secure API."},{id:"configuration",title:"Configuración declarativa",description:"Variables de entorno y definición YAML."}]},{title:"Seguridad",pages:[{id:"authentication",title:"Autenticación y permisos",description:"Usuarios, JWT, scopes y endpoints administrativos."}]},{title:"Operación",pages:[{id:"deployment",title:"Docker y Kubernetes",description:"Despliegue local y en clúster."},{id:"troubleshooting",title:"Resolución de problemas",description:"Errores frecuentes y comprobaciones."}]},{title:"Referencia",pages:[{id:"reference",title:"Referencia técnica",description:"Conceptos y ejemplos técnicos."}]}],quickLinks:[],announcement:null},markdown:{overview:`## Qué es Secure API

Secure API genera una API REST con FastAPI a partir de un archivo YAML. Cada ruta puede consultar, crear, actualizar o eliminar datos de una tabla o vista PostgreSQL sin escribir manualmente un controlador para cada operación.

La aplicación combina cuatro superficies:

- **Construcción dinámica** de rutas, modelos Pydantic, filtros y respuestas.
- **Persistencia CRUD** mediante el controlador PostgreSQL incluido.
- **Identidad y autorización** mediante JWT y scopes.
- **Sesión y usuarios** almacenados en Valkey o en un gestor en memoria para pruebas.

El proyecto está probado con **Python 3.13** y **Poetry 2.2.1**. La configuración declarativa es el punto principal de extensión: la aplicación lee \`DEFINITION_PATH\` al iniciar y registra las rutas bajo \`/api\`.

## Capacidades disponibles

| Área | Capacidad |
| --- | --- |
| Base de datos | PostgreSQL mediante psycopg3 y DSN |
| CRUD dinámico | \`GET\`, \`POST\`, \`PUT\` y \`DELETE\` |
| Consultas | Filtros, operadores, joins, ordenación, límite y desplazamiento |
| Validación | Modelos Pydantic creados a partir del YAML |
| Autenticación | Registro, inicio de sesión, usuario actual y renovación |
| Autorización | Scopes dinámicos y scope de administración |
| Sesiones | Valkey, o implementación \`DryRun\` en memoria |
| Observabilidad | Logs estructurados con \`structlog\` |
| Ejecución | Poetry, Docker y manifiestos de Kubernetes |

## Inicio rápido

\`\`\`bash title="Terminal"
poetry install
cp .env.example .env
poetry run python -m secure_api
\`\`\`

Por defecto, el servidor escucha en \`0.0.0.0:8000\` y además, la documentación OpenAPI se expone en el endpoint \`/docs\` y el esquema en \`/openapi.json\`.

> [!IMPORTANT]
> El servicio no debe comenzar con \`SECRET_KEY=supersecretkey\` ni con credenciales de ejemplo fuera de un entorno aislado de desarrollo.

## Estructura del proyecto

\`\`\`text
secure_api/
├── app.py                 Inicialización y ciclo de vida
├── config.py              Variables de entorno
├── auth/                  JWT y servicio de usuarios
├── db/                    Adaptador de Valkey/AuthDB
├── model/                 Modelos de autenticación y definición
├── repository/            Implementación PostgreSQL
└── router/
    ├── auth_router.py     Registro, login y usuario actual
    ├── admin_router.py    Operaciones administrativas
    └── handler/           Generación dinámica de rutas
\`\`\`

## Estado y alcance

Esta versión ofrece una implementación funcional mínima de generación CRUD y autenticación. Antes de desplegar en un entorno real, conviene revisar especialmente la gestión de errores, la configuración SQL, la política de secretos, el almacenamiento de sesiones y la cobertura de pruebas automatizadas.

Consulta [Arquitectura](./architecture.md), [Instalación y ejecución](./getting-started.md) y [Configuración declarativa](./configuration.md) para operar el proyecto.
`,architecture:`## Vista general

\`\`\`mermaid title="Arquitectura de Secure API"
flowchart LR
    YAML["Definición YAML"] --> Builder["Constructor de rutas"]
    Builder --> Models["Modelos Pydantic"]
    Models --> Runtime["FastAPI"]
    Client["Cliente"] --> Runtime
    Runtime --> Auth["JWT y scopes"]
    Auth --> UserDB["Valkey / AuthDB"]
    Runtime --> Repo["Repositorio PostgreSQL"]
    Repo --> DataDB["PostgreSQL"]
\`\`\`

## Inicio de la aplicación

Durante el ciclo de vida de FastAPI se realizan estos pasos:

1. Se carga la configuración desde \`.env\` y variables de entorno.
2. Se crea \`AuthService\` con \`AuthDBManager\` o \`DryRunAuthDBManager\`.
3. Se lee el archivo indicado por \`DEFINITION_PATH\`.
4. Pydantic valida el bloque \`api\`.
5. Cada ruta se convierte en un repositorio y un controlador FastAPI.
6. Las rutas dinámicas se registran bajo el prefijo \`/api\`.
7. Se incluyen los routers \`/auth\` y \`/admin\`.

\`\`\`mermaid title="Construcción de una ruta dinámica"
sequenceDiagram
    participant Startup as Inicio
    participant YAML as Archivo YAML
    participant Builder as Builder
    participant Repo as Repositorio
    participant FastAPI as Aplicación

    Startup->>YAML: Leer DEFINITION_PATH
    YAML->>Builder: Validar API
    Builder->>Repo: Crear PGRepository
    Builder->>FastAPI: Crear modelo y handler
    FastAPI-->>Startup: Registrar /api/<route>
\`\`\`

## Componentes

| Componente | Implementación | Responsabilidad |
| --- | --- | --- |
| \`app.py\` | FastAPI lifespan | Crear servicios y registrar rutas |
| \`config.py\` | Variables de entorno | Configurar puerto, JWT y AuthDB |
| \`router/builder.py\` | YAML/Pydantic | Construir la colección de rutas |
| \`router/handler/builder.py\` | FastAPI introspection | Crear parámetros, cuerpos y scopes |
| \`repository/pg.py\` | psycopg3 | Ejecutar operaciones CRUD parametrizadas |
| \`auth/auth_service.py\` | passlib/JWT | Registrar usuarios y emitir tokens |
| \`db/auth_db_manager.py\` | valkey-py | Guardar usuarios, índices y refresh IDs |

## Flujo de una petición dinámica

\`\`\`mermaid title="Petición CRUD dinámica"
sequenceDiagram
    participant C as Cliente
    participant F as FastAPI
    participant A as JWT/Security
    participant R as PGRepository
    participant P as PostgreSQL

    C->>F: GET/POST/PUT/DELETE /api/...
    F->>A: Validar Bearer y scopes
    A-->>F: AccessToken
    F->>R: Generar filtros/cuerpo
    R->>P: Ejecutar consulta parametrizada
    P-->>R: Filas
    R-->>F: Modelos Pydantic
    F-->>C: JSON
\`\`\`

Una ruta sin \`auth.enabled=true\` no exige un token. Una ruta protegida usa \`fastapi.Security\` y exige que el usuario tenga al menos uno de los scopes requeridos, salvo que tenga el scope administrativo \`admin\`.

## Persistencia

- **PostgreSQL** contiene los objetos empresariales expuestos por las rutas dinámicas.
- **Valkey/AuthDB** contiene usuarios, sus índices por correo y nombre de usuario, y el identificador aleatorio del refresh token.

El prefijo de las claves principales de usuario es \`api:secure:user:<id>\` y los índices usan \`api:secure:indexes:<nombre>\`.

## Consideraciones de implementación

- Solo existe el controlador PostgreSQL, identificado por \`pg\`.
- Las columnas de respuesta y las claves del cuerpo proceden de la definición YAML, por lo que se debe de tratar este archivo como código de configuración.
- Las consultas usan valores vinculados, pero los nombres de tablas, columnas y aliases se incorporan a la consulta SQL desde configuración.
- \`GET\` limita por defecto a 10 registros y permite como máximo 100 mediante la validación FastAPI.
- El modo \`AUTH_DB_DRY_RUN=true\` mantiene los datos de autenticación solo en memoria del proceso.
`,"getting-started":`## Requisitos

- Python \`>=3.13\`
- Poetry \`2.2.1\` o compatible
- PostgreSQL para las rutas dinámicas
- Valkey o Redis compatible para usuarios y sesiones
- Docker y Docker Compose opcionales


## Despliegue local

\`\`\`bash title="Terminal"
git clone https://github.com/DavidGomez-coder/secure-api.git
cd secure-api
poetry install
cp .env.example .env
\`\`\`

Edita \`.env\` con una clave JWT, conexiones a la base base de datos, caché y la ruta del archivo de configuración.

\`\`\`dotenv title=".env"
DEFINITION_PATH=./definition.sample.yml
APP_PORT=8000

SECRET_KEY=replace-with-a-long-random-value
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRES=300
REFRESH_TOKEN_EXPIRES=3600

AUTH_DB_DRY_RUN=false
AUTH_DB_HOST=localhost
AUTH_DB_PORT=6379
AUTH_DB_USER=
AUTH_DB_PASSWORD=
AUTH_DB=0
\`\`\`

> [!WARNING]
> Las variables \`SECRET_KEY\`, \`ALGORITHM\`, \`ACCESS_TOKEN_EXPIRES\` y \`REFRESH_TOKEN_EXPIRES\` existen en el código, aunque no aparecen todas en \`.env.example\`. Defínelas explícitamente en el entorno de despliegue.

Inicia la aplicación:

\`\`\`bash title="Terminal"
poetry run python -m secure_api
\`\`\`

La aplicación está disponible en \`http://localhost:8000\`.

## Comprobación inicial

Consulta el estado de FastAPI:

\`\`\`bash title="Terminal"
curl http://localhost:8000/openapi.json
\`\`\`

Abre la documentación:

\`\`\`text
http://localhost:8000/docs
\`\`\`

Comprueba Valkey si la autenticación está activa:

\`\`\`bash title="Terminal"
valkey-cli -h localhost -p 6379 ping
\`\`\`

Si solo necesitas evaluar rutas dinámicas sin registrar usuarios, puedes activar temporalmente el modo dry-run:

\`\`\`dotenv title=".env"
AUTH_DB_DRY_RUN=true
\`\`\`

> [!NOTE]
> El modo dry-run usa memoria dentro del proceso y no persiste usuarios ni sesiones al reiniciar.

## Ejecución con Docker Compose

El compose incluido crea PostgreSQL en el puerto \`5432\`, monta el script \`scripts/db/sample/init.sql\` y construye la API en el puerto \`8000\`.

\`\`\`bash title="Terminal"
docker compose up --build
\`\`\`

Antes de ejecutarlo, asigna una ruta válida a \`DEFINITION_PATH\` en \`docker-compose.yml\`. El contenedor necesita montar o incluir el archivo YAML, y el DSN debe apuntar al servicio PostgreSQL correcto.

Ejemplo:

\`\`\`yaml title="docker-compose.yml"
environment:
  - DEFINITION_PATH=/app/definition.sample.yml
  - APP_PORT=8000
  - SECRET_KEY=\${SECRET_KEY}
  - AUTH_DB_DRY_RUN=true
\`\`\`

## Primer uso de autenticación

Registra un usuario:

\`\`\`bash title="Terminal"
curl -X POST http://localhost:8000/auth/signup \\
  -H "Content-Type: application/json" \\
  -d '{
    "username": "demo",
    "email": "demo@example.com",
    "password": "change-me",
    "roles": ["dynapi:read"]
  }'
\`\`\`

Inicia sesión:

\`\`\`bash title="Terminal"
curl -X POST http://localhost:8000/auth/signin \\
  -H "Content-Type: application/json" \\
  -d '{"username":"demo","password":"change-me"}'
\`\`\`

Usa \`access_token\` como Bearer token:

\`\`\`bash title="Terminal"
curl http://localhost:8000/auth/me \\
  -H "Authorization: Bearer <access_token>"
\`\`\`

> [!CAUTION]
> Los ejemplos usan contraseñas de ejemplo. Nunca expongas secretos en comandos del historial de terminal, repositorios o documentación.
`,configuration:`## Variables de entorno

\`secure_api/config.py\` carga \`.env\` y aplica los siguientes valores predeterminados.

| Variable | Predeterminado | Uso |
| --- | --- | --- |
| \`DEFINITION_PATH\` | \`api-routes.yml\` | Ruta del archivo YAML que genera las rutas |
| \`APP_PORT\` | \`8000\` | Puerto HTTP de Uvicorn |
| \`SECRET_KEY\` | \`supersecretkey\` | Firma de access y refresh tokens |
| \`ALGORITHM\` | \`HS256\` | Algoritmo JWT: \`HS256\`, \`HS384\` o \`HS512\` |
| \`ACCESS_TOKEN_EXPIRES\` | \`300\` | Validez del access token en segundos |
| \`REFRESH_TOKEN_EXPIRES\` | \`3600\` | Validez del refresh token en segundos |
| \`AUTH_DB_DRY_RUN\` | \`false\` | Usa almacenamiento en memoria si es \`true\` |
| \`AUTH_DB_HOST\` | \`localhost\` | Host de Valkey |
| \`AUTH_DB_PORT\` | \`6379\` | Puerto de Valkey |
| \`AUTH_DB_USER\` | vacío | Usuario Valkey |
| \`AUTH_DB_PASSWORD\` | vacío | Contraseña o contraseña base64 si el adaptador la exige |
| \`AUTH_DB\` | \`0\` | Índice de base de datos Valkey |

> [!IMPORTANT]
> Cambia \`SECRET_KEY\` en cualquier entorno que no sea una prueba aislada. Cambiarla invalida los tokens firmados anteriormente.

## Archivo de definición

El archivo tiene una clave raíz \`api\` con conexiones y rutas:

\`\`\`yaml title="definition.yml"
api:
  connections:
    main-db:
      dsn: "postgresql://user:password@host:5432/database"
      driver: pg
  routes:
    get-users:
      auth:
        enabled: true
        scopes:
          - dynapi:read
      route: /users
      tags:
        - users
      method: get
      database: main-db
      object: users
      alias: u
      doc: Recupera usuarios
      response:
        id: int
        username: str
      query:
        - field: username
          type: str
          mandatory: false
          op: like
\`\`\`

Pydantic debe validar la estructura completa al iniciar. Un archivo ausente, una conexión no definida o un tipo incompatible detienen la construcción.

## Conexiones

\`\`\`yaml
api:
  connections:
    db-api:
      dsn: "postgresql://USER:PASSWORD@HOST:5432/DATABASE"
      driver: pg
\`\`\`
> [!NOTE]
> El único valor admitido actualmente para \`driver\` es \`pg\`. La cadena DSN se pasa a \`psycopg.AsyncConnection.connect\`.

## Rutas

| Método | Uso |
| --- | --- |
| \`get\` | Filtra, une, ordena y pagina registros |
| \`post\` | Inserta campos declarados en \`body\` |
| \`put\` | Actualiza campos declarados en \`body\` según filtros |
| \`delete\` | Elimina filas que coinciden con filtros |

Ejemplo completo para creación y actualización:

\`\`\`yaml
routes:
  create-user:
    route: /users
    method: post
    database: main-db
    object: users
    response:
      id: int
    body:
      username: str
      email: str

  update-user:
    route: /users
    method: put
    database: main-db
    object: users
    response:
      id: int
      username: str
    body:
      email: str
    query:
      - field: username
        type: str
        mandatory: true
        op: eq
\`\`\`

## Autorización por ruta

\`\`\`yaml
auth:
  enabled: true
  scopes:
    - dynapi:read
\`\`\`

La implementación convierte \`dynapi:read\` en un scope específico para el objeto configurado. Por ejemplo, con \`object: users\` el scope efectivo que la documentación muestra es \`dynapi:read:users\`.

El scope \`admin\` otorga acceso a todas las rutas protegidas y a los endpoints administrativos.

## Seguridad de la configuración

- Mantén el archivo YAML fuera de repositorios públicos si contiene DSN con credenciales.
- Usa variables de entorno o secretos del despliegue para credenciales.
- Da a la cuenta PostgreSQL solo los permisos necesarios sobre tablas y vistas declaradas.
- Revisa nombres de tablas y columnas antes de desplegar; en esta versión forman parte de la consulta SQL.
- No uses \`AUTH_DB_DRY_RUN=true\` cuando se necesite persistir usuarios entre reinicios.
`,authentication:`## Modelo de autenticación

Secure API usa JWT HMAC para access y refresh tokens. Las claves, usuarios y refresh IDs se mantienen en Valkey/AuthDB. Los datos sensibles del usuario incluyen una contraseña cifrada con bcrypt.

\`\`\`mermaid title="Flujo de autenticación"
sequenceDiagram
    participant C as Cliente
    participant API as Secure API
    participant Auth as AuthService
    participant DB as Valkey

    C->>API: POST /auth/signin
    API->>Auth: Obtener usuario
    Auth->>DB: Buscar por username
    DB-->>Auth: Usuario
    Auth->>Auth: Verificar bcrypt
    Auth->>Auth: Emitir access y refresh JWT
    Auth->>DB: Guardar expires_id
    Auth-->>API: TokenResponse
    API-->>C: Access y refresh token
\`\`\`

## Scopes

Los scopes disponibles están definidos en \`SecurityScopes\`:

| Scope | Uso |
| --- | --- |
| \`dynapi:create\` | Operaciones de creación dinámicas |
| \`dynapi:read\` | Operaciones de lectura dinámicas |
| \`dynapi:update\` | Operaciones de actualización dinámicas |
| \`dynapi:delete\` | Operaciones de eliminación dinámicas |
| \`admin\` | Acceso administrativo global |

Para una ruta protegida se construye el scope dinámico como \`dynapi:<acción>:<object>\`. Por ejemplo:

\`\`\`yaml
auth:
  enabled: true
  scopes:
    - dynapi:read
object: users
\`\`\`

El scope efectivo utilizado por FastAPI es \`dynapi:read:users\`, así que el usuario debe tener al menos uno de los scopes requeridos. Además, un usuario con \`admin\` se salta la comprobación de scopes.

## Registro

\`\`\`http
POST /auth/signup
Content-Type: application/json
\`\`\`

\`\`\`json
{
  "username": "demo",
  "email": "demo@example.com",
  "password": "change-me",
  "roles": ["dynapi:read"]
}
\`\`\`

Respuesta correcta:

\`\`\`json
{
  "msg": "User registered successfully",
  "user_id": "uuid"
}
\`\`\`

El nombre de usuario y el correo deben ser únicos.

## Inicio de sesión

\`\`\`http
POST /auth/signin
Content-Type: application/json
\`\`\`

\`\`\`json
{
  "username": "demo",
  "password": "change-me"
}
\`\`\`

\`\`\`json
{
  "access_token": "<jwt>",
  "refresh_token": "<jwt>",
  "access_token_exp": 1780000000,
  "refresh_token_exp": 1780003600,
  "token_type": "bearer"
}
\`\`\`

Envía el access token en cada petición protegida:

\`\`\`http
Authorization: Bearer <access_token>
\`\`\`

## Renovación

\`\`\`http
POST /auth/refresh
Authorization: Bearer <refresh_token>
\`\`\`

La renovación solo acepta el refresh token si su identificador aleatorio coincide con \`expires_id\` almacenado para el usuario. Si no coincide, el token no puede renovar la sesión.

> [!WARNING]
> \`new_token\` reemplaza el identificador almacenado, por lo que la creación de una sesión nueva puede invalidar refresh tokens anteriores del mismo usuario.

## Usuario actual

\`\`\`http
GET /auth/me
Authorization: Bearer <access_token>
\`\`\`

Campos devueltos:

\`\`\`json
{
  "username": "demo",
  "email": "demo@example.com",
  "roles": ["dynapi:read"],
  "created_at": "2026-01-01T00:00:00Z",
  "updated_at": "2026-01-01T00:00:00Z"
}
\`\`\`

Puedes actualizar correo y contraseña:

\`\`\`http
PATCH /auth/me
Authorization: Bearer <access_token>
Content-Type: application/json
\`\`\`

\`\`\`json
{
  "email": "new@example.com",
  "password": "new-password"
}
\`\`\`


## Operaciones de administración

Estas rutas requieren el scope \`admin\`:

| Método | Ruta | Operación |
| --- | --- | --- |
| \`GET\` | \`/admin/status\` | Comprobar el estado del API |
| \`GET\` | \`/admin/userinfo?index=<valor>\` | Buscar por usuario o correo |
| \`PATCH\` | \`/admin/userinfo?index=<valor>\` | Actualizar usuario |
| \`DELETE\` | \`/admin/userinfo?index=<valor>\` | Eliminar usuario |

## Consideraciones de seguridad

- Usa un \`SECRET_KEY\` largo y aleatorio por entorno.
- No registres logs con contraseñas o tokens.
- Protege Valkey con usuario, contraseña y red privada.
- Evita usar el usuario Valkey \`admin\` desde la aplicación.
- Rota secretos y fuerza la renovación de sesiones al cambiar el algoritmo o la clave.
- Revisa que las rutas administrativas no sean accesibles desde redes públicas sin protección adicional.
`,deployment:`## Docker

El \`Dockerfile\` usa una compilación *multi-stage* con la imagen \`thehale/python-poetry:1.8.4-py3.13-slim\`, instala las dependencias de Poetry y ejecuta:

\`\`\`bash
poetry run python -m secure_api
\`\`\`

Construcción y ejecución:

\`\`\`bash title="Terminal"
docker build -t secure-api:0.1.0 .
docker run --rm \\
  -p 8000:8000 \\
  -e DEFINITION_PATH=/app/definition.sample.yml \\
  -e APP_PORT=8000 \\
  -e SECRET_KEY='<clave-segura>' \\
  -e AUTH_DB_DRY_RUN=true \\
  secure-api:0.1.0
\`\`\`

## Docker Compose

\`\`\`yaml title="docker-compose.yml"
services:
  db:
    image: postgres:latest
    ports:
      - "5432:5432"
  api-service:
    build: .
    ports:
      - "8000:8000"
    depends_on:
      - db
\`\`\`

Ejecuta:

\`\`\`bash title="Terminal"
docker compose up --build
\`\`\`

## Kubernetes

Los *manifests* de ejemplo están bajo \`k8s/\`:

\`\`\`text
k8s/
├── api/
│   ├── configmap.template.yml
│   ├── deployment.template.yml
│   ├── service.template.yml
│   └── README.md
├── auth-db/
│   ├── README.md
│   └── configuraciones y secretos por definir
└── databases/
\`\`\`

### API

Desde la carpeta \`k8s/api\`:

\`\`\`bash title="Terminal"
cp configmap.template.yml configmap.yml
cp service.template.yml service.yml
cp deployment.template.yml deployment.yml
\`\`\`

Completa \`configmap.yml\` con el YAML de la API, y reemplaza \`<IMAGE>\` en el deployment por la imagen publicada.

La configuración de ejemplo monta \`secure-api-config\` como \`/app/config/api.yml\` y establece \`DEFINITION_PATH=/app/config/api.yml\`.

Variables relevantes en el deployment:

| Variable | Origen |
| --- | --- |
| \`DEFINITION_PATH\` | \`/app/config/api.yml\` |
| \`AUTH_DB_HOST\` | Servicio DNS de Valkey |
| \`AUTH_DB_PORT\` | Puerto de Valkey |
| \`AUTH_DB\` | Índice de base de datos |
| \`AUTH_DB_USER\` | Secreto \`api-secrets\` |
| \`AUTH_DB_PASSWORD\` | Secreto \`api-secrets\` |

Aplica los recursos:

\`\`\`bash title="Terminal"
kubectl apply -f configmap.yml -n <namespace>
kubectl apply -f service.yml -n <namespace>
kubectl apply -f deployment.yml -n <namespace>
\`\`\`

### Valkey/AuthDB

La documentación de \`k8s/auth-db\` propone configurar un secreto con \`authdb.conf\` y \`users.acl\`, y desplegar Valkey con ACL.

No uses las contraseñas de ejemplo en clústeres compartidos, así que se recomienda generar el secreto con credenciales aleatorias y limitar los permisos ACL al usuario de la aplicación.

Ejemplo de generación base64:

\`\`\`bash title="Terminal"
base64 -w 0 authdb.conf
base64 -w 0 users.acl
\`\`\`

## Verificación

\`\`\`bash title="Terminal"
kubectl get pods -n <namespace>
kubectl get svc -n <namespace>
kubectl describe deployment secure-api -n <namespace>
kubectl logs -f deployment/secure-api -n <namespace>
\`\`\`

Comprueba directamente el servicio:

\`\`\`bash
curl http://<service>:<port>/openapi.json
\`\`\``,troubleshooting:'## La aplicación no inicia\n\n### `FileNotFoundError` del archivo de definición\n\nComprueba `DEFINITION_PATH` y si la ruta es absoluta o relativa al directorio de ejecución.\n\n```bash\npoetry run python -m secure_api\necho "$DEFINITION_PATH"\n```\n\nEn Docker debe coincidir con una ruta existente dentro del contenedor. En Kubernetes, confirma que el ConfigMap contiene `api.yml` y que el volumen está montado.\n\n### Errores de validación Pydantic\n\nVerifica:\n\n- Que exista la clave raíz `api`.\n- Que `method` sea `get`, `post`, `put` o `delete`.\n- Que `database` exista en `api.connections`.\n- Que `driver` sea `pg`.\n- Que el alias, las tablas y los campos tengan los nombres esperados.\n- Que `type` de filtros sea uno de `str`, `int`, `float`, `bool` o `date`.\n\n## PostgreSQL no responde\n\nPrueba la conexión con el mismo DSN usado por la configuración:\n\n```bash\npsql "postgresql://USER:PASSWORD@HOST:5432/DATABASE"\n```\n\nRevisa:\n\n- Host y puerto accesibles desde el contenedor o pod.\n- Usuario y contraseña válidos.\n- Base de datos existente.\n- Tabla o vista existente.\n- Permisos `SELECT`, `INSERT`, `UPDATE` o `DELETE` según la operación.\n- SSL/TLS si PostgreSQL lo exige.\n\nLos errores SQL se transforman actualmente en una respuesta con `error` y detalles internos. Revisa los logs estructurados para obtener la consulta y el contexto.\n\n## Valkey/AuthDB no responde\n\nComprueba la conexión:\n\n```bash\nvalkey-cli -h HOST -p PORT -a PASSWORD ping\n```\n\nTambién verifica:\n\n- `AUTH_DB_HOST` corresponde al host del servicio.\n- `AUTH_DB_PORT` coincide con el puerto configurado.\n- `AUTH_DB_USER` existe y tiene permisos.\n- `AUTH_DB_PASSWORD` no se codifica dos veces.\n- `AUTH_DB` corresponde al índice usado.\n- El puerto no está bloqueado por red o política.\n\nPara pruebas locales sin persistencia puedes usar:\n\n```dotenv\nAUTH_DB_DRY_RUN=true\n```\n\n## No puedo iniciar sesión\n\nComprueba que el usuario existe y que el correo o nombre de usuario no contienen espacios inesperados.\n\nSi `AUTH_DB_DRY_RUN=true`, reiniciar la aplicación elimina al usuario creado. Si no lo está, confirma que Valkey contiene las claves.\n\nEl servicio espera un login con:\n\n```json\n{\n  "username": "demo",\n  "password": "change-me"\n}\n```\n\n## `401 Insufficient privileges`\n\nEl access token no contiene uno de los scopes requeridos por la ruta. Comprueba:\n\n- Que el usuario tenga el scope correcto en `roles`.\n- Que la ruta tenga `auth.enabled=true`.\n- Que el scope configurado coincida con el objeto declarado.\n- Que el token no haya expirado.\n- Que `SECRET_KEY` y `ALGORITHM` sean los mismos que al emitir el token.\n\n## El refresh token no funciona\n\nEl identificador almacenado puede haber cambiado al emitir una sesión nueva. Vuelve a iniciar sesión para obtener una pareja de tokens nueva.\n\nTambién verifica que el refresh token se envíe con `Authorization: Bearer`, no como access token.\n\n## La ruta devuelve campos vacíos o incorrectos\n\nRevisa el bloque `response`:\n\n- Los nombres deben coincidir con las columnas devueltas o con los aliases configurados en joins.\n- Los tipos deben ser compatibles con los valores PostgreSQL.\n- Los campos del cuerpo deben coincidir con nombres de columnas reales.\n- Con joins, el alias principal debe coincidir con el `alias` del objeto base.\n\n## Paginación inesperada\n\nLas rutas `GET` usan:\n\n- `limit=10` por defecto.\n- `offset=0` por defecto.\n- Máximo `limit=100`.\n\nEnvía ambos parámetros explícitamente si necesitas paginar:\n\n```text\nGET /api/users?limit=20&offset=40\n```\n\n## Comprobaciones rápidas\n\n```bash title="Terminal"\ncurl http://localhost:8000/openapi.json\ncurl http://localhost:8000/docs\ncurl http://localhost:8000/auth/me\n```\n\nSi el servidor inicia pero no aparecen las rutas dinámicas, revisa el arranque: `lifespan` lee `DEFINITION_PATH` y añade las rutas antes de servir solicitudes.\n',reference:'## Esquema YAML\n\n```yaml title="api.yml"\napi:\n  connections:\n    main-db:\n      dsn: "postgresql://user:password@localhost:5432/database"\n      driver: pg\n  routes:\n    get-user:\n      auth:\n        enabled: true\n        scopes:\n          - dynapi:read\n      route: /users\n      tags:\n        - users\n      method: get\n      database: main-db\n      object: users\n      alias: u\n      doc: Recupera usuarios con filtros opcionales\n      response:\n        user_id: int\n        username: str\n      query:\n        - field: username\n          type: str\n          mandatory: false\n          op: like\n```\n\n## Campos de una ruta\n\n| Campo | Obligatorio | Valores |\n| --- | --- | --- |\n| `route` | Sí | Ruta bajo `/api`, por ejemplo `/users` |\n| `method` | Sí | `get`, `post`, `put`, `delete` |\n| `database` | Sí | Nombre existente en `api.connections` |\n| `object` | Sí | Tabla o vista PostgreSQL |\n| `alias` | No | Alias SQL, muy útil con joins |\n| `tags` | No | Lista usada por OpenAPI |\n| `doc` | No | Descripción de la operación |\n| `auth.enabled` | No | `true` o `false`, por defecto `false` |\n| `auth.scopes` | No | Scopes requeridos |\n| `response` | No | Campos devueltos y sus tipos |\n| `body` | No | Campos admitidos por `POST` y `PUT` |\n| `query` | No | Filtros disponibles |\n| `join` | No | Joins para rutas `GET` |\n\n## Tipos admitidos\n\n| Valor YAML | Tipo Pydantic |\n| --- | --- |\n| `str` | `str` |\n| `int` | `int` |\n| `float` | `float` |\n| `bool` | `bool` |\n| `date` | `datetime` |\n\nLos campos creados automáticamente son opcionales dentro del modelo Pydantic. Usa `extra="forbid"` para rechazar campos no declarados en el cuerpo o en la respuesta.\n\n## Filtros de consulta\n\n```yaml\nquery:\n  - field: role\n    type: str\n    mandatory: true\n    op: eq\n  - field: username\n    type: str\n    mandatory: false\n    op: like\n```\n\n| Operador | SQL generado |\n| --- | --- |\n| `eq` | `=` |\n| `ne` | `!=` |\n| `lt` | `<` |\n| `le` | `<=` |\n| `gt` | `>` |\n| `ge` | `>=` |\n| `like` | `LIKE` y rodea el valor con `%` |\n| `in` | `= ANY(...)`, espera una lista separada por comas |\n\nLos filtros se combinan con `AND`.\n\n## Parámetros GET comunes\n\nLas rutas `GET` con una respuesta declarada añaden automáticamente:\n\n| Parámetro | Tipo | Predeterminado | Restricción |\n| --- | --- | --- | --- |\n| `order_by` | Campo de respuesta | Ninguno | Debe coincidir con un campo declarado |\n| `order_direction` | `ASC` o `DESC` | `ASC` | Enumeración |\n| `limit` | entero | `10` | Entre 1 y 100 |\n| `offset` | entero | `0` | Mayor o igual que 0 |\n\nEjemplo:\n\n```text\nGET /api/users?username=a&limit=20&offset=20&order_by=username&order_direction=DESC\n```\n\n## Joins\n\n```yaml\njoin:\n  - table: addresses\n    alias: addr\n    from_field: user_id\n    to_field: user_id\n    type: inner\n    fields:\n      country: addr_country\n      city: addr_city\n```\n\n`type` admite `inner`, `left`, `right` y `full`. `fields` asigna el nombre de una columna relacionada a su nombre de salida.\n\n## API\n\nLas siguientes rutas se despliegan siempre:\n\n| Método | Ruta | Acceso | Descripción |\n| --- | --- | --- | --- |\n| `POST` | `/auth/signup` | Público | Registrar usuario |\n| `POST` | `/auth/signin` | Público | Obtener access y refresh token |\n| `POST` | `/auth/refresh` | Bearer refresh token | Renovar tokens |\n| `GET` | `/auth/me` | Bearer | Consultar usuario actual |\n| `PATCH` | `/auth/me` | Bearer | Actualizar correo o contraseña |\n| `GET` | `/admin/status` | Scope `admin` | Comprobar estado |\n| `GET` | `/admin/userinfo?index=...` | Scope `admin` | Buscar usuario |\n| `PATCH` | `/admin/userinfo?index=...` | Scope `admin` | Actualizar usuario |\n| `DELETE` | `/admin/userinfo?index=...` | Scope `admin` | Eliminar usuario |\n'},portalPath:"../../",projectLinks:[{id:"devdash",name:"DevDash",description:"Entorno de desarrollo integrado para terminales basado en tmux y fzf",category:"Herramientas",icon:"activity",version:"1.0.0",versions:["1.0.0"],latestPath:"devdash/",repositoryUrl:"https://github.com/DavidGomez-coder/devdash"},{id:"electrolab",name:"ElectroLab (WIP)",description:"Simulación de circuitos electrónicos y análisis de nodos",category:"Ingeniería",icon:"activity",version:"0.1.0",versions:["0.1.0"],latestPath:"electrolab/"},{id:"secure-api",name:"Secure API",description:"Generación atomatica de APIs CRUD sobre bases de datos relacionales.",category:"Backend",icon:"shield",version:"0.1.0",versions:["0.1.0"],latestPath:"secure-api/",repositoryUrl:"https://github.com/DavidGomez-coder/secure-api"}]});
