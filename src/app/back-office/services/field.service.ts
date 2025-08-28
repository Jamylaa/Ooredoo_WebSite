import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Field } from 'src/app/models/field';

@Injectable({
  providedIn: 'root'
})
export class FieldService {
  private apiUrl = 'http://localhost:8064/api/formulaires/getAllFields';

  constructor(private http: HttpClient) {}

  getAvailableFields(): Observable<Field[]> {
    return this.http.get<Field[]>(this.apiUrl);
  }
}