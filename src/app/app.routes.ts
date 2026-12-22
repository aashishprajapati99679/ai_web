
import { Routes } from '@angular/router';
import { authGuard } from './module/auth/guards/auth.guard';

export const routes: Routes = [

  // Default route
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./module/home/home').then(m => m.Home)
  },
//Authentication Reoutes
  {
    path : 'auth',
    loadChildren : () => import('./module/auth/auth.routes').then(m => m.AUTH_ROUTES)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./module/dashboard/dashboard').then(m => m.Dashboard)
  },
  {
    path: 'change-password',
    canActivate: [authGuard],
    data: { mode: 'change' },
    loadComponent: () => import('./module/auth/pages/reset-password/reset-password').then(m => m.ResetPassword)
  },
  {
    path : 'system-admin',
    canActivate: [authGuard],
    loadChildren : () => import('./module/systemAdmin/systemAdmin.routes').then( m => m.SYSTEM_ADMIN_ROUTES)
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then(m => m.NotFound)
  }
];
