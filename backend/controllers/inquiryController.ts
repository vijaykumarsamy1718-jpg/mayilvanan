import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { Inquiry } from '../models/Inquiry.ts';
import { isDatabaseConnected } from '../config/db.ts';
import type { ValidatedInquiryInput } from '../middleware/validateInquiry.ts';

export async function createInquiry(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const payload = res.locals.validatedInquiry as ValidatedInquiryInput;

    if (isDatabaseConnected()) {
      const created = await Inquiry.create({
        name: payload.name,
        email: payload.email,
        company: payload.company,
        service: payload.service,
        budget: payload.budget,
        timeline: payload.timeline,
        message: payload.message,
        status: 'new',
      });

      res.status(201).json({
        persisted: true,
        source: 'mongodb',
        data: {
          id: String(created._id),
          service: created.service,
          timeline: created.timeline,
          status: created.status,
        },
      });
      return;
    }

    res.status(202).json({
      persisted: false,
      source: 'unconfigured-db',
      message:
        'Inquiry validated successfully. Set MONGODB_URI on the server to save submissions to MongoDB.',
      data: {
        id: `preview-${crypto.randomUUID().slice(0, 8)}`,
        service: payload.service,
        timeline: payload.timeline,
        status: 'new',
      },
    });
  } catch (err) {
    next(err);
  }
}
