import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const nestRoot = path.resolve(here, '..');
const repoRoot = path.resolve(nestRoot, '..');

function ensureLink(link, target) {
  if (!fs.existsSync(target)) {
    console.warn(`[links] No existe ${target}; ejecuta npm install primero.`);
    return;
  }

  try {
    if (fs.existsSync(link) || fs.lstatSync(link).isSymbolicLink()) {
      if (fs.readlinkSync(link) === target) return;
      fs.unlinkSync(link);
    }
    fs.symlinkSync(target, link, 'dir');
    console.log(`[links] ${path.relative(repoRoot, link)} -> ${path.relative(repoRoot, target)}`);
  } catch (error) {
    console.warn('[links] No se pudo crear el enlace:', error instanceof Error ? error.message : error);
  }
}

// Los archivos de clientes fuera de nest/angular necesitan ver ambos node_modules.
ensureLink(path.join(repoRoot, 'node_modules'), path.join(nestRoot, 'node_modules'));
ensureLink(
  path.join(repoRoot, 'clients', 'node_modules'),
  path.join(repoRoot, 'angular', 'node_modules'),
);
