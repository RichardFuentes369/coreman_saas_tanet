import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

import { createDatabase, loadEnvironment } from './lib/db.mjs';

loadEnvironment();

const args = process.argv.slice(2);
const force = args.includes('--force');
const seed = !args.includes('--no-seed');
let name = args.find((arg) => !arg.startsWith('-'));

if (!name) {
  const rl = createInterface({ input, output });
  name = (await rl.question('¿Qué base de datos quieres crear? ')).trim();
  rl.close();
}

if (!name) {
  console.error('No se indicó el nombre de la base de datos.');
  process.exit(1);
}

try {
  const result = await createDatabase({ name, seed, force });
  console.log(`[db:create] BD "${result.name}" lista.`);
  console.log(`  esquema:     ${result.created ? 'creado' : 'ya existía'}`);
  console.log(`  datos base:  ${result.seeded ? 'cargados' : 'omitidos'}`);
  console.log(`  migraciones: ${result.migrations} aplicadas`);
} catch (error) {
  console.error(`[db:create] Error: ${error instanceof Error ? error.message : error}`);
  process.exitCode = 1;
}
