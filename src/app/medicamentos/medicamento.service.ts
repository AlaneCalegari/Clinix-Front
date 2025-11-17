import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Medicamento } from './medicamento.model';

@Injectable({
  providedIn: 'root'
})
export class MedicamentoService {

  private baseUrl = 'http://localhost:8080/medicamentos';

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  listar(): Observable<Medicamento[]> {
    return this.http.get<Medicamento[]>(this.baseUrl, { headers: this.getAuthHeaders() });
  }

  cadastrar(med: Medicamento): Observable<Medicamento> {
    return this.http.post<Medicamento>(this.baseUrl, med, { headers: this.getAuthHeaders() });
  }

  atualizar(med: Medicamento): Observable<Medicamento> {
    return this.http.put<Medicamento>(`${this.baseUrl}/${med.id}`, med, { headers: this.getAuthHeaders() });
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, { headers: this.getAuthHeaders() });
  }
}
