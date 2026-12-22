import type { Routes } from "@angular/router";

export const SYSTEM_ADMIN_ROUTES : Routes = [
    {
        path : '',
        redirectTo : 'user-management',
        pathMatch : 'full'
    },
    {
        path : 'audit-log',
        loadComponent : () => import('./audit-log/audit-log').then(m => m.AuditLog)
    },
    {
        path : 'role-permission',
        loadComponent : ()=> import('./role-permission/role-permission').then(m => m.RolePermission)
    },
    {
        path : 'setting',
        loadComponent : ()=> import('./setting/setting').then(m => m.Setting)
    },
    {
        path : 'user-management',
        loadComponent : ()=> import('./users/users').then(m => m.Users)
    }
]