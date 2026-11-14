import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';
import { NotFoundPage } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: HomePage, pathMatch: 'full' },
  { path: '404', component: NotFoundPage },
  { path: '**', component: NotFoundPage },
];
