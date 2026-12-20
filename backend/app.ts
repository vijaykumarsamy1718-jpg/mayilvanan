import express, { type Express } from 'express';
import { apiRouter } from './routes/index.ts';
import { errorHandler, notFoundApiHandler } from './middleware/errorHandler.ts';

export function createBackendApp(): Express {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '64kb' }));
  app.use(express.urlencoded({ extended: false, limit: '64kb' }));

  app.use('/api', apiRouter);
  app.use('/api', notFoundApiHandler);
  app.use(errorHandler);

  return app;
}
