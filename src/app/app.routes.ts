import { Routes } from '@angular/router';
import { AuthGuard, LoginComponent } from '@core';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  {
    path: '',
    canActivate: [AuthGuard],
    children: [
      {
        path: '',
        component: HomeComponent
      }
    ]
  },
  {
    path: 'auth',
    component: LoginComponent
  }
];
