import { HttpErrorResponse } from '@angular/common/http';

/** The backend sends `message` as a string, or as a list for validation errors. */
export function apiError(error: HttpErrorResponse, fallback: string): string {
    const message = error.error?.message;
    return Array.isArray(message) ? message.join(', ') : message || fallback;
}
