import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

import { createDatabase, loadEnvironment, repoRoot, nestRoot } from './lib/db.mjs';

loadEnvironment();

const args = process.argv.slice(2);
const withDb = !args.includes('--no-db');
const forceDb = args.includes('--force');

let name = args.find((arg) => !arg.startsWith('-'));

if (!name) {
  const rl = createInterface({ input, output });
  name = (await rl.question('¿Qué nuevo cliente quieres crear? ')).trim();
  rl.close();
}

if (!name || !/^[a-z][a-z0-9-]{1,30}$/.test(name)) {
  console.error(
    `[client:new] Nombre inválido: "${name ?? ''}". Usa minúsculas, números y guiones (2-31 caracteres, empezando por letra).`,
  );
  process.exit(1);
}

const dbName = `core_${name.replace(/-/g, '_')}`;
const clientDir = path.join(repoRoot, 'clients', name);
const backendDir = path.join(clientDir, 'backend');
const frontendDir = path.join(clientDir, 'frontend');
const envFile = path.join(nestRoot, `.env.${name}`);

if (fs.existsSync(clientDir)) {
  console.error(`[client:new] El cliente "${name}" ya existe en ${path.relative(repoRoot, clientDir)}.`);
  process.exit(1);
}
if (fs.existsSync(envFile)) {
  console.error(`[client:new] Ya existe ${path.relative(repoRoot, envFile)}.`);
  process.exit(1);
}

const secret = () => crypto.randomBytes(48).toString('base64url');
const adminSecret = secret();
let userSecret = secret();
while (userSecret === adminSecret) userSecret = secret();

const envContent = `## Cliente: ${name}
## Generado por: npm run client:new
## Archivo privado: no lo subas al repositorio.

## SERVER
PORT = ${process.env.PORT ?? 3000}

## MODE
NODE_ENV=development

## CLIENTE
CLIENT_NAME=${name}

## JWT (secretos únicos de este cliente)
JWT_EXPIRATION_MS=3600000
JWT_SECRET_ADMIN=${adminSecret}
JWT_SECRET_USER=${userSecret}

## CORS
CORS_ORIGIN=${process.env.CORS_ORIGIN ?? 'http://localhost:4200'}

## BLOQUEO DE LOGIN
ADMIN_MAX_LOGIN_ATTEMPTS=3
ADMIN_LOCKOUT_MINUTES=10

## MYSQL
DATABASEHOST = ${process.env.DATABASEHOST ?? 'localhost'}
DATABASEPORT = ${process.env.DATABASEPORT ?? 3306}
DATABASEUSERNAME = ${process.env.DATABASEUSERNAME ?? 'root'}
DATABASEPASSWORD = ${process.env.DATABASEPASSWORD ?? ''}
DATABASENAME = ${dbName}
FALLBACK_LANG= ${process.env.FALLBACK_LANG ?? 'es'}
`;

const backendModule = `import { Module } from '@nestjs/common';

/**
 * Backend exclusivo del cliente ${name}.
 *
 * Importa módulos del core (@core/*, @module/*) y registra aquí solo lo suyo.
 * El core NUNCA importa desde este archivo.
 */
@Module({
  imports: [],
  controllers: [],
  providers: [],
})
export class ClientModule {}
`;

const frontendModule = `/**
 * Frontend exclusivo del cliente ${name}.
 *
 * Registra aquí rutas y tarjetas de menú propias. Los componentes pueden
 * importar del core (@core/*, @mod/*, @component/*), pero el core no importa
 * desde esta carpeta.
 */
export const CLIENT_ROUTES: any[] = [];
export const CLIENT_MENU: any[] = [];
`;

const manifest = {
  name,
  database: dbName,
  createdAt: new Date().toISOString(),
  envFile: path.relative(repoRoot, envFile),
  backend: path.relative(repoRoot, path.join(backendDir, `${name}.module.ts`)),
  frontend: path.relative(repoRoot, path.join(frontendDir, 'index.ts')),
  coreBackend: 'nest/src/core',
  coreFrontend: 'angular/src/app/mods',
};

const readme = `# Cliente ${name}

Este cliente hereda del core. Tiene backend y frontend propios, sin copiar código compartido.

## Estructura

| Ruta | Contenido |
| --- | --- |
| \`backend/${name}.module.ts\` | Módulo Nest del cliente. |
| \`frontend/index.ts\` | Rutas y menú que aporta el cliente. |
| \`../../nest/.env.${name}\` | Variables, BD y secretos. |
| \`client.json\` | Metadatos del cliente. |

## Base de datos

\`${dbName}\`

## Arrancar

\`\`\`bash
cd nest
ENV_FILE=.env.${name} npm run start:dev
\`\`\`

## Crear el administrador inicial

No hay credenciales por defecto:

\`\`\`bash
cd nest
ENV_FILE=.env.${name} ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD='clave-larga-y-unica' npm run admin:create
\`\`\`

## Reglas

1. El cliente importa del core; el core nunca importa del cliente.
2. Si una funcionalidad la piden 2 o más clientes, evalúa subirla al core con un flag.
3. Si es solo de ${name}, se queda en esta carpeta.
`;

fs.mkdirSync(backendDir, { recursive: true });
fs.mkdirSync(path.join(frontendDir, 'pages'), { recursive: true });

fs.writeFileSync(path.join(backendDir, `${name}.module.ts`), backendModule, 'utf8');
fs.writeFileSync(path.join(frontendDir, 'index.ts'), frontendModule, 'utf8');
fs.writeFileSync(path.join(frontendDir, 'pages', '.gitkeep'), '', 'utf8');
fs.writeFileSync(path.join(clientDir, 'client.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
fs.writeFileSync(path.join(clientDir, 'README.md'), readme, 'utf8');
fs.writeFileSync(envFile, envContent, { mode: 0o600 });
fs.chmodSync(envFile, 0o600);

// Registrar el frontend del cliente sin tocar código del core.
const registryFile = path.join(repoRoot, 'angular', 'src', 'app', 'clients', 'registry.ts');
if (fs.existsSync(registryFile)) {
  const registry = fs.readFileSync(registryFile, 'utf8');
  const marker = '  // CLIENT_ENTRIES';
  if (registry.includes(marker) && !registry.includes(`@clients/${name}/frontend/index`)) {
    fs.writeFileSync(
      registryFile,
      registry.replace(
        marker,
        `${marker}\n  ${name}: () => import('@clients/${name}/frontend/index'),`,
      ),
      'utf8',
    );
  }
}

console.log(`[client:new] Cliente "${name}" creado:`);
console.log(`  - ${path.relative(repoRoot, clientDir)}/backend/${name}.module.ts`);
console.log(`  - ${path.relative(repoRoot, clientDir)}/frontend/index.ts`);
console.log(`  - ${path.relative(repoRoot, envFile)}`);

if (!withDb) {
  console.log('[client:new] BD no creada. Usa npm run db:create -- ' + dbName);
  process.exit(0);
}

try {
  const result = await createDatabase({ name: dbName, force: forceDb });
  console.log(`[client:new] BD "${result.name}" creada con esquema, datos y ${result.migrations} migración(es).`);
} catch (error) {
  console.error(
    `[client:new] Cliente creado, pero falló la BD: ${error instanceof Error ? error.message : error}`,
  );
  process.exitCode = 1;
}
