import { AuthRequest, TokenPayload } from './types';
export declare class AuthController {
    /**
     * Register a new user with hashed password and optional role
     */
    static register(authRequest: AuthRequest): Promise<{
        message: string;
    }>;
    /**
     * Login user and generate JWT access token
     */
    static login(authRequest: AuthRequest): Promise<{
        accessToken: string;
    }>;
    /**
     * Verify and decode JWT token
     */
    static verifyToken(token: string): TokenPayload;
}
//# sourceMappingURL=auth.controller.d.ts.map