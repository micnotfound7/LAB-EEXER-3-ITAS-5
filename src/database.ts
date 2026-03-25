
import bcrypt from 'bcryptjs';
import { User, UserRole } from './types';

class Database {
  private users: User[] = [];

  constructor() {
    this.initializeDefaultUsers();
  }

  
  private async initializeDefaultUsers(): Promise<void> {
 
    const hashedUserPassword = await bcrypt.hash('user123', 10);
    const userAccount: User = {
      id: '1',
      username: 'user_account',
      password: hashedUserPassword,
      role: 'USER'
    };

    
    const hashedAdminPassword = await bcrypt.hash('admin123', 10);
    const adminAccount: User = {
      id: '2',
      username: 'admin_account',
      password: hashedAdminPassword,
      role: 'ADMIN'
    };

    this.users.push(userAccount, adminAccount);
  }

 
  addUser(user: User): void {
    this.users.push(user);
  }


  findUserByUsername(username: string): User | undefined {
    return this.users.find(user => user.username === username);
  }

  
  findUserById(userId: string): User | undefined {
    return this.users.find(user => user.id === userId);
  }

 
  updateUserRole(userId: string, newRole: UserRole): boolean {
    const user = this.findUserById(userId);
    if (user) {
      user.role = newRole;
      return true;
    }
    return false;
  }


  updateUserRoleByUsername(username: string, newRole: UserRole): boolean {
    const user = this.findUserByUsername(username);
    if (user) {
      user.role = newRole;
      return true;
    }
    return false;
  }


  getAllUsers(): User[] {
    return this.users;
  }

  
  getUserPublicInfo(user: User): any {
    return {
      id: user.id,
      username: user.username,
      role: user.role
    };
  }
}


export const database = new Database();
