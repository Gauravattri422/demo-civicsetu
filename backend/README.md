# CivicSetu Backend API

A Node.js + Express backend API for the CivicSetu civic issue reporting platform.

## Features

- **User Management**: Registration, authentication, and profile management
- **Admin Management**: Corporation/admin registration and management
- **Issue Management**: Create, update, track civic issues with geospatial support
- **Authentication**: JWT-based authentication for users and admins
- **Geospatial Queries**: Location-based issue filtering and assignment
- **Real-time Interactions**: Comments, upvotes, and status updates
- **Role-based Access Control**: Separate permissions for users and admins

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: express-validator
- **Security**: helmet, cors, bcryptjs
- **Other**: compression, morgan, rate limiting

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - User registration
- `POST /register-admin` - Admin registration  
- `POST /login` - User/Admin login
- `POST /send-otp` - Send OTP for phone verification
- `POST /verify-otp` - Verify OTP

### Users (`/api/users`)
- `GET /profile` - Get user profile
- `PUT /profile` - Update user profile
- `GET /issues` - Get user's reported issues
- `GET /stats` - Get user dashboard statistics

### Admin (`/api/admin`)
- `GET /stats` - Get admin dashboard statistics
- `GET /issues` - Get issues assigned to admin
- `PUT /issues/:id/status` - Update issue status
- `PUT /issues/:id/assign` - Assign issue to admin
- `POST /issues/:id/comments` - Add admin comment
- `GET /corporations` - Get all corporations
- `PUT /profile` - Update admin profile

### Issues (`/api/issues`)
- `POST /` - Create new issue (Users only)
- `GET /` - Get all issues (with filtering)
- `GET /:id` - Get single issue
- `PUT /:id/upvote` - Upvote/downvote issue (Users only)
- `POST /:id/comments` - Add comment to issue
- `GET /stats/overview` - Get platform statistics
- `GET /trending` - Get trending issues

## Installation & Setup

1. **Install dependencies**:
   ```bash
   cd backend
   npm install
   ```

2. **Environment Configuration**:
   The `.env` file is already configured with:
   ```
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/CivicSetu
   FRONTEND_URL=http://localhost:5173
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRE=30d
   NODE_ENV=development
   ```

3. **Start MongoDB**:
   Make sure MongoDB is running on your system (default: mongodb://127.0.0.1:27017)

4. **Seed the database** (optional):
   ```bash
   npm run seed
   ```
   This creates sample users, admins, and issues for testing.

5. **Start the server**:
   ```bash
   # Development mode (with nodemon)
   npm run dev
   
   # Production mode
   npm start
   ```

6. **Server will start on**: `http://localhost:3000`

## Sample Login Credentials (after seeding)

### Users:
- **Email**: john@user.local, **Password**: 123456
- **Email**: jane@user.local, **Password**: 123456
- **Email**: rahul@user.local, **Password**: 123456

### Admins:
- **Email**: mumbai@admin.local, **Password**: 123456
- **Email**: delhi@admin.local, **Password**: 123456
- **Email**: bangalore@admin.local, **Password**: 123456

## API Usage Examples

### User Registration
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "username": "johndoe",
    "email": "john@example.com",
    "password": "123456",
    "phone": "+919876543210",
    "age": 30,
    "gender": "male"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "123456"
  }'
```

### Create Issue (requires authentication)
```bash
curl -X POST http://localhost:3000/api/issues \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Broken Street Light",
    "description": "Street light not working since last week",
    "category": "Electricity",
    "priority": "Medium",
    "address": "Main Street, Mumbai",
    "coordinates": [72.8777, 19.0760]
  }'
```

### Get Issues with Filters
```bash
curl "http://localhost:3000/api/issues?category=Infrastructure&status=Pending&page=1&limit=10"
```

## Data Models

### User
- Basic info (name, username, email, phone)
- Address with coordinates
- Issues reported
- Reputation score

### Admin
- Corporation details
- Worker counts by department
- Coverage area (GeoJSON Polygon)
- Issues managed

### Issue
- Title, description, category, priority
- Location (GeoJSON Point)
- Status, assignment, updates
- Upvotes, comments, views
- Urgency score calculation

## Security Features

- **Password Hashing**: bcryptjs for secure password storage
- **JWT Authentication**: Secure token-based auth
- **Rate Limiting**: Prevents abuse
- **CORS Configuration**: Properly configured for frontend
- **Input Validation**: express-validator for request validation
- **Security Headers**: helmet.js for security headers

## Geospatial Features

- **Location-based Queries**: Find issues near specific coordinates
- **Coverage Areas**: Admin coverage areas using GeoJSON Polygons
- **Distance Calculations**: Built-in MongoDB geospatial operators

## Development

- **Logging**: Morgan for HTTP request logging
- **Auto-restart**: Nodemon for development
- **Error Handling**: Centralized error handling middleware
- **Validation**: Comprehensive request validation

## Health Check

Visit `http://localhost:3000/api/health` to check if the server is running.

## Frontend Integration

The API is configured to work with the React frontend running on `http://localhost:5173`. Update the `FRONTEND_URL` in `.env` if your frontend runs on a different port.