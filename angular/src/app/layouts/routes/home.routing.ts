import { Routes } from '@angular/router';

import { indexGuard } from '@guard/roles/index/index.guard';

import { MainIndexComponent } from '@mod/main/index/pages/index/index.component'
import { MainLoginComponent } from '@mod/main/index/pages/login/login.component'

import { clientGuard } from '@guard/roles/client/client.guard';
import { getClientLoader } from '../../clients/registry';

export const HomeLayoutRoutes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    path: 'inicio',
    title: 'Inicio',
    component: MainIndexComponent,
    canActivate: [
      indexGuard
    ]
  },
  {
    path: 'ingreso',
    title: 'Ingreso',
    component: MainLoginComponent,
    canActivate: [
      indexGuard
    ]
  },
  // Página del cliente prueba. El componente vive en clients/prueba/frontend.
  {
    path: 'pqr',
    title: 'PQR',
    data: { client: 'prueba' },
    canActivate: [indexGuard, clientGuard],
    loadChildren: () =>
      getClientLoader('prueba')?.().then((ext) => ext.CLIENT_ROUTES ?? []) ??
      Promise.resolve([]),
  }
];
