import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

const here = path.dirname(fileURLToPath(import.meta.url));
export const nestRoot = path.resolve(here, '..', '..');
export const repoRoot = path.resolve(nestRoot, '..');

export const DB_NAME_PATTERN = /^[a-z][a-z0-9_]{2,39}$/;

/** Carga `.env` o el archivo indicado por ENV_FILE. */
export function loadEnvironment() {
  const file = process.env.ENV_FILE
    ? path.resolve(process.cwd(), process.env.ENV_FILE)
    : path.resolve(process.cwd(), '.env');

  if (fs.existsSync(file)) {
    dotenv.config({ path: file, quiet: true });
  }

  return file;
}

export function assertDbName(name) {
  if (!DB_NAME_PATTERN.test(name)) {
    throw new Error(
      `Nombre de BD inválido: "${name}". Usa minúsculas, números y guion bajo (3-40 caracteres, empieza por letra).`,
    );
  }
}

function connectionConfig(database) {
  return {
    host: process.env.DATABASEHOST ?? 'localhost',
    port: Number(process.env.DATABASEPORT ?? 3306),
    user: process.env.DATABASEUSERNAME ?? 'root',
    password: process.env.DATABASEPASSWORD ?? '',
    database,
    multipleStatements: true,
  };
}

export async function openConnection(database) {
  return mysql.createConnection(connectionConfig(database));
}

async function applyMigrations(connection) {
  const migrationsDir = path.join(nestRoot, 'data', 'migrations');

  await connection.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name varchar(255) NOT NULL,
      applied_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (name)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci
  `);

  if (!fs.existsSync(migrationsDir)) return 0;

  const files = fs
    .readdirSync(migrationsDir)
    .filter((file) => file.endsWith('.sql'))
    .sort();

  let applied = 0;

  for (const file of files) {
    const [rows] = await connection.execute(
      'SELECT 1 FROM schema_migrations WHERE name = ? LIMIT 1',
      [file],
    );
    if (rows.length > 0) continue;

    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
    await connection.query(sql);
    await connection.execute(
      'INSERT INTO schema_migrations (name) VALUES (?)',
      [file],
    );
    applied += 1;
  }

  return applied;
}

/**
 * Crea una base de datos nueva con esquema, datos base y migraciones.
 * `esqueleto.sql` hace DROP DATABASE, por eso se protege una BD con datos.
 */
export async function createDatabase({ name, seed = true, force = false }) {
  assertDbName(name);

  const connection = await openConnection();
  let created = false;

  try {
    const [tables] = await connection.execute(
      `SELECT COUNT(*) AS total FROM information_schema.tables WHERE table_schema = ?`,
      [name],
    );

    if (tables[0].total > 0 && !force) {
      throw new Error(
        `La BD "${name}" ya tiene ${tables[0].total} tablas. Usa --force si quieres reemplazarla (BORRA los datos).`,
      );
    }

    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${name}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci`,
    );
    created = true;

    const schema = fs
      .readFileSync(path.join(nestRoot, 'data', 'esqueleto.sql'), 'utf8')
      .replaceAll('`coreman`', `\`${name}\``);
    await connection.query(schema);

    await connection.query(`USE \`${name}\``);

    if (seed) {
      const seedSql = fs.readFileSync(
        path.join(nestRoot, 'data', 'tuplas.sql'),
        'utf8',
      );
      await connection.query(seedSql);
    }

    const migrations = await applyMigrations(connection);

    return { name, created, seeded: seed, migrations };
  } catch (error) {
    if (created && !force) {
      // La BD se creó pero falló algo después: no la borramos para no ocultar el error.
    }
    throw error;
  } finally {
    await connection.end();
  }
}

/** Aplica migraciones pendientes a una BD existente. */
export async function migrateDatabase(name) {
  assertDbName(name);
  const connection = await openConnection(name);

  try {
    await connection.query(`USE \`${name}\``);
    const applied = await applyMigrations(connection);
    return { name, applied };
  } finally {
    await connection.end();
  }
}
