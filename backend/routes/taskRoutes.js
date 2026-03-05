// =============================================
// routes/taskRoutes.js — Task API Routes
// =============================================

const express    = require('express');
const router     = express.Router();
const {
  getTasksByUser,
  createTask,
  deleteTask,
  completeTask,
} = require('../controllers/taskController');

// GET  /api/tasks/:userId        — Get all tasks for a user
router.get('/:userId', getTasksByUser);

// POST /api/tasks                — Create a new task
router.post('/', createTask);

// DELETE /api/tasks/:taskId      — Delete a task
router.delete('/:taskId', deleteTask);

// PUT /api/tasks/:taskId/complete — Toggle completion status
router.put('/:taskId/complete', completeTask);

module.exports = router;
