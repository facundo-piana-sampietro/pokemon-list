import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'list',
        loadComponent: () => import('./pages/pokemon-list/pokemon-list.component')
    },
    {
        path: '**',
        redirectTo: 'list'
    }
];
