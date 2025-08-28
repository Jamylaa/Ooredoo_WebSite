import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Forfait } from '../models/forfait';

@Injectable({
  providedIn: 'root'
})
export class ShopOoredooService {
  private apiUrl = 'http://localhost:8062/api/forfaits';

  constructor(private http: HttpClient) {}

  getForfaits(): Observable<Forfait[]> {
    return this.http.get<Forfait[]>(`${this.apiUrl}/getAll`);
  }

  getForfait(idForfait: number): Observable<Forfait> {
    return this.http.get<Forfait>(`${this.apiUrl}/getOne/${idForfait}`);
  }

  addForfait(forfait: Forfait): Observable<Forfait> {
    return this.http.post<Forfait>(`${this.apiUrl}/createForfait`, forfait);
  }

  updateForfait(idForfait: number, forfait: Forfait): Observable<Forfait> {
    return this.http.put<Forfait>(`${this.apiUrl}/updateForfait/${idForfait}`, forfait);
  }

  deleteForfait(idForfait: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/deleteForfait/${idForfait}`);
  }
}
