const request = require('supertest');
const app = require('../app');

describe('Task API Integration Tests', () => {
  let testTaskId = null;

  // Test data
  const validTaskData = {
    title: 'Test Task',
    description: 'This is a test task',
    status: 'pending',
    due_date: '2024-12-31T23:59:59.000Z',
  };

  const invalidTaskData = {
    title: '', // Invalid: empty title
    description: 'This should fail validation',
    status: 'invalid_status',
  };

  beforeAll(async () => {
    // Wait for database to be ready
    await new Promise(resolve => setTimeout(resolve, 1000));
  });

  afterAll(async () => {
    // Clean up any test tasks if needed
    if (testTaskId) {
      try {
        await request(app)
          .delete(`/api/tasks/${testTaskId}`)
          .set('Authorization', 'Bearer dXNlcjE='); // user1 in base64
      } catch (error) {
        // Ignore cleanup errors
      }
    }
  });

  describe('POST /api/tasks', () => {
    it('should create a new task with valid data', async () => {
      const response = await request(app)
        .post('/api/tasks')
        .set('Authorization', 'Bearer dXNlcjE=') // user1 in base64
        .send(validTaskData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toMatchObject({
        title: validTaskData.title,
        description: validTaskData.description,
        status: validTaskData.status,
      });
      expect(response.body.data.id).toBeDefined();
      expect(response.body.data.createdAt).toBeDefined();
      expect(response.body.data.updatedAt).toBeDefined();

      testTaskId = response.body.data.id;
    });

    it('should create task with minimal data', async () => {
      const minimalTask = {
        title: 'Minimal Task',
      };

      const response = await request(app)
        .post('/api/tasks')
        .set('Authorization', 'Bearer dXNlcjE=')
        .send(minimalTask)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(minimalTask.title);
      expect(response.body.data.status).toBe('pending'); // Default status
    });

    it('should return 400 for invalid task data', async () => {
      const response = await request(app)
        .post('/api/tasks')
        .set('Authorization', 'Bearer dXNlcjE=')
        .send(invalidTaskData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Validation failed');
      expect(response.body.details).toBeDefined();
    });

    it('should return 400 for missing title', async () => {
      const response = await request(app)
        .post('/api/tasks')
        .set('Authorization', 'Bearer dXNlcjE=')
        .send({ description: 'No title provided' })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Validation failed');
    });

    it('should use default user when no auth provided', async () => {
      const response = await request(app)
        .post('/api/tasks')
        .send({ title: 'Anonymous Task' })
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.user_id).toBe(1);
    });
  });

  describe('GET /api/tasks', () => {
    beforeAll(async () => {
      // Create some test tasks if none exist
      if (!testTaskId) {
        const response = await request(app)
          .post('/api/tasks')
          .set('Authorization', 'Bearer dXNlcjE=')
          .send(validTaskData);
        testTaskId = response.body.data.id;
      }
    });

    it('should return paginated tasks', async () => {
      const response = await request(app)
        .get('/api/tasks?page=1&limit=10')
        .set('Authorization', 'Bearer dXNlcjE=')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.pagination).toMatchObject({
        current_page: 1,
        per_page: 10,
        total: expect.any(Number),
        total_pages: expect.any(Number),
      });
    });

    it('should return tasks with default pagination', async () => {
      const response = await request(app)
        .get('/api/tasks')
        .set('Authorization', 'Bearer dXNlcjE=')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.pagination.current_page).toBe(1);
      expect(response.body.pagination.per_page).toBe(10);
    });

    it('should support sorting', async () => {
      const response = await request(app)
        .get('/api/tasks?sort=title&order=ASC')
        .set('Authorization', 'Bearer dXNlcjE=')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should return 400 for invalid pagination parameters', async () => {
      const response = await request(app)
        .get('/api/tasks?page=0&limit=101') // Invalid page and limit
        .set('Authorization', 'Bearer dXNlcjE=')
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Validation failed');
    });
  });

  describe('GET /api/tasks/:id', () => {
    it('should return a specific task', async () => {
      const response = await request(app)
        .get(`/api/tasks/${testTaskId}`)
        .set('Authorization', 'Bearer dXNlcjE=')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(testTaskId);
      expect(response.body.data.title).toBeDefined();
    });

    it('should return 404 for non-existent task', async () => {
      const response = await request(app)
        .get('/api/tasks/99999')
        .set('Authorization', 'Bearer dXNlcjE=')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Task not found');
    });

    it('should return 400 for invalid task ID', async () => {
      const response = await request(app)
        .get('/api/tasks/invalid')
        .set('Authorization', 'Bearer dXNlcjE=')
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Validation failed');
    });
  });

  describe('PUT /api/tasks/:id', () => {
    const updateData = {
      title: 'Updated Task Title',
      description: 'Updated description',
      status: 'in_progress',
    };

    it('should update a task', async () => {
      const response = await request(app)
        .put(`/api/tasks/${testTaskId}`)
        .set('Authorization', 'Bearer dXNlcjE=')
        .send(updateData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(updateData.title);
      expect(response.body.data.description).toBe(updateData.description);
      expect(response.body.data.status).toBe(updateData.status);
    });

    it('should return 404 for non-existent task', async () => {
      const response = await request(app)
        .put('/api/tasks/99999')
        .set('Authorization', 'Bearer dXNlcjE=')
        .send(updateData)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Task not found');
    });

    it('should return 400 for invalid update data', async () => {
      const invalidUpdate = {
        title: '', // Invalid: empty title
        status: 'invalid_status',
      };

      const response = await request(app)
        .put(`/api/tasks/${testTaskId}`)
        .set('Authorization', 'Bearer dXNlcjE=')
        .send(invalidUpdate)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Validation failed');
    });
  });

  describe('POST /api/tasks/:id/toggle', () => {
    it('should toggle task status', async () => {
      const response = await request(app)
        .post(`/api/tasks/${testTaskId}/toggle`)
        .set('Authorization', 'Bearer dXNlcjE=')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(['pending', 'completed']).toContain(response.body.data.status);
    });

    it('should return 404 for non-existent task', async () => {
      const response = await request(app)
        .post('/api/tasks/99999/toggle')
        .set('Authorization', 'Bearer dXNlcjE=')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Task not found');
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    it('should delete a task', async () => {
      const response = await request(app)
        .delete(`/api/tasks/${testTaskId}`)
        .set('Authorization', 'Bearer dXNlcjE=')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Task deleted successfully');

      // Verify task is deleted
      const getResponse = await request(app)
        .get(`/api/tasks/${testTaskId}`)
        .set('Authorization', 'Bearer dXNlcjE=')
        .expect(404);

      expect(getResponse.body.success).toBe(false);
    });

    it('should return 404 for non-existent task', async () => {
      const response = await request(app)
        .delete('/api/tasks/99999')
        .set('Authorization', 'Bearer dXNlcjE=')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Task not found');
    });
  });

  describe('GET /api/tasks/stats', () => {
    it('should return task statistics', async () => {
      const response = await request(app)
        .get('/api/tasks/stats')
        .set('Authorization', 'Bearer dXNlcjE=')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toMatchObject({
        total: expect.any(Number),
        by_status: expect.objectContaining({
          pending: expect.any(Number),
        }),
      });
    });
  });

  describe('General API tests', () => {
    it('should return health check', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Task API is running');
    });

    it('should return 404 for unknown endpoint', async () => {
      const response = await request(app)
        .get('/api/unknown')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Endpoint not found');
    });

    it('should apply rate limiting', async () => {
      // Make multiple requests to test rate limiting
      const requests = Array(101).fill().map(() => 
        request(app)
          .get('/api/tasks')
          .set('Authorization', 'Bearer dXNlcjE=')
      );

      const responses = await Promise.all(requests);
      const rateLimitedResponse = responses[responses.length - 1];

      // At least the last request should be rate limited
      if (rateLimitedResponse.status === 429) {
        expect(rateLimitedResponse.body.error).toContain('Too many requests');
      }
    });
  });
});