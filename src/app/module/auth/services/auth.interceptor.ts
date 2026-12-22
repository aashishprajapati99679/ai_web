import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { AuthService } from './auth.service';

/** Sends the access token to our API, and returns to login when the API rejects it. */
export const authInterceptor : HttpInterceptorFn = (request, next) => {
    const auth = inject(AuthService);
    const router = inject(Router);
    const token = auth.session()?.accessToken;

    if (!token || !request.url.startsWith(`${API_CONFIG.baseUrl}/`)) {
        return next(request);
    }

    return next(request.clone({ setHeaders : { Authorization : `Bearer ${token}` } })).pipe(
        catchError((error : HttpErrorResponse) => {
            // a wrong password at login is also a 401, and is not an expired session
            if (error.status === 401 && !request.url.endsWith('/auth/login')) {
                auth.clearSession();
                router.navigate(['/auth/login']);
            }
            return throwError(() => error);
        }),
    );
};
