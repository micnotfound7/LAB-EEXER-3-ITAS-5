// Main Express Application
import express, { Request, Response } from 'express';
import { AuthController } from './auth.controller';
import { authenticateToken, authorizeRole } from './auth.middleware';
import { database } from './database';

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(express.json());

// ==================== PUBLIC ROUTES ====================

/**
 * POST /register
 * Register a new user with password hashing and optional role
 */
app.post('/register', async (req: Request, res: Response) => {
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

    const result = await AuthController.register({ username, password, role });
    res.status(201).json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Registration failed';
    res.status(400).json({ message });
  }
});

/**
 * POST /login
 * Login user and generate JWT access token
 */
app.post('/login', async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
      res.status(400).json({ message: 'Username and password are required' });
      return;
    }

    const result = await AuthController.login({ username, password });
    res.status(200).json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Login failed';
    res.status(401).json({ message });
  }
});

// ==================== PROTECTED ROUTES ====================

/**
 * GET /user-profile
 * Accessible with valid JWT token (USER and ADMIN roles)
 */
app.get('/user-profile', authenticateToken, (req: Request, res: Response) => {
  res.status(200).json({
    message: 'Welcome to your profile.'
  });
});

/**
 * GET /admin-dashboard
 * Accessible only with ADMIN role
 */
app.get('/admin-dashboard', authenticateToken, authorizeRole(['ADMIN']), (req: Request, res: Response) => {
  res.status(200).json({
    message: 'Welcome to the Admin Dashboard!'
  });
});

// ==================== UTILITY ROUTES ====================

/**
 * GET /health
 * Health check endpoint
 */
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ message: 'Server is running' });
});

/**
 * GET /users
 * List all users with their roles (for testing)
 */
app.get('/users', (req: Request, res: Response) => {
  try {
    const allUsers = database.getAllUsers();
    const usersInfo = allUsers.map(user => ({
      id: user.id,
      username: user.username,
      role: user.role
    }));

    res.status(200).json({
      message: 'All registered users',
      users: usersInfo
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error occurred';
    res.status(500).json({ message });
  }
});

// ==================== ERROR HANDLING ====================

/**
 * 404 handler
 */
app.use((req: Request, res: Response) => {
  res.status(404).json({ message: 'Route not found' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
