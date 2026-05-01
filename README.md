# Ticket Management & Issue Tracking Backend

This is a fully functional backend for a production-style ticket management and issue tracking system built with Node.js, Express, and MongoDB.

## Features

- Ticket CRUD operations
- Ticket status workflow: Open → In Progress → Resolved → Closed
- Ticket assignment endpoint
- Ticket troubleshooting logs
- Centralized error handling
- JWT authentication with support roles
- Request logging
- MVC structure with clear controllers, routes, and models

## Getting Started

1. Copy environment variables:

   ```bash
   copy .env.example .env
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

4. For development with automatic restart:

   ```bash
   npm run dev
   ```

## Required Environment Variables

- `PORT` - HTTP server port
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret for signing JWTs
- `JWT_EXPIRES_IN` - Token expiration (e.g. `7d`)

## API Endpoints

### Auth

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive JWT

### Tickets

- `POST /api/tickets` - Create a ticket
- `GET /api/tickets` - Get all tickets, supports query filters for `status` and `priority`
- `GET /api/tickets/:id` - Get ticket by ID
- `PUT /api/tickets/:id` - Update ticket metadata
- `DELETE /api/tickets/:id` - Delete ticket
- `POST /api/tickets/:id/log` - Add a troubleshooting log entry
- `PATCH /api/tickets/:id/status` - Change ticket status
- `PATCH /api/tickets/:id/assign` - Assign ticket to a user

## Sample Request Data

### Create Ticket

```json
{
  "title": "Unable to access support dashboard",
  "description": "The support dashboard returns a 500 error when loading tickets.",
  "priority": "High",
  "assignedTo": "support.agent@example.com"
}
```

### Add Log Entry

```json
{
  "message": "Checked logs and identified missing database index."
}
```

### Update Status

```json
{
  "status": "In Progress"
}
```

### Assign Ticket

```json
{
  "assignedTo": "dev.team@example.com"
}
```

## Notes

- Use the `Authorization: Bearer <token>` header for all ticket endpoints.
- Status transitions are enforced in a support workflow.
- Logs help maintain troubleshooting history for each issue.
