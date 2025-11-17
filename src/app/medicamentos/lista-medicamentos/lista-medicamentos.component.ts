import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { Medicamento } from '../medicamento.model';
import { MedicamentoService } from '../medicamento.service';
import { MedicamentoDialogComponent } from '../medicamento-dialog/medicamento-dialog.component';
import { MedicamentoDetailsDialogComponent } from '../modais/medicamento-details-dialog/medicamento-details-dialog';
import { ConfirmDeleteDialogComponent } from '../modais/confirm-delete-dialog/confirm-delete-dialog';

@Component({
  selector: 'app-lista-medicamentos',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './lista-medicamentos.component.html',
  styleUrls: ['./lista-medicamentos.component.css']
})
export class ListaMedicamentosComponent implements OnInit {
  medicamentos: Medicamento[] = [];
  displayedColumns = ['nomeComercial', 'acoes'];
  isLoading = false; // para controle de loading se quiser

  constructor(
    private medicamentoService: MedicamentoService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.listarMedicamentos();
  }

  listarMedicamentos(): void {
    this.isLoading = true;
    this.medicamentoService.listar().subscribe({
      next: (res: Medicamento[]) => {
        this.medicamentos = res;
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Erro ao listar medicamentos:', err);
        this.isLoading = false;
      }
    });
  }

  verDetalhes(med: Medicamento) {
    this.dialog.open(MedicamentoDetailsDialogComponent, {
      width: '400px',
      data: med
    });
  }

  editar(med: Medicamento) {
    const dialogRef = this.dialog.open(MedicamentoDialogComponent, {
      width: '400px',
      data: { medicamento: med, isEdit: true }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // Atualiza via API
        if (med.id != null) {
          this.medicamentoService.atualizar({ ...med, ...result }).subscribe({
            next: () => this.listarMedicamentos(),
            error: err => console.error('Erro ao atualizar:', err)
          });
        }
      }
    });
  }

  deletar(med: Medicamento) {
    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, {
      width: '300px',
      data: med
    });

    dialogRef.afterClosed().subscribe(confirm => {
      if (confirm && med.id != null) {
        this.medicamentoService.deletar(med.id).subscribe({
          next: () => this.listarMedicamentos(),
          error: err => console.error('Erro ao deletar:', err)
        });
      }
    });
  }

  cadastrarNovo() {
    const dialogRef = this.dialog.open(MedicamentoDialogComponent, {
      width: '400px',
      data: { isEdit: false }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.medicamentoService.cadastrar(result).subscribe({
          next: () => this.listarMedicamentos(),
          error: err => console.error('Erro ao cadastrar:', err)
        });
      }
    });
  }
}
