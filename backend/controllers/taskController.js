// =============================================
// controllers/taskController.js — Task Logic
// =============================================

const Task = require('../models/Task');

// ── GET /api/tasks/:userId ─────────────────────────────────
// Returns all tasks for a specific user, newest first.
const getTasksByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    // Find all tasks where userId matches, sort newest first
    const tasks = await Task.find({ userId }).sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    console.error('Get tasks error:', error.message);
    res.status(500).json({ message: 'Error fetching tasks' });
  }
};

// ── POST /api/tasks ────────────────────────────────────────
// Creates a new task for a user.
// Expects: { userId, title, deadline? } in the request body.
const createTask = async (req, res) => {
  const { userId, title, deadline } = req.body;

  try {
    // Validation
    if (!userId || !title) {
      return res.status(400).json({ message: 'userId and title are required' });
    }

    const task = await Task.create({
      userId,
      title:    title.trim(),
      deadline: deadline || null,   // deadline is optional
      status:   'pending',          // always starts as pending
    });

    res.status(201).json(task);
  } catch (error) {
    console.error('Create task error:', error.message);
    res.status(500).json({ message: 'Error creating task' });
  }
};

// ── DELETE /api/tasks/:taskId ──────────────────────────────
// Permanently removes a task.
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    await task.deleteOne();
    res.json({ message: 'Task deleted', id: req.params.taskId });

  } catch (error) {
    console.error('Delete task error:', error.message);
    res.status(500).json({ message: 'Error deleting task' });
  }
};

// ── PUT /api/tasks/:taskId/complete ───────────────────────
// Toggles the task status between 'pending' and 'completed'.
const completeTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Toggle: completed → pending, pending → completed
    task.status = task.status === 'completed' ? 'pending' : 'completed';
    await task.save();

    res.json(task);
  } catch (error) {
    console.error('Complete task error:', error.message);
    res.status(500).json({ message: 'Error updating task' });
  }
};

module.exports = { getTasksByUser, createTask, deleteTask, completeTask };
