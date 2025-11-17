import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

export interface MedicamentoDialogData {
  medicamento?: { nomeComercial: string; nomeGenerico: string };
  isEdit?: boolean;
}

@Component({
  selector: 'app-medicamento-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './medicamento-dialog.component.html',
  styleUrls: ['./medicamento-dialog.component.css']
})
export class MedicamentoDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<MedicamentoDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: MedicamentoDialogData
  ) {
    // Inicializa o form **dentro do constructor**
    this.form = this.fb.group({
      nomeComercial: [data?.medicamento?.nomeComercial || '', [Validators.required, Validators.maxLength(255)]],
      nomeGenerico: [data?.medicamento?.nomeGenerico || '', [Validators.required, Validators.maxLength(255)]]
    });
  }

  onCancel() {
    this.dialogRef.close(null);
  }

  onSave() {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // mostra os erros
      return;
    }
    this.dialogRef.close(this.form.value);
  }
}
