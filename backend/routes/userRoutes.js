// =============================================
// routes/userRoutes.js — User API Routes
// =============================================
// Maps HTTP endpoints to controller functions.

const express    = require('express');
const router     = express.Router();
const { registerUser, loginUser } = require('../controllers/userController');

// POST /api/users/register — Create a new account
router.post('/register', registerUser);

// POST /api/users/login — Sign in and get userId
router.post('/login', loginUser);

module.exports = router;
