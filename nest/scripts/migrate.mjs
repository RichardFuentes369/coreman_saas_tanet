import { loadEnvironment, migrateDatabase } from './lib/db.mjs';

loadEnvironment();

const database = process.env.DATABASENAME;

if (!database) {
  console.error('[db:migrate] Falta DATABASENAME (revisa .env o ENV_FILE).');
  process.exit(1);
}

try {
  const result = await migrateDatabase(database);
  console.log(
    `[db:migrate] BD "${result.name}" al día. Aplicadas ahora: ${result.applied}.`,
  );
} catch (error) {
  console.error(`[db:migrate] Error: ${error instanceof Error ? error.message : error}`);
  process.exitCode = 1;
}
