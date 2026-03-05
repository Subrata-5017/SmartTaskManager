# 🗂️ Smart Task Manager — MERN Stack (Vite Edition)

A full-stack task management app built with **MongoDB · Express · React (Vite) · Node.js** and styled with **Tailwind CSS**.

No JWT tokens — authentication uses a simple userId stored in localStorage.

---

## 📁 Complete Project Structure

```
smart-task-manager/
│
├── backend/
│   ├── config/
│   │   └── db.js                 ← MongoDB connection (Mongoose)
│   ├── controllers/
│   │   ├── userController.js     ← Register & login logic
│   │   └── taskController.js     ← CRUD task logic
│   ├── models/
│   │   ├── User.js               ← User schema + bcrypt hashing
│   │   └── Task.js               ← Task schema
│   ├── routes/
│   │   ├── userRoutes.js         ← /api/users endpoints
│   │   └── taskRoutes.js         ← /api/tasks endpoints
│   ├── .env.example              ← Environment variable template
│   ├── package.json
│   └── server.js                 ← Express app entry point
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── AddTaskForm.jsx   ← Create task UI
    │   │   ├── TaskCard.jsx      ← Individual task card
    │   │   └── TaskList.jsx      ← Filtered task grid
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   └── Dashboard.jsx     ← Main app page
    │   ├── utils/
    │   │   └── api.js            ← Axios instance
    │   ├── App.jsx               ← Routes + PrivateRoute guard
    │   ├── index.css             ← Tailwind directives + custom styles
    │   └── main.jsx              ← React entry point
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    └── vite.config.js
```

---

## ⚙️ Prerequisites

| Tool     | Min version | Install from              |
|----------|------------|---------------------------|
| Node.js  | v18+       | https://nodejs.org        |
| npm      | v9+        | Comes with Node           |
| MongoDB  | Any        | https://mongodb.com/atlas |
| VS Code  | Any        | https://code.visualstudio.com |

---

## 🚀 Setup & Run (Step by Step)

### 1 — Open the project in VS Code

```
File → Open Folder → select the smart-task-manager folder
```

### 2 — Set up the Backend

Open the **VS Code integrated terminal** (`Ctrl+`` ` or `View → Terminal`):

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:

```env
# Local MongoDB (if MongoDB is installed on your machine)
MONGO_URI=mongodb://localhost:27017/smart-task-manager

# OR MongoDB Atlas (free cloud — recommended for beginners)
# MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/smart-task-manager

PORT=5000
```

Start the backend:

```bash
npm run dev     # uses nodemon — auto-restarts on file changes
```

You should see:
```
🚀 Server running at http://localhost:5000
✅ MongoDB Connected: localhost
```

### 3 — Set up the Frontend

Open a **second terminal tab** (click `+` in the terminal panel):

```bash
cd frontend
npm install
npm run dev
```

You should see:
```
  VITE v5.x  ready in 300 ms
  ➜  Local:   http://localhost:5173/
```

### 4 — Open the app

Visit **http://localhost:5173** in your browser.

---

## 🔗 API Reference

### User Routes

| Method | Endpoint                | Body                          | Returns              |
|--------|-------------------------|-------------------------------|----------------------|
| POST   | `/api/users/register`   | `{name, email, password}`     | `{userId, name, email}` |
| POST   | `/api/users/login`      | `{email, password}`           | `{userId, name, email}` |

### Task Routes

| Method | Endpoint                        | Body / Params                  | Returns         |
|--------|---------------------------------|-------------------------------|-----------------|
| GET    | `/api/tasks/:userId`            | —                             | Array of tasks  |
| POST   | `/api/tasks`                    | `{userId, title, deadline?}`  | New task object |
| DELETE | `/api/tasks/:taskId`            | —                             | Success message |
| PUT    | `/api/tasks/:taskId/complete`   | —                             | Updated task    |

---

## 🔐 How Auth Works (No JWT)

1. User registers → server hashes password with bcrypt, saves user, returns `userId`
2. Frontend stores `userId` in `localStorage`
3. Every task request includes `userId` in the URL or request body
4. To "logout", the frontend clears `localStorage`

> **Note for production:** This simple approach is fine for learning. For real apps, use JWT or sessions to prevent other users from guessing userIds.

---

## 🛠️ VS Code Recommended Extensions

- **ESLint** — JavaScript error highlighting
- **Prettier** — Auto-format on save
- **Tailwind CSS IntelliSense** — Autocomplete for Tailwind classes
- **MongoDB for VS Code** — Browse your database visually
- **Thunder Client** — Test API endpoints inside VS Code

---

## 🐛 Common Issues

**Backend won't start — "Cannot connect to MongoDB"**
- Make sure MongoDB is running locally (`mongod` in terminal), OR
- Use a MongoDB Atlas connection string in `.env`

**Frontend shows blank / API errors**
- Confirm backend is running on port 5000
- The Vite proxy in `vite.config.js` handles the `/api` → `localhost:5000` forwarding

**"Port already in use"**
- Change `PORT=5001` in backend `.env`, and update `proxy.target` in `vite.config.js`

**Tailwind styles not applying**
- Run `npm install` in the frontend folder
- Make sure `postcss.config.js` and `tailwind.config.js` are present

---

## ✅ Feature Checklist

- [x] User registration with bcrypt password hashing
- [x] User login returning userId
- [x] userId stored in localStorage (no JWT)
- [x] Create tasks with title + optional deadline
- [x] Delete tasks
- [x] Toggle task completion (pending ↔ completed)
- [x] View all tasks for a user
- [x] Overdue task detection + red highlighting
- [x] Dashboard stats: total / completed / pending / overdue
- [x] Filter tabs: All / Pending / Completed / Overdue
- [x] Responsive layout with Tailwind CSS
- [x] Protected dashboard route (redirects to login if not authenticated)
