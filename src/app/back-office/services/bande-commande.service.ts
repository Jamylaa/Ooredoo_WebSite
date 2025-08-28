import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BandeCommande } from 'src/app/models/bande-commande';
  
@Injectable({
  providedIn: 'root'
})
export class BandeCommandeService {
  private api = 'http://localhost:8064/api/formulaires'; 

  constructor(private http: HttpClient) { }
 
  getAll(): Observable<BandeCommande[]> {
    return this.http.get<BandeCommande[]>(`${this.api}/getAllBandes`); }

  create(bande: BandeCommande): Observable<BandeCommande> {
    return this.http.post<BandeCommande>(`${this.api}/createBande`, bande); }

  update(idBC: number, bande: BandeCommande): Observable<BandeCommande> {
    return this.http.put<BandeCommande>(`${this.api}/updateBande/${idBC}`, bande);
  }

  delete(idBC: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/deleteBande/${idBC}`);
  }
}
