import { Routes } from '@angular/router';
import { Login } from './login/login';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ListaMedicamentosComponent } from './medicamentos/lista-medicamentos/lista-medicamentos.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' }, // rota padrão
  { path: 'login', component: Login },                  // rota do login
  { path: 'dashboard', component: DashboardComponent }, // rota após login
  { path: 'medicamentos', component: ListaMedicamentosComponent },
  { path: '**', redirectTo: 'login' }                  // rota coringa
];