import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private tokenKey = 'token';

  // ajuste a URL se seu backend for diferente
  private apiUrl = 'http://localhost:8080/auth';

  constructor(private http: HttpClient) {}

  // 🔐 Login
  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, {
      username,
      password
    }).pipe(
      tap(response => {
        // ajuste o nome se sua API retornar diferente
        localStorage.setItem(this.tokenKey, response.token);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // 🔓 Decodifica o JWT
  private parseJwt(token: string): any | null {
    try {
      const payload = token.split('.')[1];
      return JSON.parse(atob(payload));
    } catch {
      return null;
    }
  }

  // 👤 Retorna nome ou email do usuário logado
  getUserName(): string {
    const token = this.getToken();
    if (!token) return '';

    const payload = this.parseJwt(token);
    return payload.sub || payload.username || '';
  }
}
