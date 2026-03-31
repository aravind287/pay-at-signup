import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'join-us',
    loadComponent: () => import('./join-us/join-us.component').then(m => m.JoinUsComponent),
  },
  {
    path: 'settings/company/profile',
    loadComponent: () => import('./company-profile/company-profile.component').then(m => m.CompanyProfileComponent),
  },
  { path: '', redirectTo: 'join-us', pathMatch: 'full' },
];
