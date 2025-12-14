import { Router } from 'express';
import healthRoutes from './health';

const router = Router();

router.use('/api', healthRoutes);

export default router;
