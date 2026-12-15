import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequest , LoginResponse, ForgotPasswordRequest } from '../models/auth.model';
import { API_CONFIG } from './../../../core/config/api.config';
@Injectable({
    providedIn : 'root'
})

export class AuthService {

    private baseUrl : string = `${API_CONFIG.baseUrl}/auth`;

    constructor(private http : HttpClient){}

    login(data : LoginRequest) : Observable<LoginResponse>{
        return this.http.post<LoginResponse>(`${this.baseUrl}/login` , data , {withCredentials : true});
    };

    logout() : Observable<void>{
        return this.http.post<void>(`${this.baseUrl}/logout`, {} , {withCredentials : true});
    };

    forgotPassword(data : ForgotPasswordRequest) : Observable<{message : string}>{
        return this.http.post<{message : string}>(`${this.baseUrl}/forgot-password`, data, {withCredentials : true});
    };

    requestResetOtp(username : string){
        return this.http.post<{message : string}>(`${this.baseUrl}/request-reset-otp` , {username})
    };

    verifyRequestOtp(username : string , otp : string){
        return this.http.post<{message : string; resetToken : string}>(`${this.baseUrl}/verify-reset-otp` , {username , otp});
    };

    resetPassword(resetToken : string , newPassword : string){
        return this.http.post<{message : string}>(`${this.baseUrl}/reset-password` , {resetToken , newPassword});
    };
    
}