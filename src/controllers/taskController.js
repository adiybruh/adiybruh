const taskService = require('../services/taskService');

class TaskController {
  // Create a new task
  async createTask(req, res) {
    try {
      const taskData = {
        ...req.body,
        userId: req.user.id,
      };

      const task = await taskService.createTask(taskData);
      
      res.status(201).json({
        success: true,
        data: task,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  // Get all tasks with pagination and sorting
  async getAllTasks(req, res) {
    try {
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        sort: req.query.sort || 'created_at',
        order: req.query.order || 'DESC',
      };

      const result = await taskService.getAllTasks(req.user.id, options);
      
      res.json({
        success: true,
        data: result.tasks,
        pagination: result.pagination,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }

  // Get a single task by ID
  async getTaskById(req, res) {
    try {
      const task = await taskService.getTaskById(req.params.id, req.user.id);
      
      res.json({
        success: true,
        data: task,
      });
    } catch (error) {
      if (error.message === 'Task not found') {
        return res.status(404).json({
          success: false,
          error: error.message,
        });
      }
      
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }

  // Update a task
  async updateTask(req, res) {
    try {
      const task = await taskService.updateTask(req.params.id, req.user.id, req.body);
      
      res.json({
        success: true,
        data: task,
      });
    } catch (error) {
      if (error.message === 'Task not found') {
        return res.status(404).json({
          success: false,
          error: error.message,
        });
      }
      
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  // Delete a task
  async deleteTask(req, res) {
    try {
      const result = await taskService.deleteTask(req.params.id, req.user.id);
      
      res.json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      if (error.message === 'Task not found') {
        return res.status(404).json({
          success: false,
          error: error.message,
        });
      }
      
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }

  // Toggle task completion status
  async toggleTaskStatus(req, res) {
    try {
      const task = await taskService.toggleTaskStatus(req.params.id, req.user.id);
      
      res.json({
        success: true,
        data: task,
      });
    } catch (error) {
      if (error.message === 'Task not found') {
        return res.status(404).json({
          success: false,
          error: error.message,
        });
      }
      
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }

  // Get task statistics
  async getTaskStats(req, res) {
    try {
      const stats = await taskService.getTaskStats(req.user.id);
      
      res.json({
        success: true,
        data: stats,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
}

module.exports = new TaskController();