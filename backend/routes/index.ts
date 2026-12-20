import { Router } from 'express';
import { isDatabaseConnected } from '../config/db.ts';
import { projectRoutes } from './projectRoutes.ts';
import { serviceRoutes } from './serviceRoutes.ts';
import { inquiryRoutes } from './inquiryRoutes.ts';

export const apiRouter = Router();

apiRouter.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    database: isDatabaseConnected() ? 'connected' : 'fallback',
    timestamp: new Date().toISOString(),
  });
});

apiRouter.use('/projects', projectRoutes);
apiRouter.use('/services', serviceRoutes);
apiRouter.use('/inquiries', inquiryRoutes);
