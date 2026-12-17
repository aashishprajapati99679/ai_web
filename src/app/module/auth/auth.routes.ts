import { Routes } from '@angular/router';
import { guestGuard } from './guards/guest.guard';

export const AUTH_ROUTES: Routes = [
    {
        path : 'login',
        canActivate : [guestGuard],
        loadComponent : () => import('./pages/login/login').then(m => m.Login)
    },
    {
        path : 'register',
        canActivate : [guestGuard],
        loadComponent : () => import('./pages/register/register').then(m => m.Register)
    },
    {
        path : 'forgot-password',
        canActivate : [guestGuard],
        loadComponent : () => import('./pages/forgot-password/forgot-password').then(m => m.ForgotPassword)
    },
    {
        path : 'reset-password',
        canActivate : [guestGuard],
        loadComponent : () => import('./pages/reset-password/reset-password').then(m =>m.ResetPassword)
    },
    {
        path : 'verify-email',
        loadComponent : () => import('./pages/verify-email/verify-email').then( m => m.VerifyEmail)
    },
    {
        path : '',
        redirectTo : 'login',
        pathMatch : 'full'
    }
]