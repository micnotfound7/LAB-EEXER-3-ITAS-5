import { Request, Response, NextFunction } from 'express';
import { TokenPayload, UserRole } from './types';
declare global {
    namespace Express {
        interface Request {
            user?: TokenPayload;
        }
    }
}
/**
 * Middleware to verify JWT token and extract user information
 */
export declare const authenticateToken: (req: Request, res: Response, next: NextFunction) => void;
/**
 * Middleware to check if user has required role
 */
export declare const authorizeRole: (requiredRoles: UserRole[]) => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=auth.middleware.d.ts.map