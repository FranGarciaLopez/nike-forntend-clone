import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { Observable } from 'rxjs';
import { LoginPayload, RegisterPayload } from '../types/auth';
import { map, tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'https://dummyjson.com/auth';
  private isAuthenticatedSignal = signal<boolean>(false);
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  constructor(private http: HttpClient) {
    // Check if token exists on initialization (only in browser)
    if (this.isBrowser) {
      this.checkAuthStatus();
    }
  }

  login(payload: LoginPayload): Observable<any> {

    if (!this.isBrowser) {
      return of(null);
    }

    const body = {
      username: payload.email?.trim() || '',
      password: payload.password?.trim() || '',
      expiresInMins: 30,
    };

    return this.http.post<any>(`${this.apiUrl}/login`, body).pipe(
      tap((response) => {
        if (response.accessToken && this.isBrowser) {
          localStorage.setItem('authToken', response.accessToken);
          localStorage.setItem('refreshToken', response.refreshToken);
          localStorage.setItem('userId', response.id);
          localStorage.setItem('userName', response.username);
          this.isAuthenticatedSignal.set(true);
        }
      }),
      catchError((error) => {
        throw error;
      }),
    );
  }

  register(payload: RegisterPayload): Observable<any> {
    return this.http
      .post<any>(`https://dummyjson.com/users/add`, {
        firstName: payload.name.split(' ')[0],
        lastName: payload.name.split(' ')[1] || '',
        email: payload.email,
        username: payload.email,
        password: payload.password,
      })
      .pipe(map((response) => response));
  }

  logout(): void {
    if (this.isBrowser) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('userId');
      localStorage.removeItem('userName');
    }
    this.isAuthenticatedSignal.set(false);
  }

  getToken(): string | null {
    if (!this.isBrowser) {
      return null;
    }
    return localStorage.getItem('authToken');
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSignal();
  }

  // Verify token validity with the server
  private checkAuthStatus(): void {
    const token = this.getToken();
    if (!token) {
      this.isAuthenticatedSignal.set(false);
      return;
    }

    this.http
      .get<any>(`${this.apiUrl}/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .pipe(
        tap(() => this.isAuthenticatedSignal.set(true)),
        catchError(() => {
          this.logout();
          return of(null);
        }),
      )
      .subscribe();
  }

  // Method to refresh auth status (call after page reload)
  refreshAuthStatus(): void {
    if (this.isBrowser) {
      this.checkAuthStatus();
    }
  }
}
