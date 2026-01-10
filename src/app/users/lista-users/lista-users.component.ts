import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';

import { UserService } from '../user.service';
import { User } from '../user.model';
import { UserDialogComponent } from '../user-dialog/user-dialog.component';
import { ConfirmDeleteDialogComponent } from '../confirm-delete-dialog/confirm-delete-dialog.component';

@Component({
  selector: 'app-lista-users',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './lista-users.component.html',
  styleUrls: ['./lista-users.component.css']
})
export class ListaUsersComponent implements OnInit {

  displayedColumns = ['id', 'nome', 'username', 'role', 'ativo', 'acoes'];
  users: User[] = [];

  constructor(
    private userService: UserService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.carregarUsers();
  }

  carregarUsers() {
    this.userService.listar().subscribe({
      next: (dados) => this.users = dados,
      error: () => console.error('Erro ao buscar usuários')
    });
  }

  novoUser() {
    const dialogRef = this.dialog.open(UserDialogComponent, {
      width: '400px',
      data: null
    });

    dialogRef.afterClosed().subscribe((resultado) => {
      if (resultado) this.carregarUsers();
    });
  }

  editarUser(user: User) {
    const dialogRef = this.dialog.open(UserDialogComponent, {
      width: '400px',
      data: user
    });

    dialogRef.afterClosed().subscribe((resultado) => {
      if (resultado) this.carregarUsers();
    });
  }

  excluirUser(user: User) {
    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, {
      width: '350px',
      data: { nome: user.nome }
    });

    dialogRef.afterClosed().subscribe((confirmou) => {
      if (confirmou) {
        this.userService.deletar(user.id!).subscribe(() => this.carregarUsers());
      }
    });
  }
}
