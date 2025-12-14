import { Router } from 'express';
import prisma from '../db/client';
import logger from '../logger';

const router = Router();

router.get('/health', async (_req, res) => {
  try {
    const healthCheck = await prisma.healthCheck.findFirst({
      orderBy: { timestamp: 'desc' },
    });

    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      lastCheck: healthCheck?.timestamp,
    });
  } catch (error) {
    logger.error('Health check failed:', error);
    res.status(500).json({
      status: 'error',
      message: 'Health check failed',
    });
  }
});

export default router;
