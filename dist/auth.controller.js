"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
// Authentication Controller - handles registration and login
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const database_1 = require("./database");
const JWT_SECRET = 'your-secret-key-change-in-production'; // In production, use environment variables
const JWT_EXPIRATION = '1h';
class AuthController {
    /**
     * Register a new user with hashed password and optional role
     */
    static async register(authRequest) {
        const { username, password, role } = authRequest;
        // Check if user already exists
        if (database_1.database.findUserByUsername(username)) {
            throw new Error('User already exists');
        }
        // Hash the password
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        // Create new user
        const newUser = {
            id: Date.now().toString(), // Simple ID generation
            username,
            password: hashedPassword,
            role: role || 'USER' // Use provided role or default to USER
        };
        // Save to database
        database_1.database.addUser(newUser);
        return { message: 'User registered successfully!' };
    }
    /**
     * Login user and generate JWT access token
     */
    static async login(authRequest) {
        const { username, password } = authRequest;
        // Find user by username
        const user = database_1.database.findUserByUsername(username);
        if (!user) {
            throw new Error('Invalid credentials');
        }
        // Verify password
        const isPasswordValid = await bcryptjs_1.default.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error('Invalid credentials');
        }
        // Generate JWT token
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
    /**
     * Verify and decode JWT token
     */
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