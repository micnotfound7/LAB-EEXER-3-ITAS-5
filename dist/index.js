"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Main Express Application
const express_1 = __importDefault(require("express"));
const auth_controller_1 = require("./auth.controller");
const auth_middleware_1 = require("./auth.middleware");
const database_1 = require("./database");
const app = (0, express_1.default)();
const PORT = process.env.PORT || 8000;
// Middleware
app.use(express_1.default.json());
// ==================== PUBLIC ROUTES ====================
/**
 * POST /register
 * Register a new user with password hashing and optional role
 */
app.post('/register', async (req, res) => {
    try {
        const { username, password, role } = req.body;
        // Validate input
        if (!username || !password) {
            res.status(400).json({ message: 'Username and password are required' });
            return;
        }
        // Validate role if provided
        if (role && !['USER', 'ADMIN'].includes(role)) {
            res.status(400).json({ message: 'Invalid role. Must be USER or ADMIN' });
            return;
        }
        const result = await auth_controller_1.AuthController.register({ username, password, role });
        res.status(201).json(result);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Registration failed';
        res.status(400).json({ message });
    }
});
/**
 * POST /login
 * Login user and generate JWT access token
 */
app.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        // Validate input
        if (!username || !password) {
            res.status(400).json({ message: 'Username and password are required' });
            return;
        }
        const result = await auth_controller_1.AuthController.login({ username, password });
        res.status(200).json(result);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Login failed';
        res.status(401).json({ message });
    }
});
// ==================== PROTECTED ROUTES ====================
/**
 * GET /user-profile
 * Accessible with valid JWT token (USER and ADMIN roles)
 */
app.get('/user-profile', auth_middleware_1.authenticateToken, (req, res) => {
    res.status(200).json({
        message: 'Welcome to your profile.',
        user: req.user
    });
});
/**
 * GET /admin-dashboard
 * Accessible only with ADMIN role
 */
app.get('/admin-dashboard', auth_middleware_1.authenticateToken, (0, auth_middleware_1.authorizeRole)(['ADMIN']), (req, res) => {
    res.status(200).json({
        message: 'Welcome to the Admin Dashboard!'
    });
});
// ==================== UTILITY ROUTES ====================
/**
 * GET /health
 * Health check endpoint
 */
app.get('/health', (req, res) => {
    res.status(200).json({ message: 'Server is running' });
});
/**
 * GET /users
 * List all users with their roles (for testing)
 */
app.get('/users', (req, res) => {
    try {
        const allUsers = database_1.database.getAllUsers();
        const usersInfo = allUsers.map(user => ({
            id: user.id,
            username: user.username,
            role: user.role
        }));
        res.status(200).json({
            message: 'All registered users',
            users: usersInfo
        });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Error occurred';
        res.status(500).json({ message });
    }
});
// ==================== ERROR HANDLING ====================
/**
 * 404 handler
 */
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});
// Start the server
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════════╗
║  Authentication & Authorization Lab Exercise - LabExer3      ║
║          Server running on port ${PORT}                        ║
╚═══════════════════════════════════════════════════════════════╝

📋 DEFAULT TEST USERS (Pre-configured):
  ┌─ USER ACCOUNT
  │  Username: user_account
  │  Password: user123
  │  Role: USER (limited access)
  │
  └─ ADMIN ACCOUNT
     Username: admin_account
     Password: admin123
     Role: ADMIN (full access)

PUBLIC ROUTES (No JWT required):
  POST   /register               - Register a new user (with optional role)
  POST   /login                  - Login and get JWT token
  GET    /health                 - Health check
  GET    /users                  - List all users with their roles

PROTECTED ROUTES (require valid JWT token):
  GET    /user-profile           - View your profile (USER & ADMIN)
  GET    /admin-dashboard        - Admin only dashboard (ADMIN role required)

QUICK START:
  1. Register with: POST /register
     { "username": "newuser", "password": "pass123", "role": "ADMIN" }
     
  2. Login with: POST /login
     { "username": "newuser", "password": "pass123" }
  
  3. Copy the accessToken from response
  
  4. Use token in headers: Authorization: Bearer <token>
  
  5. Test protected routes with the token

EXAMPLE REGISTRATION REQUESTS:
  Register as USER:  { "username": "alice", "password": "pass123", "role": "USER" }
  Register as ADMIN: { "username": "bob", "password": "pass123", "role": "ADMIN" }
  Register (default USER): { "username": "charlie", "password": "pass123" }

TESTING ROLE-BASED ACCESS:
  1. Register as USER: { "username": "user1", "password": "pass123", "role": "USER" }
  2. Login and get token
  3. Try GET /admin-dashboard → 403 Forbidden ❌
  
  4. Register as ADMIN: { "username": "admin1", "password": "pass123", "role": "ADMIN" }
  5. Login and get token
  6. Try GET /admin-dashboard → 200 OK ✅
  `);
});
//# sourceMappingURL=index.js.map