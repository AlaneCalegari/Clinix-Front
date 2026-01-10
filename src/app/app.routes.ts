import { Routes } from '@angular/router';
import { Login } from './login/login';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ListaMedicamentosComponent } from './medicamentos/lista-medicamentos/lista-medicamentos.component';
import { ListaUsersComponent } from './users/lista-users/lista-users.component';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';
import { AuthGuard } from './auth/auth.guard';

export const routes: Routes = [

  { path: 'login', component: Login },

  {
    path: '',
    component: DashboardLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'medicamentos', component: ListaMedicamentosComponent },
      { path: 'users', component: ListaUsersComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  { path: '**', redirectTo: 'login' }
];
