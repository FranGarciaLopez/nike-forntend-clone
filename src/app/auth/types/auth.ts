export interface LoginPayload {
       email: string;
       password: string;
}

export interface RegisterPayload {
       name: string;
       email: string;
       password: string;
}

export interface AuthResponse {
       token: string;
       userId: number;
       name: string;
       email: string;
}

export interface AuthState {
       isAuthenticated: boolean;
       token: string | null;
       userId: number | null;      
       name: string | null;
       email: string | null;
}

export interface AuthError {
       message: string;
}