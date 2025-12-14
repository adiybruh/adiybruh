// Jest setup file
const { sequelize } = require('../models/index');

beforeAll(async () => {
  // Wait for database connection to be established
  await sequelize.authenticate();
});

afterAll(async () => {
  // Close database connection after all tests
  await sequelize.close();
});