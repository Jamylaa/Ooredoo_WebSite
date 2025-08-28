import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pos } from '../../models/pos';

@Injectable({
  providedIn: 'root',
})
export class PosService {
  private apiUrl = 'http://localhost:8061/api/pos';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  getPos(): Observable<Pos[]> {
    return this.http.get<Pos[]>(`${this.apiUrl}/pos`, {
      headers: this.getAuthHeaders(),
    });
  }

  getAllPos(): Observable<Pos[]> {
    return this.http.get<Pos[]>(`${this.apiUrl}`, {
      headers: this.getAuthHeaders(),
    });
  }

  getPosBySecteur(name: string): Observable<Pos[]> {
    return this.http.get<Pos[]>(`${this.apiUrl}/by-secteur/${name}`, {
      headers: this.getAuthHeaders(),
    });
  }

  getPosBySecteur_IdSecteur(idSecteur: number): Observable<Pos[]> {
    return this.http.get<Pos[]>(`${this.apiUrl}/byidsecteur/${idSecteur}`, {
      headers: this.getAuthHeaders(),
    });
  }

  getByChef(idUser: number): Observable<Pos[]> {
    return this.http.get<Pos[]>(`${this.apiUrl}/by-chef/${idUser}`, {
      headers: this.getAuthHeaders(),
    });
  }

  createPoS(pos: Pos): Observable<Pos> {
    return this.http.post<Pos>(`${this.apiUrl}/createPoS`, pos, {
      headers: this.getAuthHeaders(),
    });
  }

  updatePoS(idPoS: number, pos: Pos): Observable<Pos> {
    return this.http.put<Pos>(`${this.apiUrl}/${idPoS}`, pos, {
      headers: this.getAuthHeaders(),
    });
  }

  deletePoS(idPoS: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${idPoS}`, {
      headers: this.getAuthHeaders(),
    });
  }

  assignChefPoS(idPoS: number, idUser: number): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/${idPoS}/assign-chef/${idUser}`,
      {},
      { headers: this.getAuthHeaders(), responseType: 'text' as 'json' }
    );
  }

  removeChefPoS(idPoS: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${idPoS}/remove-chef`, {
      headers: this.getAuthHeaders(),
      responseType: 'text' as 'json',
    });
  }
}