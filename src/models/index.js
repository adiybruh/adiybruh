const sequelize = require('../../config/database');
const Task = require('./Task');

const db = {
  sequelize,
  Task,
};

module.exports = db;