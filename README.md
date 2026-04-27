# 🚀 Portfolio Website — Full Stack

A modern, minimalist portfolio website built with **React** (frontend), **Node.js/Express** (backend), and **SQLite** (database).

---

## 📁 Project Structure

```
portfolio/
├── backend/          # Node.js + Express API
│   ├── server.js     # Entry point
│   ├── database.js   # SQLite setup & seed data
│   ├── middleware/
│   │   └── auth.js   # JWT authentication
│   └── routes/
│       ├── auth.js   # Login / register
│       └── portfolio.js  # CRUD for all sections
│
└── frontend/         # React SPA
    └── src/
        ├── App.js
        ├── context/AuthContext.js
        ├── components/Navbar.js
        └── pages/
            ├── Home.js       # Public portfolio
            ├── Login.js      # Admin login
            └── Dashboard.js  # Admin panel
```

---

## ⚡ Quick Start

### 1. Install & run the backend

```bash
cd backend
npm install
npm start
```

API runs at: **http://localhost:5000**

### 2. Install & run the frontend

```bash
cd frontend
npm install
npm start
```

App opens at: **http://localhost:3000**

---

## 🔐 Default Login Credentials

| Field    | Value                    |
|----------|--------------------------|
| Email    | `admin@portfolio.com`    |
| Password | `admin123`               |

> **Change your password** in the Dashboard after first login!

---

## 🌐 Pages & Routes

| URL              | Description                        |
|------------------|------------------------------------|
| `/`              | Public portfolio (home page)       |
| `/login`         | Admin login                        |
| `/dashboard`     | Overview stats                     |
| `/dashboard/profile`    | Edit name, bio, links       |
| `/dashboard/projects`   | Manage projects             |
| `/dashboard/skills`     | Manage skills & levels      |
| `/dashboard/experience` | Manage work history         |
| `/dashboard/messages`   | View contact form messages  |

---

## 🛠️ Tech Stack

| Layer     | Technology                   |
|-----------|------------------------------|
| Frontend  | React 18, React Router 6     |
| Styling   | Pure CSS (no framework)      |
| Backend   | Node.js, Express 4           |
| Database  | SQLite via better-sqlite3    |
| Auth      | JWT + bcryptjs               |
| Icons     | Lucide React                 |

---

## 📡 API Endpoints

### Auth
- `POST /api/auth/login` — Login
- `GET  /api/auth/me` — Get current user (protected)
- `PUT  /api/auth/password` — Change password (protected)

### Portfolio (public)
- `GET /api/profile`
- `GET /api/projects`
- `GET /api/skills`
- `GET /api/experience`
- `POST /api/contact`

### Portfolio (protected — requires JWT)
- `PUT /api/profile`
- `POST/PUT/DELETE /api/projects/:id`
- `POST/PUT/DELETE /api/skills/:id`
- `POST/PUT/DELETE /api/experience/:id`
- `GET/PUT/DELETE /api/messages/:id`

---

## 🎨 Customization

1. **Edit your info**: Log in → Dashboard → Profile
2. **Add projects**: Dashboard → Projects → Add Project
3. **Update skills**: Dashboard → Skills
4. **Change colors**: Edit `frontend/src/index.css` CSS variables

---

## 🔒 Security Notes

- Change `JWT_SECRET` in `backend/server.js` for production
- Use environment variables for secrets: `process.env.JWT_SECRET`
- Add HTTPS in production (e.g., via nginx or a reverse proxy)
