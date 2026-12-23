import * as dotenvModule from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

const dotenv = ((dotenvModule as any).default ?? dotenvModule) as typeof dotenvModule;

let envLoaded = false;

/**
 * Carga el archivo de entorno antes de que Nest lea `process.env`.
 *
 * Prioridad:
 * 1. ENV_FILE (absoluta o relativa al cwd) —ej. `.env.jarrys`.
 * 2. `.env` del cwd.
 * 3. `.env` junto al compilado o en directorios padre.
 */
function resolveEnvFile(): string | undefined {
  const explicit = process.env.ENV_FILE?.trim();
  if (explicit) {
    const resolved = path.isAbsolute(explicit)
      ? explicit
      : path.resolve(process.cwd(), explicit);

    if (!fs.existsSync(resolved)) {
      throw new Error(`[config] ENV_FILE no existe: ${resolved}`);
    }
    return resolved;
  }

  const candidates = [path.resolve(process.cwd(), '.env')];
  candidates.push(
    path.resolve(__dirname, '.env'),
    path.resolve(__dirname, '..', '.env'),
    path.resolve(__dirname, '..', '..', '.env'),
    path.resolve(__dirname, '..', '..', '..', '.env'),
    path.resolve(__dirname, '..', '..', '..', '..', '.env'),
  );

  return candidates.find((candidate) => fs.existsSync(candidate));
}

export function loadEnv(): void {
  if (envLoaded) return;
  envLoaded = true;

  const envFile = resolveEnvFile();
  if (!envFile) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('[config] Falta .env y no se definió ENV_FILE');
    }
    return;
  }

  dotenv.config({ path: envFile });
}
