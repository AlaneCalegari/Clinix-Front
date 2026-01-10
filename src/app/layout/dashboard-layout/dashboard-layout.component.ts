import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AuthService } from '../../auth/auth';

// 👇 IMPORTS DO ANGULAR MATERIAL
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatListModule } from '@angular/material/list';


@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.css'],
  imports: [
    CommonModule,
    RouterOutlet,        // ✅ router-outlet
    RouterModule,
    MatListModule,
    MatSidenavModule,    // ✅ mat-sidenav
    MatToolbarModule,    // ✅ mat-toolbar
    MatIconModule,       // ✅ mat-icon
    MatButtonModule      // ✅ mat-button
  ]
})
export class DashboardLayoutComponent {

  // 👇 CONTROLA ABRIR / FECHAR O MENU
  isMenuOpen = true;
  userName = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    // 👇 pega o nome/email do usuário logado
    this.userName = this.authService.getUserName();
  }

  // 👇 BOTÃO DO MENU (ícone ☰)
  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
