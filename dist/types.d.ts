export type UserRole = 'USER' | 'ADMIN';
export interface User {
    id: string;
    username: string;
    password: string;
    role: UserRole;
}
export interface TokenPayload {
    userId: string;
    username: string;
    role: UserRole;
}
export interface AuthRequest {
    username: string;
    password: string;
    role?: UserRole;
}
//# sourceMappingURL=types.d.ts.map