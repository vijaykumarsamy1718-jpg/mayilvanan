import type { Request, Response } from 'express';
import { createBackendApp } from '../backend/app.ts';
import { connectDatabase, isDatabaseConnected } from '../backend/config/db.ts';

const app = createBackendApp();

export default async function handler(req: Request, res: Response) {
  if (!isDatabaseConnected()) {
    await connectDatabase();
  }
  return app(req, res);
}
