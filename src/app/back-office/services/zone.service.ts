import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Zone } from '../../models/zone';

@Injectable({
  providedIn: 'root'
})
export class ZoneService {
  private apiUrl = 'http://localhost:8061/api/zones';

  constructor(private http: HttpClient) {}
    private getAuthHeaders(): HttpHeaders {
      const token = localStorage.getItem('token');
      return new HttpHeaders().set('Authorization', `Bearer ${token}`);
    }
    
  getZones(): Observable<Zone[]> {
    return this.http.get<Zone[]>(`${this.apiUrl}/zones` , { headers: this.getAuthHeaders() });}
  //  Récupérer les zones par nom de région
 getByRegion(name: string): Observable<Zone[]> {
  return this.http.get<Zone[]>(`${this.apiUrl}/getzoneby-region/${name}`, { headers: this.getAuthHeaders() });
}

  // Récupérer les zones par ID de région
getByRegion_IdRegion(idRegion: number): Observable<Zone[]> {
  return this.http.get<Zone[]>(`${this.apiUrl}/by-region-id/${idRegion}`, { headers: this.getAuthHeaders() });
}
  // Récupérer les zones par chef (idUser)
  getByChef(idUser: number): Observable<Zone[]> {
    return this.http.get<Zone[]>(`${this.apiUrl}/by-chef/${idUser}`, { headers: this.getAuthHeaders() });
  }

  // Créer une zone
  createZone(zone: Zone): Observable<Zone> {
    return this.http.post<Zone>(`${this.apiUrl}/createZone`, zone , { headers: this.getAuthHeaders() });
  }

  // Modifier une zone
  updateZone(idZone: number, zone: Zone): Observable<any> {
    return this.http.put(`${this.apiUrl}/updateZone/${idZone}`, zone, { headers: this.getAuthHeaders() });
  }

  // Supprimer une zone
  deleteZone(idZone: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${idZone}`, { headers: this.getAuthHeaders() });
  }

  // Assigner chef à une zone
  assignChefZone(idZone: number, idUser: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${idZone}/assign-chef/${idUser}`, {}, { headers: this.getAuthHeaders(), responseType: 'text' as 'json' });
  }

  //Supprimer le chef d’une zone
  removeChefZone(idZone: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${idZone}/remove-chef`, { headers: this.getAuthHeaders(), responseType: 'text' as 'json' });
  }
}