Start server
`npm run start`

Test User Auth (if you already have auth routes)
Register (if you implemented it)

POST http://localhost:3000/api/auth/register

{
  "name": "admin",
  "email": "admin@test.com",
  "password": "password123",
  "role": "admin"
}

Login

POST http://localhost:3000/api/auth/login

{
  "email": "admin@test.com",
  "password": "password123"
}


👉 Copy the token from the response.
In Postman, set Authorization → Bearer Token → paste token.

2. Events API
Create Event

POST http://localhost:3000/api/events/new

{
  "title": "AI Conference 2025",
  "description": "A deep dive into artificial intelligence and machine learning.",
  "date": "2025-09-15T09:00:00Z",
  "location": "Addis Ababa, Ethiopia",
  "capacity": 100
}

Get All Events (Organizer only)

GET http://localhost:3000/api/events/

Get Single Event

GET http://localhost:3000/api/events/<eventId>

Update Event

PUT http://localhost:3000/api/events/<eventId>

{
  "title": "AI Conference 2025 (Updated)",
  "capacity": 120
}

3. Registrations API
Register User for Event

POST http://localhost:3000/api/registrations/new

{
  "eventId": "<eventId>",
  "userId": "<userId>"
}

Get All Registrations (Organizer only)

GET http://localhost:3000/api/registrations/

Get Registrations for a User

GET http://localhost:3000/api/registrations/<userId>

Cancel Registration

DELETE http://localhost:3000/api/registrations/<registrationId>