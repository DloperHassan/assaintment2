1.Project Name & Live URL.: https://assaintment2.vercel.app/

2Features & Technology Stack:

Features:
Role-based Access Control

Admin → can view all bookings, update status to returned.

Customer → can view only their own bookings, cancel their booking.

JWT Authentication

Secure endpoints with Authorization: Bearer <jwt_token>.

Booking Management

Create, retrieve, update booking status.

Vehicle Integration

Vehicle info joined in booking responses.

Vehicle availability updated when returned.

PostgreSQL JSON Responses

Use of json_build_object for nested customer/vehicle data.

Error Handling

Clear messages for invalid parameters, unauthorized actions, missing relations.

Technology Stack:
Backend Framework: Node.js  + Express

Database: PostgreSQL

ORM/Query: pg (node-postgres) with raw SQL queries

Authentication: JWT (jsonwebtoken)

Middleware: Role & user extraction from JWT

API Design: RESTful endpoints (/api/v1/bookings)

Language: TypeScript for type safety

3.Setup & Usage Instructions:
npm install
Configure environment variables (.env)

env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db_name
JWT_SECRET=your_secret_key
Database setup

Create tables:

sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(150) UNIQUE,
  role VARCHAR(20) -- 'admin' or 'customer'
);

CREATE TABLE vehicles (
  id SERIAL PRIMARY KEY,
  vehicle_name VARCHAR(100),
  registration_number VARCHAR(50),
  type VARCHAR(50),
  availability_status VARCHAR(20) DEFAULT 'available'
);

CREATE TABLE bookings (
  id SERIAL PRIMARY KEY,
  customer_id INT REFERENCES users(id),
  vehicle_id INT REFERENCES vehicles(id),
  rent_start_date DATE,
  rent_end_date DATE,
  total_price NUMERIC,
  status VARCHAR(20) DEFAULT 'active'
);
Run the server

bash
npm run dev
📖 Usage Instructions
Get All Bookings

GET /api/v1/bookings

Headers: Authorization: Bearer <jwt_token>

Admin → all bookings, Customer → own bookings.

Update Booking

PUT /api/v1/bookings/:id

Headers: Authorization: Bearer <jwt_token>

Body:

Customer: { "status": "cancelled" }

Admin: { "status": "returned" }
