import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class SharedHttpService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  private getHeaders(customHeaders?: HttpHeaders): HttpHeaders {
    let headers = customHeaders || new HttpHeaders();

    const token = localStorage.getItem('token'); // ✅ Avoids circular dependency
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    const lang = localStorage.getItem('lang') || 'en';
    headers = headers.set('Accept-Language', lang);

    return headers;
  }

  get<T>(endpoint: string, params?: HttpParams): Observable<T> {
    const headers = this.getHeaders();
    return this.http.get<T>(`${this.baseUrl}${endpoint}`, { headers, params }).pipe(
      catchError(this.handleError)
    );
  }

  post<T>(endpoint: string, body: any): Observable<T> {
    const headers = this.getHeaders();
    return this.http.post<T>(`${this.baseUrl}${endpoint}`, body, { headers }).pipe(
      catchError(this.handleError)
    );
  }

  put<T>(endpoint: string, body: any): Observable<T> {
    const headers = this.getHeaders();
    return this.http.put<T>(`${this.baseUrl}${endpoint}`, body, { headers }).pipe(
      catchError(this.handleError)
    );
  }

  delete<T>(endpoint: string): Observable<T> {
    const headers = this.getHeaders();
    return this.http.delete<T>(`${this.baseUrl}${endpoint}`, { headers }).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any) {
    console.error('API Error:', error);
    return throwError(() => error);
  }
}
