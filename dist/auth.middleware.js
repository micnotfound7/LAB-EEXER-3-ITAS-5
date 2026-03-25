"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorizeRole = exports.authenticateToken = void 0;
const auth_controller_1 = require("./auth.controller");
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
        res.status(401).json({ message: 'Access token required' });
        return;
    }
    try {
        const decoded = auth_controller_1.AuthController.verifyToken(token);
        req.user = {
            userId: decoded.userId,
            username: decoded.username,
            role: decoded.role
        };
        next();
    }
    catch (error) {
        res.status(401).json({ message: 'Invalid or expired token' });
    }
};
exports.authenticateToken = authenticateToken;
const authorizeRole = (requiredRoles) => {
    return (req, res, next) => {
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
exports.authorizeRole = authorizeRole;
//# sourceMappingURL=auth.middleware.js.map