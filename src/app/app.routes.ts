import { Routes } from '@angular/router';
import { CapacityPage } from './pages/capacity-page/capacity-page';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/capacity',
        pathMatch: 'full'
    },
    {
        path: 'capacity',
        loadComponent: () => CapacityPage,
    },
    {
        path: 'simulate',
        loadComponent: () => import('./pages/simulate-page/simulate-page').then(m => m.SimulatePage)
    }
];
