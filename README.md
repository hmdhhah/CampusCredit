CampusCredits 🎯
Basic Details
Team Name

Devs

Team Members

P Hamdha – Ansar Women's College

Habeeba M A – Ansar Women's College

Hosted Project Link

https://your-live-link.com

Project Description

CampusCredits is a role-based campus engagement platform that rewards students with credits for participating in or hosting college events. Credits can be redeemed as canteen coupons, creating a structured incentive system that increases student involvement.

The Problem Statement

Students often lack motivation to actively participate in college events, leading to low engagement and reduced campus interaction.

The Solution

A structured credit system where students earn credits for participation and hosting events. Accumulated credits can be converted into controlled, budget-backed canteen coupons.

Technical Details
Technologies/Components Used

For Software:

Languages: JavaScript

Frontend: React

Backend: Express.js (Node.js)

Authentication: JSON Web Token (JWT)

Libraries: axios, cors, jsonwebtoken

Tools: VS Code, Git, GitHub, Postman

For Hardware:
Not applicable (Web application)

Features

Role-Based Authentication (Admin, Student, Canteen Staff)

Event Creation and Management (Admin control)

Credit Allocation System for student participation

Coupon Generation and Redemption with controlled validation

Implementation
For Software
Installation

Backend:

cd backend
npm install


Frontend:

cd frontend
npm install

Run

Backend:

node server.js


Frontend:

npm start

Project Documentation
Screenshots

Replace with actual images in your repository.

docs/screenshots/login.png
docs/screenshots/dashboard.png
docs/screenshots/events.png


Login Page
Displays role-based login with JWT authentication.

Student Dashboard
Shows credit balance, registered events, and coupon option.

Admin Panel
Allows event creation and credit management.

System Architecture

Frontend (React) → REST API (Express.js) → In-Memory Data Store (Expandable to MongoDB/PostgreSQL)

React handles UI and sends API requests via axios.

Express handles routing, authentication, and business logic.

JWT secures protected routes.

Can be extended with a database for persistence.

Application Workflow

User logs in.

JWT token is issued.

User accesses role-specific dashboard.

Admin creates events.

Student registers and earns credits.

Student redeems credits as coupon.

Canteen validates coupon.

API Documentation

Base URL:
http://localhost:5001/api

POST /login

Description: Authenticates user and returns JWT.

Request Body:

{
  "username": "admin",
  "password": "1234"
}


Response:

{
  "token": "jwt_token_here",
  "role": "admin"
}

GET /events

Description: Returns all events (Protected Route).
Headers:
Authorization: Bearer <token>

Response:

[
  {
    "id": 1,
    "title": "Tech Talk",
    "description": "AI Seminar",
    "date": "2026-02-15",
    "category": "Technical"
  }
]

POST /events

Description: Create event (Admin only).
Headers:
Authorization: Bearer <token>

Request Body:

{
  "title": "Workshop",
  "description": "Web Dev",
  "date": "2026-02-20",
  "category": "Technical"
}

AI Tools Used

Tool Used: ChatGPT

Purpose:

Backend structure design

JWT authentication setup

API structuring

Debugging assistance

Estimated AI Contribution: ~20%
Core logic, system design, and implementation decisions done manually.

Team Contributions

P Hamdha: Backend development, authentication, API design

Habeeba M A: Frontend development, UI implementation, integration

License

MIT License
