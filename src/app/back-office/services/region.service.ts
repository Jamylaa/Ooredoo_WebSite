import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Region } from '../../models/region';

@Injectable({
  providedIn: 'root'
})
export class RegionService {
  private apiUrl = 'http://localhost:8061/api/regions';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }
  // Liste de toutes les régions
  getAllRegions(): Observable<Region[]> {
    return this.http.get<Region[]>(`${this.apiUrl}/getAllRegions`, { headers: this.getAuthHeaders() });
  }

  //  Récupérer les régions par chef
  getByChef(idUser: number): Observable<Region[]> {
    return this.http.get<Region[]>(`${this.apiUrl}/GetBychef/${idUser}` ,{ headers: this.getAuthHeaders() });}

  //  Créer une région
  createRegion(region: Region): Observable<Region> {
    return this.http.post<Region>(`${this.apiUrl}/createRegion`, region, { headers: this.getAuthHeaders() });
  }
  //Modifier une région
  updateRegion(idRegion: number, region: Region): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${idRegion}`, region , { headers: this.getAuthHeaders() });}

  // Supprimer une région
  deleteRegion(idRegion: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${idRegion}`, { headers: this.getAuthHeaders() }); }

  // Affecter un chef à une région
  assignChefToRegion(idRegion: number, idUser: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${idRegion}/assignChef/${idUser}`, {}, { headers: this.getAuthHeaders(), responseType: 'text' as 'json' });
  }

  //Supprimer le chef d'une région
  removeChefFromRegion(idRegion: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${idRegion}/removeChef`, { headers: this.getAuthHeaders(), responseType: 'text' as 'json' });
  }
}