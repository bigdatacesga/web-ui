import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';

/**
 * Adds the auth token to every request and redirects to the login page
 * when the backend answers that authentication is required.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const token = inject(AuthService).validToken();
  if (token) {
    req = req.clone({ setHeaders: { 'x-auth-token': token } });
  }
  return next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse && error.status === 401) {
        console.warn('Authentication required, redirecting to login page');
        void router.navigate(['/login']);
      }
      return throwError(() => error);
    }),
  );
};
