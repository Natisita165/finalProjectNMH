import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { MovieListComponent } from './components/movie-list/movie-list.component';
import { MovieFormComponent } from './components/movie-form/movie-form.component';
import { AuthGuard } from './guards/auth.guard';

export const appRoutes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', component: MovieListComponent, canActivate: [AuthGuard] },
  { path: 'movie/new', component: MovieFormComponent, canActivate: [AuthGuard] },
  { path: 'movie/:id', component: MovieFormComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];