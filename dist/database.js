"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.database = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
class Database {
    constructor() {
        this.users = [];
        this.initializeDefaultUsers();
    }
    async initializeDefaultUsers() {
        const hashedUserPassword = await bcryptjs_1.default.hash('user123', 10);
        const userAccount = {
            id: '1',
            username: 'user_account',
            password: hashedUserPassword,
            role: 'USER'
        };
        const hashedAdminPassword = await bcryptjs_1.default.hash('admin123', 10);
        const adminAccount = {
            id: '2',
            username: 'admin_account',
            password: hashedAdminPassword,
            role: 'ADMIN'
        };
        this.users.push(userAccount, adminAccount);
    }
    addUser(user) {
        this.users.push(user);
    }
    findUserByUsername(username) {
        return this.users.find(user => user.username === username);
    }
    findUserById(userId) {
        return this.users.find(user => user.id === userId);
    }
    updateUserRole(userId, newRole) {
        const user = this.findUserById(userId);
        if (user) {
            user.role = newRole;
            return true;
        }
        return false;
    }
    updateUserRoleByUsername(username, newRole) {
        const user = this.findUserByUsername(username);
        if (user) {
            user.role = newRole;
            return true;
        }
        return false;
    }
    getAllUsers() {
        return this.users;
    }
    getUserPublicInfo(user) {
        return {
            id: user.id,
            username: user.username,
            role: user.role
        };
    }
}
exports.database = new Database();
//# sourceMappingURL=database.js.map