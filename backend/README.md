# CivicSetu Backend API

A comprehensive backend API for the CivicSetu civic issue reporting platform built with Node.js, Express, and MongoDB.

## Features

- **User Authentication & Authorization**: JWT-based auth with role-based access control
- **Issue Management**: Create, read, update, delete civic issues with image uploads
- **Geolocation Support**: Location-based issue reporting and nearby issue discovery
- **Voting System**: Upvote/downvote issues to prioritize community concerns
- **Comment System**: Community discussion on reported issues
- **Admin Dashboard**: Comprehensive analytics and user management
- **File Upload**: Image upload support for issue evidence
- **Real-time Statistics**: Dashboard metrics and reporting

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer
- **Security**: Helmet, CORS, Rate Limiting
- **Password Hashing**: bcryptjs

## Project Structure

```
backend/
├── admin/                 # Admin-specific routes and controllers
│   ├── admin.controller.js
│   └── admin.routes.js
├── auth/                  # Authentication related files
│   ├── auth.controller.js
│   ├── auth.middleware.js
│   └── auth.routes.js
├── config/                # Configuration files
│   └── database.js
├── issues/                # Issue management feature
│   ├── issue.controller.js
│   ├── issue.model.js
│   └── issue.routes.js
├── user/                  # User management feature
│   ├── user.controller.js
│   ├── user.model.js
│   └── user.routes.js
├── utils/                 # Utility functions
│   ├── errorHandler.js
│   ├── fileUpload.js
│   └── validation.js
├── uploads/               # Uploaded files directory
├── .env                   # Environment variables
├── package.json
├── seed.js               # Database seeding script
└── server.js             # Main server file
```

## Installation

1. **Clone the repository and navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Update the `.env` file with your configuration:
   ```env
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/CivicSetu
   JWT_SECRET=your-super-secret-jwt-key
   FRONTEND_URL=http://localhost:5173
   ```

4. **Start MongoDB**:
   Make sure MongoDB is running on your system.

5. **Seed the database** (optional):
   ```bash
   npm run seed
   ```

6. **Start the server**:
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - User registration
- `POST /login` - User login
- `GET /profile` - Get current user profile
- `PUT /change-password` - Change password
- `POST /logout` - Logout user

### Users (`/api/users`)
- `GET /profile` - Get user profile
- `PUT /profile` - Update user profile
- `POST /profile/picture` - Upload profile picture
- `GET /` - Get all users (admin only)
- `GET /:id` - Get user by ID (admin only)
- `PUT /:id/status` - Update user status (admin only)

### Issues (`/api/issues`)
- `GET /` - Get all issues (with filtering and pagination)
- `POST /` - Create new issue (with image upload)
- `GET /:id` - Get issue by ID
- `PUT /:id` - Update issue
- `DELETE /:id` - Delete issue
- `POST /:id/vote` - Vote on issue
- `POST /:id/comments` - Add comment to issue
- `GET /user/my-issues` - Get current user's issues
- `PUT /:id/assign` - Assign issue (admin only)

### Admin (`/api/admin`)
- `GET /stats` - Get admin dashboard statistics
- `GET /analytics` - Get detailed analytics
- `GET /metrics` - Get system performance metrics
- `GET /export` - Export data for reports
- `POST /alerts` - Send system alerts

## Default Admin Account

After running the seed script, you can login with:
- **Email**: admin@civicsetu.com
- **Password**: admin123

## Sample User Account

- **Email**: rajesh.kumar@example.com
- **Password**: password123

## Features in Detail

### Issue Management
- **Categories**: Cleaning, Infrastructure, Repairs, Safety, Utilities, Transportation, Other
- **Priorities**: Low, Normal, Medium, High, Critical
- **Statuses**: Pending, In Progress, Resolved, Closed, Rejected
- **Geolocation**: Automatic location detection and nearby issue discovery
- **File Upload**: Support for multiple image uploads per issue

### User Roles
- **Citizen**: Can report issues, vote, and comment
- **Admin**: Full access to all features including user management
- **Moderator**: Can manage issues and moderate content

### Security Features
- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting
- CORS protection
- Input validation and sanitization
- File upload restrictions

### Analytics & Reporting
- Issue statistics by category, priority, and status
- User engagement metrics
- Geographic distribution of issues
- Resolution time analytics
- System performance metrics

## API Response Format

All API responses follow a consistent format:

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {
    // Response data here
  }
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error message here"
}
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `MONGO_URI` | MongoDB connection string | mongodb://127.0.0.1:27017/CivicSetu |
| `JWT_SECRET` | JWT signing secret | Required |
| `JWT_EXPIRES_IN` | JWT expiration time | 7d |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:5173 |
| `NODE_ENV` | Environment mode | development |

## Development

1. **Install nodemon** for development:
   ```bash
   npm install -g nodemon
   ```

2. **Run in development mode**:
   ```bash
   npm run dev
   ```

3. **Database seeding**:
   ```bash
   npm run seed
   ```

## Deployment

1. Update environment variables for production
2. Set `NODE_ENV=production`
3. Use a production MongoDB instance
4. Configure proper CORS settings
5. Set up reverse proxy (nginx) if needed
6. Use PM2 or similar for process management

## Contributing

1. Follow the existing code structure
2. Use feature-based folder organization
3. Add proper error handling
4. Include input validation
5. Write meaningful commit messages

## License

This project is licensed under the ISC License.