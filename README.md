# Library Management System

## 📚 Overview

The Library Management System is a full-stack web application that enables patrons to search for books, manage personal reading lists, submit borrow requests, and reserve library spaces. Librarians can manage books, genres, borrow requests, and bookings through protected administrative routes.

This project was developed using modern full-stack technologies and demonstrates authentication, authorization, state management, API design, testing, and frontend-backend integration.

---

## 🎯 SDG Alignment

This project contributes to:

### SDG 4 – Quality Education
The system improves access to educational resources by providing an organized digital library platform where users can discover, search, and borrow books.

### SDG 9 – Industry, Innovation and Infrastructure
The application demonstrates the use of scalable web technologies, cloud deployment, secure authentication, and modern software engineering practices.

---

## ✨ Features

### Patron Features

- Browse available books
- Search books by title or author
- Filter books by genre
- View detailed book information
- Create and manage a reading list
- User registration and login
- Submit borrow requests
- Book study spaces
- Protected user routes

### Librarian Features

- Manage books
- Manage genres
- Review borrow requests
- Update borrow request status
- View and manage space bookings
- Role-based route protection

### Security Features

- JWT Authentication
- Password hashing with bcrypt
- Protected API routes
- Role-based authorization using RolesGuard

### Borrow Tracking Features

- Borrow request creation
- Borrow status tracking
- Fine calculation for overdue returns

### Space Booking Features

- Study-room booking form
- Booking conflict prevention
- Protected booking routes

---

## 🛠 Tech Stack

### Frontend

- React
- Vite
- React Router DOM
- Context API
- useReducer
- Local Storage

### Backend

- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL

### Authentication & Security

- JWT
- Passport
- Bcrypt
- RolesGuard
- JwtAuthGuard

### Testing

- Jest
- Supertest

---

## 📂 Project Structure

```text
library-management-system

├── api
│   ├── prisma
│   ├── src
│   │   ├── auth
│   │   ├── books
│   │   ├── genres
│   │   ├── borrow-requests
│   │   ├── bookings
│   │   └── prisma
│   └── test
│
├── client
│   ├── src
│   │   ├── components
│   │   ├── context
│   │   └── pages
│   └── public
│
├── docs
│   └── postman_collection.json
│
├── README.md
├── DEPLOYMENT.md
└── CONTRIBUTIONS.md
```

---

## 🚀 Installation & Setup

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/library-management-system.git
cd library-management-system
```

---

## Backend Setup

Navigate to the backend:

```bash
cd api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
```

Run the development server:

```bash
npm run start:dev
```

Backend runs on:

```text
http://localhost:3000
```

---

## Frontend Setup

Navigate to:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create:

```env
VITE_API_URL=http://localhost:3000
```

Run:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## 🔐 Authentication

### Register

```http
POST /auth/register
```

### Login

```http
POST /auth/login
```

A JWT token is returned upon successful login and stored in localStorage.

---

## 📖 API Endpoints

### Books

```http
GET /books
GET /books/:id
POST /books
PATCH /books/:id
DELETE /books/:id
```

### Genres

```http
GET /genres
GET /genres/:id
POST /genres
PATCH /genres/:id
DELETE /genres/:id
```

### Borrow Requests

```http
POST /borrow-requests
PATCH /borrow-requests/:id
```

### Bookings

```http
POST /bookings
GET /bookings
```

---

## ✅ Testing

Run unit tests:

```bash
npm run test
```

Run e2e tests:

```bash
npm run test:e2e
```

Current test coverage includes:

- Fine calculation logic
- Booking conflict detection
- Protected route logic
- Authentication flows

---

## 📸 Screenshots

### Home Page

_Add screenshot here_

### Book Catalog

_Add screenshot here_

### Book Details

_Add screenshot here_

### Login Page

_Add screenshot here_

### Reading List

_Add screenshot here_

### Space Booking

_Add screenshot here_

### Admin Dashboard

_Add screenshot here_

---

## 🌐 Live Deployment

### Frontend

 https://library-management-system-olive-five.vercel.app/

### Backend

https://library-management-api-4ekp.onrender.com


---


## 📄 License

This project was developed for educational and portfolio purposes.
