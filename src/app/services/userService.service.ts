import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
 import { Observable } from 'rxjs';
import { User } from '../models/user';
import { Role } from '../models/Role';
import { Zone } from '../models/zone';
import { Secteur } from '../models/secteur';
import { Pos } from '../models/pos';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {
  private apiUrl = 'http://localhost:8061/api/users';

  constructor(private http: HttpClient) {}

 
 getUserRole(idUser: number): Observable<Role[]> {
    return this.http.get<Role[]>(`${this.apiUrl}/${idUser}/roles`);
  }

  getUsersByRole(name: string): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/role/${name}`, { headers: this.getAuthHeaders() });
  }

  assignRoleToUser(idUser: number, role: Role): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/${idUser}/roles`, role);
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/getAllUsers`, { headers: this.getAuthHeaders() });
  }

  getUserById(idUser: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/getbyID${idUser}`, { headers: this.getAuthHeaders() });
  }
  getUserByUsername(username: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/getbyUsername/${username}`, { headers: this.getAuthHeaders() });
  }
  getUserByEmail(email: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/getbyEmail/${email}`, { headers: this.getAuthHeaders() });
  }

  createUser(user: User): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/createUser`, user, { headers: this.getAuthHeaders() });
  }

  // Pour les infos texte
  updateUser(idUser: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/updateUser/${idUser}`, user, { headers: this.getAuthHeaders() });
  }

  // Pour l'image
  updateUserImage(idUser: number, formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/profile/image/${idUser}`, formData, { headers: this.getAuthHeaders() });
  }

  deleteUser(idUser: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/deleteUser/${idUser}`, { headers: this.getAuthHeaders() });
  }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  blockUser(idUser: number): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/block/${idUser}`, {}, {
      headers: this.getAuthHeaders()
    });
  }

  unblockUser(idUser: number): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/unblock/${idUser}`, {}, {
      headers: this.getAuthHeaders()
    });
  }

  // Appel à une future API pour envoyer les identifiants par email
  sendUserCredentialsEmail(email: string, username: string, password: string) {
    // À implémenter côté backend : POST /api/users/send-credentials
    return this.http.post(`${this.apiUrl}/send-credentials`, { email, username, password }, { headers: this.getAuthHeaders() });
  }
}