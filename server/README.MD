# TaskTrack API — Day 6 

A beginner-friendly REST API for managing users and tasks, built as part of Node.js backend training. The project demonstrates Express routing, middleware, MongoDB connectivity and Mongoose CRUD operations using an MVC architecture.

## Tech Stack

- Node.js and Express.js
- MongoDB Atlas and Mongoose
- dotenv and express-rate-limit
- Postman for API testing
- Git and GitHub

## Project Structure

```text
server/
├── config/
│   └── db.js
├── controller/
│   ├── user.controller.js
│   └── task.controller.js
├── middleware/
│   ├── auth.js
│   ├── logger.js
│   ├── rateLimiter.js
│   └── errorHandlers.js
├── model/
│   ├── user.model.js
│   └── task.model.js
├── routes/
│   ├── user.route.js
│   └── task.route.js
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

### 3. Start the server

```bash
npm run dev
```

Base URL: `http://localhost:8080`

## Authentication

All user and task endpoints require the following request header:

```text
x-api-key: your_api_key
```

For JSON request bodies, also use `Content-Type: application/json`. The health endpoint `/` is public. This shared API key is for training purposes, not production user authentication or authorization.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/` | Server health check |
| POST | `/api/users` | Create a user |
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get a user by ID |
| GET | `/api/users/:id/tasks` | Get tasks belonging to a user |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks?status=pending&priority=high` | Filter tasks |
| GET | `/api/tasks/:id` | Get a task by ID |
| PATCH | `/api/tasks/:id` | Update a single task |
| PATCH | `/api/tasks/bulk` | Update multiple tasks by status |
| DELETE | `/api/tasks/:id` | Delete a single task |
| DELETE | `/api/tasks/bulk?status=completed` | Delete multiple tasks by status |

## Sample Requests

### Create a user — POST `/api/users`

```json
{
  "name": "Rahul",
  "email": "rahul@example.com"
}
```

### Create a task — POST `/api/tasks`

```json
{
  "userId": "YOUR_ACTUAL_USER_ID",
  "title": "Learn Express Routing",
  "description": "Complete Day 6 training",
  "status": "pending",
  "priority": "high"
}
```

Replace `YOUR_ACTUAL_USER_ID` with the `_id` returned when creating or fetching a user.

### Update a task — PATCH `/api/tasks/:id`

```json
{
  "status": "in-progress",
  "priority": "low"
}
```

Replace `:id` with an actual task `_id`, not a user ID.

### Bulk update — PATCH `/api/tasks/bulk`

```json
{
  "oldStatus": "pending",
  "newStatus": "completed"
}
```

### Delete tasks

- Single: `DELETE /api/tasks/:id`
- Bulk: `DELETE /api/tasks/bulk?status=completed`

No request body is required for these delete operations. Bulk operations affect matching tasks across all users; use disposable test data. Static bulk routes are registered before dynamic ID routes for the same HTTP method.

## Database Design

### User

- Name and email
- MongoDB-generated `_id`

### Task

| Field | Type / Validation |
| --- | --- |
| userId | Required ObjectId referencing User |
| title | Required string, trimmed, minimum 3 characters |
| description | Optional trimmed string |
| status | pending, in-progress, completed; default pending |
| priority | low, medium, high; default medium |
| created_at | Automatic creation timestamp |
| updated_at | Automatic update timestamp |

Task indexes: `userId`, `status`, `priority`. Mongoose pre-save and post-save hooks log task persistence for debugging.

## Middleware

- Request logger: logs HTTP method and URL.
- Authentication: checks the `x-api-key` header on protected routes.
- Rate limiter: restricts requests within a configured time window.
- Body parsers: support JSON and URL-encoded form data.
- Centralized error handler: handles validation, invalid IDs, duplicate values and unexpected errors.
- Custom 404 handler: returns JSON for unmatched routes.

## Expected HTTP Status Codes

| Code | Meaning |
| --- | --- |
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request or validation failure |
| 401 | Missing or incorrect API key |
| 404 | Resource or route not found |
| 409 | Duplicate value conflict |
| 429 | Rate limit exceeded |
| 500 | Internal server error |

## Training Checklist

### Day 6 — Basic API Routing & Datebase connectivity

- [x] Basic CRUD API routes
- [x] Request logging middleware
- [x] Modular routing using express.Router
- [x] Route parameters
- [x] JSON and form data parsing
- [x] Basic error handling
- [x] Nested routes
- [x] Query parameter filtering
- [x] Rate limiting
- [x] Route protection middleware
- [x] Connect MongoDB using Mongoose
- [x] Create a database programmatically
- [x] Create collections and insert documents
- [x] Database CRUD operations
- [x] find() and findOne()
- [x] updateOne() and updateMany()
- [x] deleteOne() and deleteMany()
- [x] Schema validation
- [x] Database indexes
- [x] Mongoose debugging middleware

## Testing

Manual testing was performed using Postman and MongoDB Compass, covering user and task endpoints, single and bulk updates/deletes, middleware, schema validation and database indexes. The training checklist is complete based on the developer's reported verification. No automated test suite is documented.

## Author
Aditya Kumar

