"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorizeRole = exports.authenticateToken = void 0;
const auth_controller_1 = require("./auth.controller");
/**
 * Middleware to verify JWT token and extract user information
 */
const authenticateToken = (req, res, next) => {
    // Get token from Authorization header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>
    if (!token) {
        res.status(401).json({ message: 'Access token required' });
        return;
    }
    try {
        // Verify and decode token
        const user = auth_controller_1.AuthController.verifyToken(token);
        req.user = user;
        next();
    }
    catch (error) {
        res.status(401).json({ message: 'Invalid or expired token' });
    }
};
exports.authenticateToken = authenticateToken;
/**
 * Middleware to check if user has required role
 */
const authorizeRole = (requiredRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            res.status(401).json({ message: 'User not authenticated' });
            return;
        }
        // Check if user's role is in the required roles list
        if (!requiredRoles.includes(req.user.role)) {
            res.status(403).json({ message: `Access denied. Required roles: ${requiredRoles.join(', ')}` });
            return;
        }
        next();
    };
};
exports.authorizeRole = authorizeRole;
//# sourceMappingURL=auth.middleware.js.map