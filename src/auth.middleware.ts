
import { Request, Response, NextFunction } from 'express';
import { AuthController } from './auth.controller';
import { TokenPayload, UserRole } from './types';


declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}


export const authenticateToken = (req: Request, res: Response, next: NextFunction): void => {
  
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; 

  if (!token) {
    res.status(401).json({ message: 'Access token required' });
    return;
  }

  try {
    
    const decoded = AuthController.verifyToken(token);
   
    req.user = {
      userId: decoded.userId,
      username: decoded.username,
      role: decoded.role
    };
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};


export const authorizeRole = (requiredRoles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ message: 'User not authenticated' });
      return;
    }

  
    if (!requiredRoles.includes(req.user.role)) {
      res.status(403).json({ message: `Access denied. Required roles: ${requiredRoles.join(', ')}` });
      return;
    }

    next();
  };
};
