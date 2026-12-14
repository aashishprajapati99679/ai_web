export interface LoginRequest {
    email : string;
    password : string;
}

export interface User {
    id : string;
    email : string;
    name : string;
    role : string;
}

export interface LoginResponse {
    message : string;
    user : User;
}

export interface ForgotPasswordRequest {
    email : string;
    mobile : string;
}