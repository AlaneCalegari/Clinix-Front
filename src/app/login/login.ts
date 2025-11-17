import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { HttpClientTestingModule } from '@angular/common/http/testing';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login implements OnInit {

  loginForm!: FormGroup;
  hidePassword: boolean = true;
  errorMessage: string = '';

  private apiUrl = 'http://localhost:8080/auth/login'; // substitua pela URL real da sua API

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;

      console.log('Formulário válido:', { username, password });

      // Chamada da API para validar usuário
      this.http.post<{ token: string }>(this.apiUrl, { username, password })
        .subscribe({
          next: (res) => {
            console.log('Login bem-sucedido:', res);

            // Salva token localmente (opcional)
            localStorage.setItem('token', res.token);

            // Redireciona para o dashboard
            this.router.navigate(['/dashboard']);
          },
          error: (err) => {
            console.error('Erro ao logar:', err);
            this.errorMessage = 'Usuário ou senha inválidos.';
          }
        });

    } else {
      console.log('Formulário inválido');
      this.errorMessage = 'Preencha todos os campos corretamente.';
    }
  }
}