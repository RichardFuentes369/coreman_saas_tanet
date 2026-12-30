import type { Routes } from '@angular/router';

export interface ClientExtension {
  CLIENT_ROUTES?: Routes;
  CLIENT_MENU?: any[];
}

/**
 * Registro de clientes del frontend.
 *
 * El script `npm run client:new` añade una entrada aquí. El core consume este
 * registro sin conocer los nombres de los clientes.
 */
const registry: Record<string, () => Promise<ClientExtension>> = {
  // CLIENT_ENTRIES
  pepsi: () => import('@clients/pepsi/frontend/index'),
  cocacola: () => import('@clients/cocacola/frontend/index'),
  default: () => import('@clients/default/frontend/index'),
};

export function getClientLoader(name: string | null | undefined) {
  if (!name) return undefined;
  return registry[name];
}
