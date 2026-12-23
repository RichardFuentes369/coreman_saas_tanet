import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { ClientService } from '@core/client.service';

/**
 * Solo permite la ruta si el despliegue actual es del cliente indicado
 * en `data.client` de la ruta.
 */
export const clientGuard: CanActivateFn = async (route) => {
  const client = route.routeConfig?.data?.['client'] as string | undefined;

  if (!client) return true;

  const clientService = inject(ClientService);
  const router = inject(Router);

  const allowed = await clientService.isClient(client);

  return allowed ? true : router.createUrlTree(['/home/inicio']);
};
