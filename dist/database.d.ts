import { User, UserRole } from './types';
declare class Database {
    private users;
    constructor();
    private initializeDefaultUsers;
    addUser(user: User): void;
    findUserByUsername(username: string): User | undefined;
    findUserById(userId: string): User | undefined;
    updateUserRole(userId: string, newRole: UserRole): boolean;
    updateUserRoleByUsername(username: string, newRole: UserRole): boolean;
    getAllUsers(): User[];
    getUserPublicInfo(user: User): any;
}
export declare const database: Database;
export {};
//# sourceMappingURL=database.d.ts.map