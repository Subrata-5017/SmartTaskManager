// =============================================
// controllers/userController.js — User Logic
// =============================================
// Contains the actual business logic for auth.
// Routes just call these functions.

const User = require('../models/User');

// ── POST /api/users/register ───────────────────────────────
// Creates a new user account.
// Returns the userId so the frontend can store it right away.
const registerUser = async (req, res) => {
  // Destructure the request body
  const { name, email, password } = req.body;

  try {
    // Basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please fill in all fields' });
    }

    // Check if email is already taken
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: 'An account with this email already exists' });
    }

    // Create user — password hashing is handled in the model's pre-save hook
    const user = await User.create({ name, email, password });

    // Respond with the info the frontend needs
    res.status(201).json({
      userId: user._id,   // Frontend stores this in localStorage
      name:   user.name,
      email:  user.email,
    });

  } catch (error) {
    console.error('Register error:', error.message);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// ── POST /api/users/login ──────────────────────────────────
// Verifies credentials and returns the userId.
// No JWT — the frontend just stores userId in localStorage.
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Look up user by email
    const user = await User.findOne({ email });

    // Verify user exists AND password is correct
    if (user && (await user.matchPassword(password))) {
      res.json({
        userId: user._id,   // The key piece — stored in localStorage
        name:   user.name,
        email:  user.email,
      });
    } else {
      // Don't reveal which field was wrong (security best practice)
      res.status(401).json({ message: 'Invalid email or password' });
    }

  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: 'Server error during login' });
  }
};

module.exports = { registerUser, loginUser };
