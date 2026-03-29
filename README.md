# Intro to Backend

A RESTful API built with Node.js, Express, and MongoDB — covering user authentication and post management. This is my Day 1 project while learning backend development.

## Tech Stack

- **Runtime** — Node.js
- **Framework** — Express.js v5
- **Database** — MongoDB with Mongoose
- **Auth** — bcrypt password hashing
- **Environment** — dotenv

## Project Structure

```
src/
├── config/
│   ├── constants.js        # Global constants (DB name)
│   └── database.js         # MongoDB connection
├── controllers/
│   ├── user.controllers.js # Register, login, logout logic
│   └── post.controllers.js # CRUD logic for posts
├── models/
│   ├── user.models.js      # User schema with bcrypt hooks
│   └── post.models.js      # Post schema
├── routes/
│   ├── user.routes.js      # /api/v1/users routes
│   └── post.routes.js      # /api/v1/posts routes
├── app.js                  # Express app setup
└── index.js                # Server entry point
```

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or MongoDB Atlas)

### Installation

```bash
# Clone the repo
git clone https://github.com/rudrapratapsingh26/intro-to-backend.git
cd intro-to-backend

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/intro-to-backend
PORT=8000
```

For MongoDB Atlas, replace the URI with your connection string:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/intro-to-backend
```

### Run the Server

```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

Server runs on `http://localhost:8000`

---

## API Reference

### Users

#### Register a user

```http
POST /api/v1/users/register
```

**Request body:**
```json
{
  "username": "rudra",
  "email": "rudra@example.com",
  "password": "secret123"
}
```

**Response `201`:**
```json
{
  "message": "User registered",
  "user": {
    "id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "email": "rudra@example.com",
    "username": "rudra"
  }
}
```

---

#### Login

```http
POST /api/v1/users/login
```

**Request body:**
```json
{
  "email": "rudra@example.com",
  "password": "secret123"
}
```

**Response `200`:**
```json
{
  "message": "Login successful",
  "user": {
    "id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "email": "rudra@example.com",
    "username": "rudra"
  }
}
```

---

#### Logout

```http
POST /api/v1/users/logout
```

**Request body:**
```json
{
  "email": "rudra@example.com"
}
```

**Response `200`:**
```json
{
  "message": "Logout successful"
}
```

---

### Posts

#### Create a post

```http
POST /api/v1/posts
```

**Request body:**
```json
{
  "name": "My First Post",
  "description": "This is the description",
  "age": 25
}
```

**Response `201`:**
```json
{
  "message": "Post created successfully",
  "post": {
    "_id": "64f1a2b3c4d5e6f7a8b9c0d2",
    "name": "My First Post",
    "description": "This is the description",
    "age": 25,
    "createdAt": "2025-04-01T10:00:00.000Z"
  }
}
```

---

#### Get all posts

```http
GET /api/v1/posts
```

**Response `200`:**
```json
{
  "message": "Posts retrieved successfully",
  "post": [...]
}
```

---

#### Update a post

```http
PATCH /api/v1/posts/:id
```

**Request body** (any field to update):
```json
{
  "description": "Updated description"
}
```

**Response `200`:**
```json
{
  "message": "Post updated successfully",
  "post": { ... }
}
```

---

#### Delete a post

```http
DELETE /api/v1/posts/:id
```

**Response `200`:**
```json
{
  "message": "Post deleted successfully"
}
```

---

## Error Responses

All endpoints return consistent error responses:

| Status | Meaning |
|--------|---------|
| `400` | Bad request — missing or invalid fields |
| `404` | Resource not found |
| `500` | Internal server error |

**Example error:**
```json
{
  "message": "All the fields are required"
}
```

---

## What I Learned Building This

- Setting up an Express server with modular MVC structure
- Connecting to MongoDB using Mongoose
- Designing schemas with validation (required, trim, min/maxlength)
- Password hashing with bcrypt using pre-save hooks
- Building RESTful routes with proper HTTP status codes
- Separating concerns across config, models, controllers, and routes
- Using ES Modules (`import`/`export`) in Node.js
- Environment variable management with dotenv

---

## Upcoming Features (Project 2)

- [ ] JWT authentication — protect routes with tokens
- [ ] URL Shortener — redirect logic, click tracking, expiry dates
- [ ] Input validation with Zod

---

## Author

**Rudra Pratap Singh** — 1st year BTech student learning full-stack development.

- GitHub: [@rudrapratapsingh26](https://github.com/rudrapratapsingh26)
