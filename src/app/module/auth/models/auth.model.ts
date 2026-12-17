export interface LoginRequest {
    email : string;
    password : string;
}

export interface User {
    id : number;
    email : string;
    firstName : string;
    lastName : string;
    role : string;
}

export interface LoginResponse {
    message : string;
    accessToken : string;
    refreshToken : string;
    expiresIn : number; // seconds
    user : User;
}

export interface MessageResponse {
    message : string;
}

export interface ForgotPasswordRequest {
    email : string;
    phoneNumber : string;
}
