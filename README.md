# 💼 JobPortal - Full Stack MERN Application

A modern, full-stack Job Portal web application built with the **MERN** stack (MongoDB, Express, React, Node.js), styled with **Tailwind CSS**, and bundled with **Vite**.

![JobPortal Banner](https://img.shields.io/badge/Stack-MERN-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## ✨ Features

- **🎨 Modern Pixel-Perfect UI**: Gradient backdrop, responsive glassmorphic cards, intuitive modals, and clean typography matching the project design.
- **🔐 Role-Based Authentication**:
  - **Job Seeker**: Browse available jobs, filter by keyword/location/type, submit applications with contact information & cover notes, track application status.
  - **Employer**: Post new job openings, manage active listings, review candidate applications, and update candidate statuses (*Reviewed*, *Accepted*, *Rejected*).
- **⚡ Instant Zero-Config Setup**:
  - Connects to local MongoDB (`mongodb://127.0.0.1:27017/jobportal`) or MongoDB Atlas.
  - **Automatic In-Memory Fallback**: If local MongoDB isn't running, automatically launches an in-memory database with pre-seeded data for an immediate, fault-free experience!
- **📦 Single-Port Production Serving**: Built-in production support where Express serves the optimized Vite frontend bundle on `http://localhost:5000`.
- **🔍 Real-Time Search & Filtering**: Live search by job title, company name, requirements, work location (Remote, Onsite, etc.), and employment type.

---

## 🗂️ Project Structure

```text
jobportal/
├── client/                     # Frontend (React 19, Vite, Tailwind CSS, Lucide)
│   ├── src/
│   │   ├── components/         # Navbar, Hero, JobCard, Modals (Login, Register, PostJob, Apply)
│   │   ├── context/            # AuthContext (JWT auth & session state)
│   │   ├── utils/              # API fetch client
│   │   ├── App.jsx             # Main dashboard
│   │   └── main.jsx            # Entry point
│   ├── package.json
│   └── vite.config.js
├── server/                     # Backend API (Express, Mongoose, JWT, bcryptjs)
│   ├── config/                 # Database connection & memory fallback
│   ├── middleware/             # JWT auth & role guards
│   ├── models/                 # User, Job, Application schemas
│   ├── routes/                 # Auth, Jobs, Applications endpoints
│   ├── seed.js                 # Automatic seed data matching screenshots
│   ├── index.js                # Express server entry point
│   └── package.json
├── package.json                # Root orchestration scripts
├── .env.example                # Sample environment variables
├── .gitignore
├── home page.pdf               # Original UI design specification
└── README.md
```

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher)

### 2. Installation
Clone the repository and install all dependencies:
```bash
git clone https://github.com/jeevan0345/jobportal.git
cd jobportal
npm run install:all
```

### 3. Run Development Mode
To start both backend API (port 5000) and frontend Vite server (port 5173) with hot reloading:
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser.

### 4. Run Production Mode
To build the frontend and serve everything on a single unified port:
```bash
npm run build
npm start
```
Open **[http://localhost:5000](http://localhost:5000)** in your browser.

---

## 👤 Pre-Seeded Demo Accounts

When running the project for the first time, initial sample jobs and demo accounts are automatically seeded:

| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| **Job Seeker** | `jeevan345@gmail.com` | `password123` | Browse jobs, submit applications, view my applications |
| **Employer** | `employer@jobportal.com` | `password123` | Post new jobs, view applicants, update candidate status |

*(You can also register a new account at any time using the Register modal.)*

---

## 🔌 API Reference

### Authentication (`/api/auth`)
- `POST /api/auth/register` - Create new user account (`name`, `email`, `password`, `role`)
- `POST /api/auth/login` - Authenticate user and receive JWT token
- `GET /api/auth/me` - Get current authenticated user details

### Jobs (`/api/jobs`)
- `GET /api/jobs` - List all jobs (supports `?search=`, `?location=`, `?jobType=`)
- `GET /api/jobs/:id` - Get specific job details
- `POST /api/jobs` - Create a job posting *(Employer only)*
- `GET /api/jobs/my/posted` - List jobs posted by logged-in employer *(Employer only)*
- `DELETE /api/jobs/:id` - Delete a job posting *(Employer only)*

### Applications (`/api/applications`)
- `POST /api/applications` - Apply for a job opening (`jobId`, `name`, `email`, `phone`, `coverLetter`)
- `GET /api/applications/my` - View logged-in user's submitted applications
- `GET /api/applications/job/:jobId` - View applicants for a specific job *(Employer only)*
- `PATCH /api/applications/:id/status` - Update applicant status (`status`: Pending / Reviewed / Accepted / Rejected)

---

## 🛠️ Environment Variables

Copy `.env.example` to `server/.env` if you wish to customize configuration:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/jobportal
JWT_SECRET=jobportal_super_secret_jwt_key_2026
```

---

## 📄 License
This project is licensed under the MIT License.
