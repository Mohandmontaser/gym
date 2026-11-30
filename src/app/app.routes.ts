import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'workout'
  },
  {
    path: 'workout',
    loadComponent: () => import('./pages/today/today.component').then(m => m.TodayComponent)
  },
  {
    path: 'today',
    redirectTo: 'workout'
  },
  {
    path: 'exercises',
    loadComponent: () => import('./pages/exercise-library/exercise-library.component').then(m => m.ExerciseLibraryComponent)
  },
  {
    path: 'library',
    redirectTo: 'exercises'
  },
  {
    path: 'exercise/:id',
    loadComponent: () => import('./pages/exercise-detail/exercise-detail.component').then(m => m.ExerciseDetailComponent)
  },
  {
    path: 'food',
    loadComponent: () => import('./pages/nutrition/nutrition.component').then(m => m.NutritionComponent)
  },
  {
    path: 'nutrition',
    redirectTo: 'food'
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings.component').then(m => m.SettingsComponent)
  },
  {
    path: '**',
    redirectTo: 'workout'
  }
];
