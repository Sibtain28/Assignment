# TaskFlow - Backend Developer Intern Assignment

## Project Overview
TaskFlow is a robust, scalable task management application consisting of a secure Node.js/Express backend and a modern Next.js frontend. It demonstrates best practices in REST API design, authentication, role-based access control (RBAC), and scalable architecture.

![License](https://img.shields.io/badge/license-ISC-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D20-green)
![TypeScript](https://img.shields.io/badge/typescript-5.x-blue)

## ✨ Features

- **Authentication**: Secure User Registration & Login with JWT and Bcrypt password hashing.
- **RBAC (Role-Based Access Control)**: Granular permissions for `User` and `Admin` roles.
- **Task Management**: Full CRUD operations for Tasks with status and priority tracking.
- **API Documentation**: Interactive Swagger UI for easy API exploration.
- **Modern UI**: Responsive Next.js 14 frontend with Tailwind CSS and sleek dark mode design.
- **Scalability**: Designed with microservices principles in mind (see [SCALABILITY.md](./SCALABILITY.md)).

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Auth**: JSON Web Tokens (JWT)
- **Language**: TypeScript
- **Docs**: Swagger / OpenAPI

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Library**: React 19
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (Local instance running on `localhost:27017` or Atlas URI)

### Installation

Clone the repository to your local machine.

#### 1. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/backend_intern_db
JWT_SECRET=supersecretkey_dev_only_12345
JWT_EXPIRE=7d
```

Start the backend server:
```bash
npm run dev
# Server runs on http://localhost:5000
# Swagger Docs on http://localhost:5000/api-docs
```

#### 2. Frontend Setup

```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
# App runs on http://localhost:3000
```

---

## 📚 API Documentation

The full API documentation is available via Swagger UI when the backend is running.

**Access**: [http://localhost:5000/api-docs](http://localhost:5000/api-docs)

### Key Endpoints

| Method | Endpoint | Description | Auth |
|:---|:---|:---|:---|
| **POST** | `/api/v1/auth/register` | Register a new user | Public |
| **POST** | `/api/v1/auth/login` | Login user & get Token | Public |
| **GET** | `/api/v1/tasks` | Get all tasks for user | User |
| **POST** | `/api/v1/tasks` | Create a new task | User |
| **PUT** | `/api/v1/tasks/:id` | Update a task | User |
| **DELETE** | `/api/v1/tasks/:id` | Delete a task | User |
| **GET** | `/api/v1/tasks/admin/all` | Get ALL tasks (Admin) | Admin |

---

## 📂 Project Structure

```
.
├── SCALABILITY.md          # Notes on scaling strategies
├── frontend/               # Next.js Frontend
│   ├── app/                # App Router pages (Home, Login, Dashboard)
│   ├── lib/                # API Client & Auth Context
│   └── public/             # Static assets
└── server/                 # Express Backend
    ├── src/
    │   ├── config/         # DB & Swagger Config
    │   ├── middleware/     # Auth & Validation Middleware
    │   ├── models/         # Mongoose Models (User, Task)
    │   ├── routes/         # API Routes (v1)
    │   └── utils/          # Helper functions
    └── package.json
```

## 📈 Scalability

For a detailed look at how this application can be scaled for high traffic, please refer to [SCALABILITY.md](./SCALABILITY.md).

## 📝 License

This project is licensed under the ISC License.
