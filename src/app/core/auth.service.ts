import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AuthResponse } from '../models';

/**
 * Keeps the session (token, expiration and username) in sessionStorage,
 * using the same keys as the previous AngularJS version of the portal.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  readonly username = signal<string | null>(sessionStorage.getItem('username'));

  /** Returns the token if there is one and it has not expired yet. */
  validToken(): string | null {
    const token = sessionStorage.getItem('token');
    const expires = parseInt(sessionStorage.getItem('expires') ?? '', 10);
    return token && expires && expires > Date.now() ? token : null;
  }

  login(username: string, password: string): Observable<AuthResponse> {
    const body = new URLSearchParams({ username, password });
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json',
    });
    return this.http.post<AuthResponse>('/api/authenticate', body.toString(), { headers }).pipe(
      tap({
        next: (data) => {
          sessionStorage.setItem('token', data.token);
          sessionStorage.setItem('expires', String(data.expires));
          sessionStorage.setItem('username', username);
          this.username.set(username);
        },
        // Erase the token if the user fails to log in
        error: () => sessionStorage.removeItem('token'),
      }),
    );
  }

  logout(): void {
    sessionStorage.clear();
    this.username.set(null);
  }
}
