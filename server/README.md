# Backend Intern Project - Scalable REST API

A comprehensive backend system with user authentication, role-based access control, and task management APIs.

## 🚀 Features

### Authentication & Security
- ✅ User registration and login with JWT authentication
- ✅ Password hashing with bcryptjs
- ✅ Role-based access control (User vs Admin)
- ✅ Secure token management
- ✅ Input validation and sanitization
- ✅ CORS enabled for secure cross-origin requests

### API Features
- ✅ RESTful API design with proper HTTP status codes
- ✅ API versioning (v1)
- ✅ Complete CRUD operations for tasks
- ✅ Error handling and validation
- ✅ Swagger/OpenAPI documentation
- ✅ Comprehensive request/response handling

### Database
- ✅ MongoDB integration with Mongoose
- ✅ Scalable schema design
- ✅ Proper indexing for performance

### Developer Experience
- ✅ TypeScript for type safety
- ✅ Express.js for routing
- ✅ Swagger UI for API documentation
- ✅ Environment configuration with dotenv

## 📋 Prerequisites

- Node.js (v16+)
- MongoDB (local or cloud Atlas)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd backend_intern/server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your values:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/backend_intern_db
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

   For MongoDB Atlas, use:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name
   ```

## 🏃 Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

The server will start on `http://localhost:5000`

## 📚 API Documentation

Swagger UI documentation is available at: `http://localhost:5000/api-docs`

### API Endpoints

#### Authentication (`/api/v1/auth`)

**Register User**
```bash
POST /api/v1/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "username": "john_doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "statusCode": 201
}
```

**Login User**
```bash
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

#### Tasks (`/api/v1/tasks`)

**Get All Tasks**
```bash
GET /api/v1/tasks
Authorization: Bearer <JWT_TOKEN>
```

**Create Task**
```bash
POST /api/v1/tasks
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the backend API",
  "status": "pending",
  "priority": "high",
  "dueDate": "2025-03-01T00:00:00Z"
}
```

**Get Task by ID**
```bash
GET /api/v1/tasks/:id
Authorization: Bearer <JWT_TOKEN>
```

**Update Task**
```bash
PUT /api/v1/tasks/:id
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "status": "completed",
  "priority": "medium"
}
```

**Delete Task**
```bash
DELETE /api/v1/tasks/:id
Authorization: Bearer <JWT_TOKEN>
```

**Get All Tasks (Admin)**
```bash
GET /api/v1/tasks/admin/all
Authorization: Bearer <JWT_TOKEN>
```
(Requires admin role)

## 🔐 Security Features

### Implemented
- **Password Hashing**: bcryptjs with salt rounds
- **JWT Tokens**: Secure token-based authentication
- **Input Validation**: Express-validator for all inputs
- **CORS**: Cross-Origin Resource Sharing configured
- **Environment Variables**: Sensitive data in .env file
- **Middleware**: Authentication and authorization layers
- **Error Handling**: Comprehensive error messages

### Recommendations for Production
- Use HTTPS instead of HTTP
- Implement rate limiting (express-rate-limit)
- Add logging and monitoring
- Use environment-specific configurations
- Implement refresh tokens for better security
- Add request sanitization (express-sanitizer)
- Enable HELMET for HTTP headers protection
- Implement API key management for third-party access

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  username: String (unique, min 3 chars),
  email: String (unique, valid email),
  password: String (hashed, min 6 chars),
  role: String (enum: ['user', 'admin']),
  createdAt: Date,
  updatedAt: Date
}
```

### Tasks Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  title: String (required, 3-100 chars),
  description: String (max 500 chars),
  status: String (enum: ['pending', 'in-progress', 'completed']),
  priority: String (enum: ['low', 'medium', 'high']),
  dueDate: Date (optional),
  createdAt: Date,
  updatedAt: Date
}
```

## 🏗️ Project Structure

```
server/
├── src/
│   ├── config/
│   │   ├── database.ts       # MongoDB connection
│   │   └── swagger.ts        # Swagger configuration
│   ├── middleware/
│   │   ├── auth.ts           # JWT authentication & authorization
│   │   └── validation.ts     # Request validation
│   ├── models/
│   │   ├── User.ts           # User schema
│   │   └── Task.ts           # Task schema
│   ├── routes/
│   │   └── v1/
│   │       ├── auth.ts       # Authentication routes
│   │       └── tasks.ts      # Task CRUD routes
│   ├── utils/
│   │   └── response.ts       # Standardized response helpers
│   └── index.ts              # Application entry point
├── .env.example              # Environment variables template
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## 🔄 API Versioning

The API is versioned using URL paths:
- Current version: `v1` (`/api/v1/...`)
- This allows for backward compatibility when introducing breaking changes
- Future versions can be added as `/api/v2/...`

## 📈 Scalability Considerations

### Current Implementation
- ✅ Modular route structure for easy additions
- ✅ Separated concerns (models, routes, middleware)
- ✅ Database indexing for performance
- ✅ Error handling at multiple levels

### Scaling Recommendations
1. **Caching Layer**
   - Implement Redis for frequently accessed data
   - Cache user sessions and tokens

2. **Load Balancing**
   - Use Nginx or HAProxy for multiple server instances
   - Implement sticky sessions for authenticated users

3. **Database Optimization**
   - Add more strategic indexes
   - Implement database query optimization
   - Consider sharding for large datasets

4. **Microservices**
   - Separate authentication into its own service
   - Create dedicated task management service
   - Use API Gateway pattern

5. **Logging & Monitoring**
   - Implement Winston or Bunyan for logging
   - Use services like Datadog or NewRelic for monitoring
   - Set up performance metrics

6. **Deployment**
   - Docker containerization (see Dockerfile below)
   - Kubernetes orchestration for production
   - CI/CD pipelines (GitHub Actions, Jenkins)

## 🐳 Docker Deployment

### Dockerfile
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 5000

CMD ["npm", "start"]
```

### Docker Compose
```yaml
version: '3.8'

services:
  api:
    build: .
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/backend_intern_db
      - JWT_SECRET=your_secret_key
    depends_on:
      - mongo

  mongo:
    image: mongo:5.0
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

## 📝 Error Handling

All API responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* data */ },
  "statusCode": 200
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error information",
  "statusCode": 400
}
```

## ✅ Testing Checklist

- [ ] Register new user
- [ ] Login with correct credentials
- [ ] Attempt login with incorrect password (should fail)
- [ ] Create task with valid data
- [ ] Create task with invalid data (validation error)
- [ ] Update own task
- [ ] Delete own task
- [ ] Access protected endpoint without token (should fail)
- [ ] Access protected endpoint with invalid token (should fail)
- [ ] Admin access to all tasks
- [ ] Non-admin access to admin endpoints (should fail)

## 🚀 Frontend Integration

The frontend (Next.js) should:
1. Call `/api/v1/auth/register` for user registration
2. Call `/api/v1/auth/login` for user login
3. Store JWT token from response
4. Include token in Authorization header: `Bearer <token>`
5. Call `/api/v1/tasks` endpoints for CRUD operations
6. Handle error responses appropriately

## 📞 Support & Contribution

For issues or suggestions, please create an issue in the repository.

## 📄 License

ISC

---

**Last Updated**: February 5, 2026
