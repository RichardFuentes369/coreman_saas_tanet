import { Type } from '@nestjs/common';

const CLIENT_NAME_PATTERN = /^[a-z][a-z0-9-]{1,30}$/;

/**
 * Carga el módulo del cliente indicado por `CLIENT_NAME`.
 *
 * El código del cliente vive en `clients/<nombre>/backend/` y se compila
 * junto con el core. El módulo debe exportar `ClientModule`.
 *
 * Sin `CLIENT_NAME`, la app arranca solo con el core.
 */
export function loadClientModules(): Type<unknown>[] {
  const clientName = process.env.CLIENT_NAME?.trim();

  if (!clientName) return [];

  if (!CLIENT_NAME_PATTERN.test(clientName)) {
    throw new Error(
      `[clients] CLIENT_NAME inválido: "${clientName}". Usa minúsculas, números y guiones.`,
    );
  }

  let loaded: { ClientModule?: Type<unknown>; default?: Type<unknown> };

  try {
    // Compilado: dist/nest/src/clients/loader.js -> dist/clients/<name>/backend/...
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    loaded = require(`../../../clients/${clientName}/backend/${clientName}.module`);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(
      `[clients] No se pudo cargar el cliente "${clientName}". ` +
        `Verifica clients/${clientName}/backend/${clientName}.module.ts ` +
        `y que hayas recompilado. Detalle: ${detail}`,
    );
  }

  const clientModule = loaded.ClientModule ?? loaded.default;
  if (!clientModule) {
    throw new Error(
      `[clients] El cliente "${clientName}" no exporta ClientModule.`,
    );
  }

  return [clientModule];
}
