import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  { path: '', redirectTo: 'nova', pathMatch: 'full' },
  {
    path: 'nova',
    loadComponent: () => import('./admin-page/admin-page.component').then((m) => m.AdminPageComponent),
    data: { breadcrumb: 'Nova recepta' }
  }
];
