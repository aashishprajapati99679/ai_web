import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { ForgotPasswordRequest, LoginRequest, LoginResponse, MessageResponse, User } from '../models/auth.model';
import { API_CONFIG } from './../../../core/config/api.config';

const SESSION_KEY = 'ai_web.session';

interface Session {
    accessToken : string;
    refreshToken : string;
    expiresAt : number;
    user : User;
}

@Injectable({
    providedIn : 'root'
})
export class AuthService {

    private readonly http = inject(HttpClient);
    private readonly baseUrl = `${API_CONFIG.baseUrl}/auth`;

    login(data : LoginRequest) : Observable<LoginResponse>{
        return this.http.post<LoginResponse>(`${this.baseUrl}/login`, data).pipe(
            tap(({ accessToken, refreshToken, expiresIn, user }) => {
                const session : Session = { accessToken, refreshToken, user, expiresAt : Date.now() + expiresIn * 1000 };
                localStorage.setItem(SESSION_KEY, JSON.stringify(session));
            }),
        );
    }

    /** Forgets the tokens in this browser; the backend has no logout endpoint yet. */
    logout() : void {
        localStorage.removeItem(SESSION_KEY);
    }

    /** The current session, or null when signed out or the access token has expired. */
    session() : Session | null {
        const stored = localStorage.getItem(SESSION_KEY);
        const session = stored ? (JSON.parse(stored) as Session) : null;
        return session && session.expiresAt > Date.now() ? session : null;
    }

    /** multipart/form-data with the resume; the backend then sends an OTP by SMS. */
    register(data : FormData) : Observable<MessageResponse>{
        return this.http.post<MessageResponse>(`${this.baseUrl}/register`, data);
    }

    verifyRegistration(phoneNumber : string, otp : string) : Observable<MessageResponse>{
        return this.http.post<MessageResponse>(`${this.baseUrl}/register/verify`, { phoneNumber, otp });
    }

    forgotPassword(data : ForgotPasswordRequest) : Observable<MessageResponse>{
        return this.http.post<MessageResponse>(`${this.baseUrl}/forgot-password`, data);
    }

    verifyResetOtp(email : string, otp : string){
        return this.http.post<MessageResponse & { resetToken : string }>(`${this.baseUrl}/verify-reset-otp`, { email, otp });
    }

    resetPassword(resetToken : string, newPassword : string){
        return this.http.post<MessageResponse>(`${this.baseUrl}/reset-password`, { resetToken, newPassword });
    }
}
