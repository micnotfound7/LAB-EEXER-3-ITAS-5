"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const database_1 = require("./database");
const JWT_SECRET = 'your-secret-key-change-in-production';
const JWT_EXPIRATION = '1h';
class AuthController {
    static async register(authRequest) {
        const { username, password, role } = authRequest;
        if (database_1.database.findUserByUsername(username)) {
            throw new Error('User already exists');
        }
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        const userRole = role || 'USER';
        const newUser = {
            id: Date.now().toString(),
            username,
            password: hashedPassword,
            role: userRole
        };
        database_1.database.addUser(newUser);
        const message = userRole === 'ADMIN'
            ? 'Admin registered successfully!'
            : 'User registered successfully!';
        return { message };
    }
    static async login(authRequest) {
        const { username, password } = authRequest;
        const user = database_1.database.findUserByUsername(username);
        if (!user) {
            throw new Error('Invalid credentials');
        }
        const isPasswordValid = await bcryptjs_1.default.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error('Invalid credentials');
        }
        const tokenPayload = {
            userId: user.id,
            username: user.username,
            role: user.role
        };
        const accessToken = jsonwebtoken_1.default.sign(tokenPayload, JWT_SECRET, {
            expiresIn: JWT_EXPIRATION
        });
        return { accessToken };
    }
    static verifyToken(token) {
        try {
            const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
            return decoded;
        }
        catch (error) {
            throw new Error('Invalid or expired token');
        }
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=auth.controller.js.map