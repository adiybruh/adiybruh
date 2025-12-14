# Task API

A comprehensive REST API for managing tasks built with Express.js and SQLite using Sequelize ORM.

## Features

- **CRUD Operations**: Create, read, update, and delete tasks
- **Task Status Management**: Toggle completion status
- **Pagination & Sorting**: Efficient data retrieval with pagination
- **Validation**: Request validation with express-validator
- **Authentication**: Lightweight authentication with user token support
- **Rate Limiting**: API rate limiting for security
- **Testing**: Comprehensive test suite with Jest and Supertest
- **Database**: SQLite database with automatic migrations

## Quick Start

### Installation

```bash
npm install
```

### Database Setup

```bash
# Run initial migrations
npm run migrate
```

### Start Development Server

```bash
# Start server
npm start

# Or with nodemon for development
npm run dev
```

### Run Tests

```bash
# Run test suite
npm test

# Watch tests for development
npm run test:watch
```

## API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication
The API uses a light-weight authentication system. Include one of the following:

**Option 1: Authorization Header**
```
Authorization: Bearer dXNlcjE=  # user1 encoded in base64
```

**Option 2: No header (uses default user)**
If no authentication is provided, the API will use a default user (ID: 1).

### Endpoints

#### Health Check
- **GET** `/health`
- **Description**: Check API status
- **Response**:
```json
{
  "success": true,
  "message": "Task API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### Get All Tasks
- **GET** `/tasks`
- **Description**: Retrieve paginated list of tasks
- **Query Parameters**:
  - `page` (optional): Page number (default: 1)
  - `limit` (optional): Items per page (default: 10, max: 100)
  - `sort` (optional): Sort field (created_at, updated_at, title, due_date, status)
  - `order` (optional): Sort order (ASC, DESC)
- **Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Task Title",
      "description": "Task description",
      "status": "pending",
      "due_date": "2024-12-31T23:59:59.000Z",
      "user_id": 1,
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "current_page": 1,
    "per_page": 10,
    "total": 25,
    "total_pages": 3
  }
}
```

#### Get Task Statistics
- **GET** `/tasks/stats`
- **Description**: Get task statistics by status
- **Response**:
```json
{
  "success": true,
  "data": {
    "total": 25,
    "by_status": {
      "pending": 10,
      "in_progress": 8,
      "completed": 7
    }
  }
}
```

#### Get Single Task
- **GET** `/tasks/:id`
- **Description**: Retrieve a specific task by ID
- **Parameters**:
  - `id` (required): Task ID (integer)
- **Response**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Task Title",
    "description": "Task description",
    "status": "pending",
    "due_date": "2024-12-31T23:59:59.000Z",
    "user_id": 1,
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Create Task
- **POST** `/tasks`
- **Description**: Create a new task
- **Request Body**:
```json
{
  "title": "New Task",
  "description": "Task description (optional)",
  "status": "pending",
  "due_date": "2024-12-31T23:59:59.000Z"
}
```
- **Response**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "New Task",
    "description": "Task description",
    "status": "pending",
    "due_date": "2024-12-31T23:59:59.000Z",
    "user_id": 1,
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Update Task
- **PUT** `/tasks/:id`
- **Description**: Update an existing task
- **Parameters**:
  - `id` (required): Task ID (integer)
- **Request Body**: Same as create task (all fields optional)
- **Response**: Same as create task

#### Delete Task
- **DELETE** `/tasks/:id`
- **Description**: Delete a task
- **Parameters**:
  - `id` (required): Task ID (integer)
- **Response**:
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

#### Toggle Task Status
- **POST** `/tasks/:id/toggle`
- **Description**: Toggle task completion status (pending ↔ completed)
- **Parameters**:
  - `id` (required): Task ID (integer)
- **Response**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Task Title",
    "description": "Task description",
    "status": "completed", // Toggled from pending
    "due_date": "2024-12-31T23:59:59.000Z",
    "user_id": 1,
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

### Error Responses

#### 400 Bad Request (Validation Error)
```json
{
  "success": false,
  "error": "Validation failed",
  "details": [
    {
      "field": "title",
      "message": "Title is required and must be between 1 and 255 characters"
    }
  ]
}
```

#### 404 Not Found
```json
{
  "success": false,
  "error": "Task not found"
}
```

#### 429 Too Many Requests (Rate Limited)
```json
{
  "error": "Too many requests from this IP, please try again later."
}
```

#### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Internal server error"
}
```

### Validation Rules

#### Task Fields
- **title**: Required, 1-255 characters
- **description**: Optional, max 2000 characters
- **status**: Optional, one of: `pending`, `in_progress`, `completed`
- **due_date**: Optional, must be valid ISO 8601 date

#### Pagination
- **page**: Integer ≥ 1 (default: 1)
- **limit**: Integer 1-100 (default: 10)
- **sort**: One of: `created_at`, `updated_at`, `title`, `due_date`, `status`
- **order**: One of: `ASC`, `DESC`

## Database Schema

### Tasks Table
```sql
CREATE TABLE tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status ENUM('pending', 'in_progress', 'completed') DEFAULT 'pending',
  due_date DATETIME,
  user_id INTEGER NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
);
```

### Indexes
- `tasks_user_id`: For user-scoped queries
- `tasks_status`: For status-based filtering
- `tasks_due_date`: For due date sorting

## Rate Limiting
- **Limit**: 100 requests per 15 minutes per IP
- **Headers**: Rate limit info included in response headers

## Testing
The test suite covers:
- Happy path scenarios
- Validation errors
- Authentication scenarios
- Pagination and sorting
- Error handling
- Rate limiting
- Task CRUD operations
- Status toggling

## Architecture

### Project Structure
```
src/
├── app.js              # Express app setup
├── controllers/        # Request handlers
│   └── taskController.js
├── middleware/         # Custom middleware
│   ├── auth.js        # Authentication
│   └── validation.js  # Request validation
├── models/            # Database models
│   ├── Task.js       # Task model
│   └── index.js      # Model initialization
├── routes/            # API routes
│   └── taskRoutes.js # Task routes
├── services/          # Business logic
│   └── taskService.js
└── tests/            # Test suite
    └── task.test.js
```

### Technology Stack
- **Framework**: Express.js 4.x
- **Database**: SQLite with Sequelize ORM
- **Validation**: express-validator
- **Testing**: Jest + Supertest
- **Security**: Helmet, CORS, Rate Limiting
- **Logging**: Morgan

### Key Features
- **User-scoped tasks**: Tasks are associated with users
- **Idempotent updates**: Safe concurrent updates
- **Pagination**: Efficient large dataset handling
- **Sorting**: Multiple sort options
- **Validation**: Comprehensive input validation
- **Error handling**: Structured error responses
- **Rate limiting**: API protection
- **Testing**: High test coverage

## Development

### Adding New Features
1. Create service methods in `src/services/taskService.js`
2. Add controller methods in `src/controllers/taskController.js`
3. Define routes in `src/routes/taskRoutes.js`
4. Add validation rules in `src/middleware/validation.js`
5. Write tests in `src/tests/task.test.js`

### Database Changes
1. Create migration file in `migrations/`
2. Update model in `src/models/Task.js`
3. Run `npm run migrate`

## Production Considerations
- Replace SQLite with PostgreSQL/MySQL
- Implement proper JWT authentication
- Add database migrations system (Sequelize CLI)
- Add logging (Winston)
- Add monitoring and health checks
- Implement proper error tracking
- Add API documentation (Swagger/OpenAPI)
- Consider caching layer (Redis)
- Add input sanitization for XSS protection