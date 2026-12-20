import type { NextFunction, Request, Response } from 'express';
import { Service } from '../models/Service.ts';
import { isDatabaseConnected } from '../config/db.ts';
import { SEED_SERVICES } from '../seeds/seedData.ts';

export async function listServices(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (isDatabaseConnected()) {
      const services = await Service.find({})
        .select('-_id')
        .sort({ order: 1 })
        .lean();
      res.json({
        source: 'mongodb',
        count: services.length,
        data: services,
      });
      return;
    }

    res.json({
      source: 'seed-fallback',
      count: SEED_SERVICES.length,
      data: SEED_SERVICES,
    });
  } catch (err) {
    next(err);
  }
}
