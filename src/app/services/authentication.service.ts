 import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../models/user';
@Injectable({ providedIn: 'root' })

export class AuthenticationService {

  private apiUrl = 'http://localhost:8061/api/auth';
  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, { username, password });
  }

  registerFormData(formData: FormData): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/registerJson`, formData);
  }
  updateUser(idUser: number, data: any): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/updateUser/${idUser}`, data, { headers: this.getAuthHeaders() });
  }

  updateUserImage(idUser: number, formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/profile/image/${idUser}`, formData, { headers: this.getAuthHeaders() });
  }

  getProfile(): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/getProfile`, { headers: this.getAuthHeaders() });
  }
  getProfileImage(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/profile/image`, {
      headers: this.getAuthHeaders(),
      responseType: 'blob'
    });
  }

  updatePassword(formData: FormData): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/update-password`, formData, {
      headers: this.getAuthHeaders()
    });
  }

  existUsername(username: string): Observable<boolean> {
    return this.http.get<{ exists: boolean }>(`${this.apiUrl}/exist-username`, {
      params: new HttpParams().set('username', username)
    }).pipe(map(res => res.exists));
  }

  existEmail(email: string): Observable<boolean> {
    return this.http.get<{ exists: boolean }>(`${this.apiUrl}/exist-email`, {
      params: new HttpParams().set('email', email)
    }).pipe(map(res => res.exists));
  }

  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/forgot-password`, { email });
  }

  resetPassword(token: string, newPassword: string): Observable<any> {
    const params = new HttpParams()
      .set('token', token)
      .set('newPassword', newPassword);
    return this.http.post(`${this.apiUrl}/reset-password`, null, { params });
  }

  logout(): void {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}