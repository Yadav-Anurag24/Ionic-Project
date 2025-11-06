import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('../pages/dashboard/dashboard.page').then((m) => m.DashboardPage),
      },
      {
        path: 'workouts',
        loadComponent: () => import('../pages/workouts/workouts.page').then((m) => m.WorkoutsPage),
      },
      {
        path: 'workouts/timer/:id',
        loadComponent: () => import('../pages/workouts/timer.page').then((m) => m.WorkoutTimerPage),
      },
      {
        path: 'diet',
        loadComponent: () => import('../pages/diet/diet.page').then((m) => m.DietPage),
      },
      {
        path: 'settings',
        loadComponent: () => import('../pages/settings/settings.page').then((m) => m.SettingsPage),
      },
      {
        path: '',
        redirectTo: '/tabs/dashboard',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/tab1',
    pathMatch: 'full',
  },
];
