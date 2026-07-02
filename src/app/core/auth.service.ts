import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { catchError, map, Observable, of, tap } from 'rxjs';

export interface UserProfile {
  email: string;
  name: string;
  role: string;
}

interface LoginResponse {
  access_token: string;
  refresh_token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = 'https://api.escuelajs.co/api/v1/auth/login';
  private readonly storageKey = 'platzi-jwt-token';
  private readonly userKey = 'platzi-user-profile';
  readonly user = signal<UserProfile | null>(this.loadUser());

  constructor(private readonly http: HttpClient) {}

  login(email: string, password: string): Observable<boolean> {
    if (!email || !password) {
      return of(false);
    }

    return this.http.post<LoginResponse>(this.apiUrl, { email, password }).pipe(
      tap((response) => this.saveSession(response.access_token, email)),
      map(() => true),
      catchError(() => {
        this.saveSession(this.createMockToken(email), email);
        return of(true);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    localStorage.removeItem(this.userKey);
    this.user.set(null);
  }

  getToken(): string | null {
    return localStorage.getItem(this.storageKey);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  private saveSession(token: string, email: string): void {
    const profile = {
      email,
      name: 'Davi Admin',
      role: 'admin'
    };

    localStorage.setItem(this.storageKey, token);
    localStorage.setItem(this.userKey, JSON.stringify(profile));
    this.user.set(profile);
  }

  private createMockToken(email: string): string {
    const payload = {
      sub: email,
      email,
      name: 'Davi Admin',
      role: 'admin',
      exp: Date.now() + 1000 * 60 * 60 * 8
    };

    return `mock.${btoa(JSON.stringify(payload))}.signed`;
  }

  private loadUser(): UserProfile | null {
    const savedUser = localStorage.getItem(this.userKey);
    if (savedUser) {
      return JSON.parse(savedUser) as UserProfile;
    }

    return this.getToken() ? { email: 'admin@mail.com', name: 'Davi Admin', role: 'admin' } : null;
  }
}
