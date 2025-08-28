import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Field } from 'src/app/models/field';
import { Formulaire } from 'src/app/models/formulaire';
import { BandeCommande } from 'src/app/models/bande-commande';

@Injectable({ providedIn: 'root' })
export class FormulaireService {
  private baseUrl = 'http://localhost:8064/api/formulaires';

  constructor(private http: HttpClient) {}

  // Field CRUD
  getAllFields(): Observable<Field[]> {
    return this.http.get<Field[]>(`${this.baseUrl}/getAllFields`);
  }

  createField(field: Field): Observable<Field> {
    return this.http.post<Field>(`${this.baseUrl}/createField`, field);
  }

  updateField(idField: number, field: Field): Observable<Field> {
    return this.http.put<Field>(`${this.baseUrl}/updateField/${idField}`, field);
  }

  deleteField(idField: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/deleteField/${idField}`);
  }

  // Formulaire CRUD
  getAllFormulaires(): Observable<Formulaire[]> {
    return this.http.get<Formulaire[]>(`${this.baseUrl}/getAllForms`);
  }

  createFormulaire(form: Formulaire): Observable<Formulaire> {
    return this.http.post<Formulaire>(`${this.baseUrl}/createForm`, form);
  }

  updateFormulaire(idFormulaire: number, form: Formulaire): Observable<Formulaire> {
    return this.http.put<Formulaire>(`${this.baseUrl}/updateForm/${idFormulaire}`, form);
  }

  deleteFormulaire(idFormulaire: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/deleteForm/${idFormulaire}`);
  }

  // BandeCommande CRUD
  getAllBandes(): Observable<BandeCommande[]> {
    return this.http.get<BandeCommande[]>(`${this.baseUrl}/getAllBandes`);
  }

  /**
   * Crée une bande de commande et transmet l'email de réception si présent dans l'objet bc
   */
  createBande(bc: BandeCommande): Observable<BandeCommande> {
    // L'email est inclus dans l'objet bc si renseigné
    return this.http.post<BandeCommande>(`${this.baseUrl}/createBande`, bc);
  }

  updateBande(idBC: number, bc: BandeCommande): Observable<BandeCommande> {
    return this.http.put<BandeCommande>(`${this.baseUrl}/updateBande/${idBC}`, bc);
  }

  deleteBande(idBC: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/deleteBande/${idBC}`);
  }
}
