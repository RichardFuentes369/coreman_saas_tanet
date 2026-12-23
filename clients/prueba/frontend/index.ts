import type { Routes } from '@angular/router';
import { PqrComponent } from './pages/pqr/pqr.component';

/**
 * Frontend exclusivo del cliente prueba.
 *
 * Los componentes pueden importar del core (@core/*, @mod/*, @component/*),
 * pero el core nunca importa desde esta carpeta.
 */
export const CLIENT_ROUTES: Routes = [
  {
    path: '',
    title: 'PQR',
    component: PqrComponent,
  },
];

export const CLIENT_MENU: any[] = [
  { label: 'PQR', path: '/home/pqr' },
];
