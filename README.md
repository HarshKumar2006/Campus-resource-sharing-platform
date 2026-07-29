# CampusHub — College Resource Sharing Platform
**Full-Stack MERN Application (React.js, Node.js, Express.js, MongoDB, RESTful APIs, JWT, RBAC)**

An enterprise-grade, centralized college study material and resource sharing platform built with the MERN stack. Designed to streamline academic collaboration through algorithmic content curation, dynamic tagging, and role-based moderation.

---

## 🚀 Key Features

### 1. Centralized Study Repository
- Share notes, previous year question papers (PYQs), lab manuals, video lecture playlists, and reference links.
- Filter by **Semester**, **Subject/Course**, **Category**, and **Tags**.

### 2. Algorithmic Content Curation System
- **Ranking Algorithm:** Uses a HackerNews-inspired time-decay gravity algorithm combined with a Wilson confidence interval to rank study materials.
- **Vote System:** Upvote/downvote tracking with double-vote prevention.
- **Discussion Threads:** Nested commenting system for peer Q&A and resource review.

### 3. Dynamic Search & Tagging
- Full-text MongoDB indexing across titles, descriptions, subjects, and tags.
- Interactive tag badges for instant filtering and discovery.

### 4. Role-Based Access Control (RBAC) & Moderation
- **Roles Supported:** `student`, `moderator`, `admin`.
- **Admin Dashboard:**
  - Review pending submissions before they go live (`pending` ➔ `approved` / `rejected`).
  - Audit logs and content removal.
  - User role promotion and ban management.

---
![CampusHub Home Screen](./assets/home.png)
## 🛠️ Tech Stack
- **Frontend:** React 18 (Vite), Tailwind CSS, Axios, React Router v6, Lucide Icons
- **Backend:** Node.js, Express.js, Mongoose (MongoDB ODM), JWT (JSON Web Tokens), Bcrypt.js
- **Database:** MongoDB (with full-text search & aggregation pipelines)

---

## 📁 Project Structure
```
college-resource-sharing-platform/
├── backend/
│   ├── config/          # Database connection
│   ├── controllers/     # Route handlers (Auth, Resource, Comment, Admin)
│   ├── middleware/      # JWT Auth & RBAC role checkers
│   ├── models/          # Mongoose Schemas (User, Resource, Comment, Vote)
│   ├── routes/          # Express API route definitions
│   ├── utils/           # Algorithmic ranking calculation
│   ├── server.js        # Server entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # Navbar, ResourceCard, VoteButtons, TagBadge, SearchBar
│   │   ├── context/     # AuthContext (JWT session management)
│   │   ├── pages/       # Home, ResourceDetail, CreateResource, AdminDashboard, Auth
│   │   ├── services/    # Axios API client with token interceptors
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── sample_data/
    └── seed.js          # Seeder script with sample engineering subjects & users
```

---

## ⚡ Quick Start & Installation

### Step 1: Clone & Configure Backend
```bash
cd backend
npm install
cp .env.example .env
# Ensure MongoDB is running locally or set MONGODB_URI to your Atlas cluster
npm run dev
```

### Step 2: Seed Sample Engineering & College Data (Optional)
```bash
cd sample_data
node seed.js
```
*Creates sample accounts:*
- **Admin:** `admin@college.edu` | Password: `Password123!`
- **Student:** `student@college.edu` | Password: `Password123!`

### Step 3: Run React Frontend
```bash
cd frontend
npm install
npm run dev
```
Open your browser at `http://localhost:5173`.

---

## 🔌 RESTful API Endpoints Summary

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register student account |
| POST | `/api/auth/login` | Public | Login and receive JWT token |
| GET | `/api/resources` | Public | Get curated resources (search, tag, sort) |
| POST | `/api/resources` | Authenticated | Submit a new study resource |
| POST | `/api/resources/:id/vote` | Authenticated | Upvote or downvote resource |
| GET | `/api/admin/pending` | Admin/Mod | Get resources awaiting moderation |
| PATCH | `/api/admin/resources/:id/status`| Admin/Mod | Approve or reject a resource |
