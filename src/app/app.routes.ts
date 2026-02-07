import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './services/auth.service';
import { Home } from './Features/home/home';
import { Login } from './Features/login/login';

export const routes: Routes = [
    { 
        path: '', 
        redirectTo: 'login',
        pathMatch: 'full'
    },
    { 
        path: 'login', 
        component: Login,
        canActivate: [() => {
            const authService = inject(AuthService);
            return authService.isLoggedIn() ? ['/home'] : true;
        }]
    },
    { 
        path: 'home', 
        component: Home,
        canActivate: [() => {
            const authService = inject(AuthService);
            return authService.isLoggedIn() ? true : ['/login'];
        }]
    },
    { 
        path: 'dashboard', 
        loadComponent: () => import('./Features/dashboard/dashboard').then(m => m.Dashboard),
        canActivate: [() => {
            const authService = inject(AuthService);
            return authService.isLoggedIn() ? true : ['/login'];
        }]
    },
    { 
        path: 'ops-dashboard', 
        loadComponent: () => import('./Features/ops-dashboard/ops-dashboard').then(m => m.OpsDashboard),
        canActivate: [() => {
            const authService = inject(AuthService);
            return authService.isLoggedIn() ? true : ['/login'];
        }]
    },
    // Sales routes
    { 
        path: 'sales/search-shipped-orders', 
        loadComponent: () => import('./Features/sales/search-shipped-orders/search-shipped-orders').then(m => m.SearchShippedOrders),
        canActivate: [() => {
            const authService = inject(AuthService);
            return authService.isLoggedIn() ? true : ['/login'];
        }]
    },
    { 
        path: 'sales/search-invoiced-orders', 
        loadComponent: () => import('./Features/sales/search-invoiced-orders/search-invoiced-orders').then(m => m.SearchInvoicedOrders),
        canActivate: [() => {
            const authService = inject(AuthService);
            return authService.isLoggedIn() ? true : ['/login'];
        }]
    },
    // Users routes
    { 
        path: 'users/search-users', 
        loadComponent: () => import('./Features/users/search-users/search-users').then(m => m.SearchUsers),
        canActivate: [() => {
            const authService = inject(AuthService);
            return authService.isLoggedIn() ? true : ['/login'];
        }]
    },
    { 
        path: 'users/create-users', 
        loadComponent: () => import('./Features/users/create-users/create-users').then(m => m.CreateUsers),
        canActivate: [() => {
            const authService = inject(AuthService);
            return authService.isLoggedIn() ? true : ['/login'];
        }]
    },
    // Inventory routes
    { 
        path: 'inventory/search-inventory', 
        loadComponent: () => import('./Features/inventory/search-inventory/search-inventory').then(m => m.SearchInventory),
        canActivate: [() => {
            const authService = inject(AuthService);
            return authService.isLoggedIn() ? true : ['/login'];
        }]
    },
    // Legacy routes for backward compatibility
    { 
        path: 'inventory', 
        loadComponent: () => import('./Features/inventory/inventory').then(m => m.Inventory),
        canActivate: [() => {
            const authService = inject(AuthService);
            return authService.isLoggedIn() ? true : ['/login'];
        }]
    },
    { 
        path: 'sales', 
        loadComponent: () => import('./Features/sales/sales').then(m => m.Sales),
        canActivate: [() => {
            const authService = inject(AuthService);
            return authService.isLoggedIn() ? true : ['/login'];
        }]
    },
    { 
        path: 'users', 
        loadComponent: () => import('./Features/users/users').then(m => m.Users),
        canActivate: [() => {
            const authService = inject(AuthService);
            return authService.isLoggedIn() ? true : ['/login'];
        }]
    },
    { path: '**', redirectTo: 'login' },
];
