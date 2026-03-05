// =============================================
// server.js — Main Backend Entry Point
// =============================================
// This file:
//  1. Loads environment variables
//  2. Connects to MongoDB
//  3. Sets up Express middleware
//  4. Registers all API routes
//  5. Starts the HTTP server

require('dotenv').config(); // Load .env variables FIRST

const express    = require('express');
const cors       = require('cors');
const connectDB  = require('./config/db');

// ── Connect to database ───────────────────────────────────
connectDB();

const app = express();

// ── Middleware ────────────────────────────────────────────

// Allow our React frontend (port 5173 with Vite) to make API calls here
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

// Parse incoming JSON request bodies (e.g. req.body.email)
app.use(express.json());

// ── API Routes ────────────────────────────────────────────

// User routes: /api/users/register, /api/users/login
app.use('/api/users', require('./routes/userRoutes'));

// Task routes: /api/tasks, /api/tasks/:userId, etc.
app.use('/api/tasks', require('./routes/taskRoutes'));

// ── Health Check ──────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ status: '✅ Smart Task Manager API is running' });
});

// ── Start Server ──────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
