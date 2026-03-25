# LabExer3 - Authentication & Authorization Lab Exercise

## Overview
This project implements a complete authentication and authorization system using Node.js, TypeScript, Express, JWT tokens, and bcrypt password hashing with **role-based access control (RBAC)**.

## Project Structure
```
LabExer3 Belencion/
├── src/
│   ├── index.ts              # Main Express application & routes
│   ├── auth.controller.ts    # Authentication logic (register, login, verify)
│   ├── auth.middleware.ts    # Authorization middleware (token verification, role checking)
│   ├── database.ts           # Mock in-memory database with user role management
│   └── types.ts              # TypeScript type definitions
├── package.json              # Project dependencies
├── tsconfig.json             # TypeScript configuration
└── README.md                 # This file
```

## Technologies Used
- **Node.js** - JavaScript runtime
- **TypeScript** - Type-safe JavaScript
- **Express.js** - Web framework
- **bcryptjs** - Password hashing library
- **jsonwebtoken (JWT)** - Token-based authentication
- **ts-node** - Run TypeScript directly in development

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Build TypeScript
```bash
npm run build
```

### 3. Run the Application

**Development Mode (with ts-node):**
```bash
npm run dev
```

**Production Mode (compiled):**
```bash
npm start
```

The server will start on `http://localhost:8000`

## Key Features

### 1. Password Hashing (Registration)
- Uses **bcryptjs** to hash passwords with salt rounds of 10
- Passwords are never stored in plain text
- Each registration stores the hashed password in the mock database

### 2. JWT Token Generation (Login)
- Upon successful login, a **JWT access token** is issued
- Token contains: userId, username, and role
- Token expires in 1 hour
- Token must be included in the `Authorization` header for protected routes

### 3. Authorization Middleware
- **authenticateToken**: Verifies and decodes JWT tokens
- **authorizeRole**: Checks if user has required role for the route
- Returns 401 Unauthorized for missing/invalid tokens
- Returns 403 Forbidden for insufficient permissions

### 4. Role-Based Access Control (RBAC)

#### USER Role
- Can access own profile (`GET /user-profile`)
- Cannot access admin-only routes (403 Forbidden)
- Limited permissions designed for regular users

#### ADMIN Role
- Can access all USER routes
- Can access admin-only routes (`GET /admin-dashboard`)
- Full access to the application

### 5. Pre-configured Test Users

The application comes with 2 pre-configured users for easy testing:

**USER Account:**
- Username: `user_account`
- Password: `user123`
- Role: `USER`

**ADMIN Account:**
- Username: `admin_account`
- Password: `admin123`
- Role: `ADMIN`

## API Endpoints

### Public Endpoints (No authentication required)

#### POST /register
Register a new user with password hashing
```bash
curl -X POST http://localhost:8000/register \
  -H "Content-Type: application/json" \
  -d {
    "username": "john_doe",
    "password": "pass123"
  }
```
**Response (201 Created):**
```json
{
  "message": "User registered successfully!"
}
```

#### POST /login
Login and receive JWT access token
```bash
curl -X POST http://localhost:8000/login \
  -H "Content-Type: application/json" \
  -d {
    "username": "user_account",
    "password": "user123"
  }
```
**Response (200 OK):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxIiwidXNlcm5hbWUiOiJ1c2VyX2FjY291bnQiLCJyb2xlIjoiVVNFUiIsImlhdCI6MTcxMDIzNDU2NywiZXhwIjogMTcxMDIzODE2N30..."
}
```

#### GET /health
Health check endpoint
```bash
curl http://localhost:8000/health
```

### Protected Endpoints (Require valid JWT token)

#### GET /user-profile
Access your user profile (USER and ADMIN roles)
```bash
curl -X GET http://localhost:8000/user-profile \
  -H "Authorization: Bearer <your_access_token>"
```
**Response (200 OK):**
```json
{
  "message": "Welcome to your profile.",
  "user": {
    "userId": "1",
    "username": "user_account",
    "role": "USER"
  }
}
```

#### GET /admin-dashboard
Access admin dashboard (ADMIN role required)
```bash
curl -X GET http://localhost:8000/admin-dashboard \
  -H "Authorization: Bearer <admin_token>"
```
**Response (200 OK) - With ADMIN token:**
```json
{
  "message": "Welcome to the Admin Dashboard!"
}
```

**Response (403 Forbidden) - With USER token:**
```json
{
  "message": "Access denied. Required roles: ADMIN"
}
```

### Role Management Endpoints

#### GET /users
List all registered users with their roles
```bash
curl http://localhost:8000/users
```
**Response (200 OK):**
```json
{
  "message": "All registered users",
  "users": [
    {
      "id": "1",
      "username": "user_account",
      "role": "USER"
    },
    {
      "id": "2",
      "username": "admin_account",
      "role": "ADMIN"
    }
  ]
}
```

#### POST /role/change
Change a user's role between USER and ADMIN
```bash
curl -X POST http://localhost:8000/role/change \
  -H "Content-Type: application/json" \
  -d {
    "username": "user_account",
    "newRole": "ADMIN"
  }
```
**Response (200 OK):**
```json
{
  "message": "User role updated",
  "username": "user_account",
  "oldRole": "USER",
  "newRole": "ADMIN"
}
```

#### POST /admin/make-admin
Promote a user to ADMIN role (deprecated, use /role/change instead)
```bash
curl -X POST http://localhost:8000/admin/make-admin \
  -H "Content-Type: application/json" \
  -d {
    "username": "user_account"
  }
```

## Step-by-Step Testing Guide

### Using Pre-configured Accounts (Recommended for Quick Testing)

#### Step 1: Login as USER
```bash
curl -X POST http://localhost:8000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"user_account","password":"user123"}'
```
Save the `accessToken` from the response.

#### Step 2: Access User Profile (✅ Should Work)
```bash
curl -X GET http://localhost:8000/user-profile \
  -H "Authorization: Bearer <token_from_step1>"
```
**Expected: 200 OK** - User can access their own profile

#### Step 3: Try Admin Dashboard (❌ Should Fail)
```bash
curl -X GET http://localhost:8000/admin-dashboard \
  -H "Authorization: Bearer <token_from_step1>"
```
**Expected: 403 Forbidden** - User role cannot access admin routes

#### Step 4: Promote USER to ADMIN
```bash
curl -X POST http://localhost:8000/role/change \
  -H "Content-Type: application/json" \
  -d '{"username":"user_account","newRole":"ADMIN"}'
```
**Expected: 200 OK** - User promoted successfully

#### Step 5: Login Again as Newly Promoted ADMIN
```bash
curl -X POST http://localhost:8000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"user_account","password":"user123"}'
```
Save the new `accessToken` (now with ADMIN role).

#### Step 6: Access Admin Dashboard (✅ Should Work Now)
```bash
curl -X GET http://localhost:8000/admin-dashboard \
  -H "Authorization: Bearer <token_from_step5>"
```
**Expected: 200 OK** - ADMIN can access admin dashboard

### Creating and Testing New Users

#### Step 1: Register a New User
```bash
POST /register
{
  "username": "testuser",
  "password": "testpass123"
}
```
✅ Expected: 201 Created

#### Step 2: Login with New User
```bash
POST /login
{
  "username": "testuser",
  "password": "testpass123"
}
```
✅ Expected: 200 OK with accessToken

#### Step 3: Test Protected Routes
- Access `/user-profile` ✅ (USER role allowed)
- Access `/admin-dashboard` ❌ (403 Forbidden - insufficient role)

#### Step 4: Promote to Admin
```bash
POST /role/change
{
  "username": "testuser",
  "newRole": "ADMIN"
}
```

#### Step 5: Verify Admin Access
Login again and access `/admin-dashboard` ✅ (now allowed)

## Expected Output Summary

### 1. POST /register Output
```json
{
  "message": "User registered successfully!"
}
```

### 2. POST /login Output
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 3. GET /user-profile (with valid token)
```json
{
  "message": "Welcome to your profile.",
  "user": {
    "userId": "...",
    "username": "...",
    "role": "USER"
  }
}
```

### 4. GET /admin-dashboard (with USER token)
**Status: 403 Forbidden**
```json
{
  "message": "Access denied. Required roles: ADMIN"
}
```

### 5. GET /admin-dashboard (with ADMIN token)
```json
{
  "message": "Welcome to the Admin Dashboard!"
}
```

### 6. GET /users Output
```json
{
  "message": "All registered users",
  "users": [
    {
      "id": "1",
      "username": "user_account",
      "role": "USER"
    },
    {
      "id": "2",
      "username": "admin_account",
      "role": "ADMIN"
    }
  ]
}
```

### 7. POST /role/change Output
```json
{
  "message": "User role updated",
  "username": "user_account",
  "oldRole": "USER",
  "newRole": "ADMIN"
}
```

## Security Features Implemented

1. **Password Hashing**: bcryptjs with 10 salt rounds
2. **JWT Tokens**: Secure token-based authentication
3. **Token Expiration**: Tokens expire after 1 hour
4. **Role-Based Access Control**: Different permissions for USER and ADMIN
5. **Authorization Middleware**: Routes protected by role requirements
6. **Request Validation**: Input validation on all endpoints
7. **Public Info Only**: User responses never include password hashes

## Environment Variables (Production)

For production deployment, create a `.env` file:
```env
PORT=8000
JWT_SECRET=your-very-secret-key-here
JWT_EXPIRATION=1h
```

Then update the secret in `src/auth.controller.ts`:
```typescript
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
```

## Notes

- This project uses an **in-memory mock database** for simplicity
- Data is lost when the server restarts
- **Pre-configured test users** are automatically created on server startup
- For production, integrate with a real database (MongoDB, PostgreSQL, etc.)
- The JWT secret should be kept in environment variables
- Always use HTTPS in production
- Implement rate limiting for login attempts in production
- Add password strength validation in production

## Quick Reference - Roles & Permissions

| Route | Method | Role | Status |
|-------|--------|------|--------|
| /register | POST | Public | ✅ 201 |
| /login | POST | Public | ✅ 200 |
| /health | GET | Public | ✅ 200 |
| /users | GET | Public | ✅ 200 |
| /user-profile | GET | USER, ADMIN | ✅ 200 |
| /admin-dashboard | GET | ADMIN only | 🔒 USER: 403, ADMIN: 200 |
| /role/change | POST | Public | ✅ 200 |
| /admin/make-admin | POST | Public | ✅ 200 |

## Author
Belencion

## License
ISC

## Key Features

### 1. Password Hashing (Registration)
- Uses **bcryptjs** to hash passwords with salt rounds of 10
- Passwords are never stored in plain text
- Each registration stores the hashed password in the mock database

### 2. JWT Token Generation (Login)
- Upon successful login, a **JWT access token** is issued
- Token contains: userId, username, and role
- Token expires in 1 hour
- Token must be included in the `Authorization` header for protected routes

### 3. Authorization Middleware
- **authenticateToken**: Verifies and decodes JWT tokens
- **authorizeRole**: Checks if user has required role for the route
- Returns 401 Unauthorized for missing/invalid tokens
- Returns 403 Forbidden for insufficient permissions

### 4. Role-Based Access Control
- **USER**: Can access own profile
- **ADMIN**: Can access admin dashboard and all user features

## API Endpoints

### Public Endpoints (No authentication required)

#### POST /register
Register a new user with password hashing
```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d {
    "username": "john_doe",
    "password": "pass123"
  }
```
**Response (201 Created):**
```json
{
  "message": "User registered successfully!"
}
```

#### POST /login
Login and receive JWT access token
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d {
    "username": "john_doe",
    "password": "pass123"
  }
```
**Response (200 OK):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxNzEwMjM0NTY3ODkwIiwidXNlcm5hbWUiOiJqb2huX2RvZSIsInJvbGUiOiJVU0VSIiwiaWF0IjoxNzEwMjM0NTY3LCJleHAiOjE3MTAyMzgxNjd9..."
}
```

### Protected Endpoints (Require valid JWT token)

#### GET /user-profile
Access your user profile (USER and ADMIN roles)
```bash
curl -X GET http://localhost:3000/user-profile \
  -H "Authorization: Bearer <your_access_token>"
```
**Response (200 OK):**
```json
{
  "message": "Welcome to your profile.",
  "user": {
    "userId": "1710234567890",
    "username": "john_doe",
    "role": "USER"
  }
}
```

#### GET /admin-dashboard
Access admin dashboard (ADMIN role required)
```bash
curl -X GET http://localhost:3000/admin-dashboard \
  -H "Authorization: Bearer <admin_token>"
```
**Response (200 OK) - With ADMIN token:**
```json
{
  "message": "Welcome to the Admin Dashboard!"
}
```

**Response (403 Forbidden) - With USER token:**
```json
{
  "message": "Access denied. Required roles: ADMIN"
}
```

### Utility Endpoints

#### GET /health
Health check endpoint
```bash
curl http://localhost:3000/health
```

#### POST /admin/make-admin
Promote a user to ADMIN role (for testing purposes)
```bash
curl -X POST http://localhost:3000/admin/make-admin \
  -H "Content-Type: application/json" \
  -d {
    "username": "john_doe"
  }
```

## Step-by-Step Testing Guide

### Step 1: Register a User
```bash
POST /register
{
  "username": "testuser",
  "password": "testpass123"
}
```
✅ Expected: 201 Created with "User registered successfully!"

### Step 2: Login
```bash
POST /login
{
  "username": "testuser",
  "password": "testpass123"
}
```
✅ Expected: 200 OK with accessToken (JWT)
Save this token for the next steps!

### Step 3: Access User Profile (with valid token)
```bash
GET /user-profile
Header: Authorization: Bearer <token_from_step2>
```
✅ Expected: 200 OK with "Welcome to your profile."

### Step 4: Try Admin Dashboard (with USER token)
```bash
GET /admin-dashboard
Header: Authorization: Bearer <user_token_from_step2>
```
❌ Expected: 403 Forbidden - "Access denied. Required roles: ADMIN"

### Step 5: Promote User to ADMIN
```bash
POST /admin/make-admin
{
  "username": "testuser"
}
```
✅ Expected: 200 OK - User promoted to ADMIN

### Step 6: Login Again to Get New ADMIN Token
```bash
POST /login
{
  "username": "testuser",
  "password": "testpass123"
}
```
✅ Expected: 200 OK with new accessToken (now with ADMIN role)

### Step 7: Access Admin Dashboard (with ADMIN token)
```bash
GET /admin-dashboard
Header: Authorization: Bearer <admin_token_from_step6>
```
✅ Expected: 200 OK - "Welcome to the Admin Dashboard!"

## Security Features Implemented

1. **Password Hashing**: bcryptjs with 10 salt rounds
2. **JWT Tokens**: Secure token-based authentication
3. **Token Expiration**: Tokens expire after 1 hour
4. **Role-Based Access Control**: Different permissions for USER and ADMIN
5. **Authorization Middleware**: Routes protected by role requirements
6. **Request Validation**: Input validation on all endpoints

## Expected Outputs (As Per Lab Requirements)

### 1. POST /register Output
```json
{
  "message": "User registered successfully!"
}
```

### 2. POST /login Output
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 3. GET /user-profile (with valid token)
```json
{
  "message": "Welcome to your profile.",
  "user": {
    "userId": "...",
    "username": "...",
    "role": "USER"
  }
}
```

### 4. GET /admin-dashboard (with USER token)
**Status: 403 Forbidden**
```json
{
  "message": "Access denied. Required roles: ADMIN"
}
```

### 5. GET /admin-dashboard (with ADMIN token)
```json
{
  "message": "Welcome to the Admin Dashboard!"
}
```

## Environment Variables (Production)

For production deployment, create a `.env` file:
```env
PORT=3000
JWT_SECRET=your-very-secret-key-here
JWT_EXPIRATION=1h
```

Then update the secret in `src/auth.controller.ts`:
```typescript
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
```

## Notes

- This project uses an **in-memory mock database** for simplicity
- Data is lost when the server restarts
- For production, integrate with a real database (MongoDB, PostgreSQL, etc.)
- The JWT secret should be kept in environment variables
- Always use HTTPS in production
- Implement rate limiting for login attempts
- Add password strength validation in production

## Author
Belencion

## License
ISC
#   L A B - E E X E R - 3 - I T A S - 5  
 #   L A B - E E X E R - 3 - I T A S - 5  
 