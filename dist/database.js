"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.database = void 0;
// Mock database for users
const bcryptjs_1 = __importDefault(require("bcryptjs"));
class Database {
    constructor() {
        this.users = [];
        this.initializeDefaultUsers();
    }
    /**
     * Initialize database with default test users
     */
    async initializeDefaultUsers() {
        // Create a regular USER account
        const hashedUserPassword = await bcryptjs_1.default.hash('user123', 10);
        const userAccount = {
            id: '1',
            username: 'user_account',
            password: hashedUserPassword,
            role: 'USER'
        };
        // Create an ADMIN account
        const hashedAdminPassword = await bcryptjs_1.default.hash('admin123', 10);
        const adminAccount = {
            id: '2',
            username: 'admin_account',
            password: hashedAdminPassword,
            role: 'ADMIN'
        };
        this.users.push(userAccount, adminAccount);
    }
    // Add a user to the mock database
    addUser(user) {
        this.users.push(user);
    }
    // Find user by username
    findUserByUsername(username) {
        return this.users.find(user => user.username === username);
    }
    // Find user by ID
    findUserById(userId) {
        return this.users.find(user => user.id === userId);
    }
    // Update user role
    updateUserRole(userId, newRole) {
        const user = this.findUserById(userId);
        if (user) {
            user.role = newRole;
            return true;
        }
        return false;
    }
    // Update user role by username
    updateUserRoleByUsername(username, newRole) {
        const user = this.findUserByUsername(username);
        if (user) {
            user.role = newRole;
            return true;
        }
        return false;
    }
    // Get all users (for debugging)
    getAllUsers() {
        return this.users;
    }
    // Get user info without password (for responses)
    getUserPublicInfo(user) {
        return {
            id: user.id,
            username: user.username,
            role: user.role
        };
    }
}
// Export singleton instance
exports.database = new Database();
//# sourceMappingURL=database.js.map