import { Routes } from '@angular/router';
import { Dashboard } from '../app/dashboard/dashboard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  {
    path: 'child1',
    loadChildren: () => import('child-app1').then(m => m.ChildApp1Module)
  },
  {
    path: 'child2',
    loadChildren: () => import('child-app2').then(m => m.ChildApp2Module)
  }
];
