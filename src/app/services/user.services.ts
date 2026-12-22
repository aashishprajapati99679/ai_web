import type { HttpClient } from '@angular/common/http';
import { Service } from '@angular/core';
import { API_CONFIG } from '../core/config/api.config';
import { tap, type Observable } from 'rxjs';

@Service()
export class UserServices {

    constructor( private http : HttpClient ){}
    private readonly baseUrl = `${API_CONFIG.baseUrl}/user`;

    getAllUser(role : string): Observable<any>{
        return this.http.get<any>(`${this.baseUrl}/get-users`).pipe(    
        )
    }

}
