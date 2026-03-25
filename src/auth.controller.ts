
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, AuthRequest, TokenPayload } from './types';
import { database } from './database';

const JWT_SECRET = 'your-secret-key-change-in-production'; 
const JWT_EXPIRATION = '1h';

export class AuthController {

   
  static async register(authRequest: AuthRequest): Promise<{ message: string }> {
    const { username, password, role } = authRequest;

    if (database.findUserByUsername(username)) {
      throw new Error('User already exists');
    }

 
    const hashedPassword = await bcrypt.hash(password, 10);

    const userRole = role || 'USER';
    const newUser: User = {
      id: Date.now().toString(), 
      username,
      password: hashedPassword,
      role: userRole 
    };

   
    database.addUser(newUser);

    const message = userRole === 'ADMIN' 
      ? 'Admin registered successfully!' 
      : 'User registered successfully!';
    
    return { message };
  }

  
  static async login(authRequest: AuthRequest): Promise<{ accessToken: string }> {
    const { username, password } = authRequest;

   
    const user = database.findUserByUsername(username);
    if (!user) {
      throw new Error('Invalid credentials');
    }

 
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    
    const tokenPayload: TokenPayload = {
      userId: user.id,
      username: user.username,
      role: user.role
    };

    const accessToken = jwt.sign(tokenPayload, JWT_SECRET, {
      expiresIn: JWT_EXPIRATION
    });

    return { accessToken };
  }

  static verifyToken(token: string): TokenPayload {
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload;
      return decoded;
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  }
}
