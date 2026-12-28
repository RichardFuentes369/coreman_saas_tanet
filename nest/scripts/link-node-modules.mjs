import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const nestRoot = path.resolve(here, '..');
const repoRoot = path.resolve(nestRoot, '..');

function isSymlink(filePath) {
  try {
    return fs.lstatSync(filePath).isSymbolicLink();
  } catch {
    return false;
  }
}

/** Crea `link -> target` solo si no existe o es un symlink distinto. */
function ensureLink(link, target) {
  if (!fs.existsSync(target)) {
    console.warn(`[links] No existe ${target}; ejecuta npm install primero.`);
    return;
  }

  if (isSymlink(link)) {
    if (fs.readlinkSync(link) === target) {
      console.log(`[links] ya enlazado: ${path.relative(repoRoot, link)}`);
      return;
    }
    fs.unlinkSync(link);
  } else if (fs.existsSync(link)) {
    console.warn(
      `[links] ${path.relative(repoRoot, link)} existe y no es symlink; no se toca.`,
    );
    return;
  }

  fs.symlinkSync(target, link, 'dir');
  console.log(
    `[links] ${path.relative(repoRoot, link)} -> ${path.relative(repoRoot, target)}`,
  );
}

// Los archivos de clientes fuera de nest/angular necesitan ver ambos node_modules.
ensureLink(path.join(repoRoot, 'node_modules'), path.join(nestRoot, 'node_modules'));
ensureLink(
  path.join(repoRoot, 'clients', 'node_modules'),
  path.join(repoRoot, 'angular', 'node_modules'),
);
