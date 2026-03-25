import { AuthRequest, TokenPayload } from './types';
export declare class AuthController {
    static register(authRequest: AuthRequest): Promise<{
        message: string;
    }>;
    static login(authRequest: AuthRequest): Promise<{
        accessToken: string;
    }>;
    static verifyToken(token: string): TokenPayload;
}
//# sourceMappingURL=auth.controller.d.ts.map