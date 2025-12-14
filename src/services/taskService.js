const Task = require('../models/Task');

class TaskService {
  // Create a new task
  async createTask(taskData) {
    try {
      const task = await Task.create({
        ...taskData,
        user_id: taskData.userId, // Map userId to user_id for the model
      });
      return task;
    } catch (error) {
      throw new Error(`Failed to create task: ${error.message}`);
    }
  }

  // Get all tasks with pagination and sorting
  async getAllTasks(userId, options = {}) {
    const {
      page = 1,
      limit = 10,
      sort = 'created_at',
      order = 'DESC',
    } = options;

    const offset = (page - 1) * limit;

    try {
      const { count, rows } = await Task.findAndCountAll({
        where: { user_id: userId },
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [[sort, order]],
      });

      return {
        tasks: rows,
        pagination: {
          current_page: parseInt(page),
          per_page: parseInt(limit),
          total: count,
          total_pages: Math.ceil(count / limit),
        },
      };
    } catch (error) {
      throw new Error(`Failed to fetch tasks: ${error.message}`);
    }
  }

  // Get a single task by ID
  async getTaskById(id, userId) {
    try {
      const task = await Task.findOne({
        where: {
          id,
          user_id: userId,
        },
      });

      if (!task) {
        throw new Error('Task not found');
      }

      return task;
    } catch (error) {
      if (error.message === 'Task not found') {
        throw error;
      }
      throw new Error(`Failed to fetch task: ${error.message}`);
    }
  }

  // Update a task
  async updateTask(id, userId, updateData) {
    try {
      const task = await this.getTaskById(id, userId);
      
      await task.update(updateData);
      return task;
    } catch (error) {
      if (error.message === 'Task not found') {
        throw error;
      }
      throw new Error(`Failed to update task: ${error.message}`);
    }
  }

  // Delete a task
  async deleteTask(id, userId) {
    try {
      const task = await this.getTaskById(id, userId);
      await task.destroy();
      return { message: 'Task deleted successfully' };
    } catch (error) {
      if (error.message === 'Task not found') {
        throw error;
      }
      throw new Error(`Failed to delete task: ${error.message}`);
    }
  }

  // Toggle task completion status
  async toggleTaskStatus(id, userId) {
    try {
      const task = await this.getTaskById(id, userId);
      
      const newStatus = task.status === 'completed' ? 'pending' : 'completed';
      await task.update({ status: newStatus });
      
      return task;
    } catch (error) {
      if (error.message === 'Task not found') {
        throw error;
      }
      throw new Error(`Failed to toggle task status: ${error.message}`);
    }
  }

  // Get task statistics
  async getTaskStats(userId) {
    try {
      const stats = await Task.findAll({
        where: { user_id: userId },
        attributes: [
          'status',
          [Task.sequelize.fn('COUNT', Task.sequelize.col('id')), 'count'],
        ],
        group: ['status'],
      });

      const totalTasks = await Task.count({ where: { user_id: userId } });

      return {
        total: totalTasks,
        by_status: stats.reduce((acc, stat) => {
          acc[stat.status] = parseInt(stat.getDataValue('count'));
          return acc;
        }, {}),
      };
    } catch (error) {
      throw new Error(`Failed to fetch task statistics: ${error.message}`);
    }
  }
}

module.exports = new TaskService();