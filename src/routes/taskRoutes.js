const express = require('express');
const rateLimit = require('express-rate-limit');
const taskController = require('../controllers/taskController');
const { authenticateUser } = require('../middleware/auth');
const {
  validateTaskCreation,
  validateTaskUpdate,
  validateTaskId,
  validatePagination,
} = require('../middleware/validation');

const router = express.Router();

// Rate limiting for API endpoints
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: {
    error: 'Too many requests from this IP, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Apply rate limiting to all routes
router.use(apiLimiter);

// Apply authentication to all task routes
router.use(authenticateUser);

// GET /api/tasks - List all tasks with pagination and sorting
router.get(
  '/',
  validatePagination,
  taskController.getAllTasks
);

// GET /api/tasks/stats - Get task statistics
router.get('/stats', taskController.getTaskStats);

// GET /api/tasks/:id - Get a specific task
router.get(
  '/:id',
  validateTaskId,
  taskController.getTaskById
);

// POST /api/tasks - Create a new task
router.post(
  '/',
  validateTaskCreation,
  taskController.createTask
);

// PUT /api/tasks/:id - Update a task
router.put(
  '/:id',
  validateTaskId,
  validateTaskUpdate,
  taskController.updateTask
);

// DELETE /api/tasks/:id - Delete a task
router.delete(
  '/:id',
  validateTaskId,
  taskController.deleteTask
);

// POST /api/tasks/:id/toggle - Toggle task completion status
router.post(
  '/:id/toggle',
  validateTaskId,
  taskController.toggleTaskStatus
);

module.exports = router;