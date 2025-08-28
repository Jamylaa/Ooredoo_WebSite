import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Secteur } from '../../models/secteur';

@Injectable({
  providedIn: 'root'
})
export class SecteurService {
  private apiUrl = 'http://localhost:8061/api/secteurs';

  constructor(private http: HttpClient) { }
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }
  //getAllSecteurs
  getSecteurs(): Observable<Secteur[]> {
    return this.http.get<Secteur[]>(`${this.apiUrl}/secteurs` , { headers: this.getAuthHeaders() });
  }
  // Récupérer les secteurs par ID de zone
  getSecteursByZone_IdZone(idZone: number): Observable<Secteur[]> {
    return this.http.get<Secteur[]>(`${this.apiUrl}/by-id-zone/${idZone}` , { headers: this.getAuthHeaders() });
  }

  // Récupérer les secteurs par nom de zone
  getSecteursByZone(name: string): Observable<Secteur[]> {
    return this.http.get<Secteur[]>(`${this.apiUrl}/by-zone/${name}` , { headers: this.getAuthHeaders() });
  }

  // Récupérer les secteurs assignés à un chef
  getByChef(idUser: number): Observable<Secteur[]> {
    return this.http.get<Secteur[]>(`${this.apiUrl}/by-chef/${idUser}` , { headers: this.getAuthHeaders() });
  }

  //  Créer un nouveau secteur
  createSecteur(secteur: Secteur): Observable<Secteur> {
    return this.http.post<Secteur>(`${this.apiUrl}/createSecteur`, secteur , { headers: this.getAuthHeaders() });
  }

  //  Modifier un secteur
  updateSecteur(idSecteur: number, secteur: Secteur): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${idSecteur}`, secteur , { headers: this.getAuthHeaders() });
  }

  //  Supprimer un secteur
  deleteSecteur(idSecteur: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${idSecteur}` , { headers: this.getAuthHeaders() });
  }

  //  Assigner un chef à un secteur
  assignChefSecteur(idSecteur: number, idUser: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${idSecteur}/assign-chef/${idUser}`, {}, { headers: this.getAuthHeaders(), responseType: 'text' as 'json' });
  }

  //  Supprimer le chef d’un secteur
  removeChefSecteur(idSecteur: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${idSecteur}/remove-chef`, { headers: this.getAuthHeaders(), responseType: 'text' as 'json' });
  }
}