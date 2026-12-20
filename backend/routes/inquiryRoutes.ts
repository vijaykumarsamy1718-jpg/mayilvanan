import { Router, type NextFunction, type Request, type Response } from 'express';
import { createInquiry } from '../controllers/inquiryController.ts';
import { validateInquiry } from '../middleware/validateInquiry.ts';

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 15;
const inquiryHits = new Map<string, number[]>();

function rateLimitInquiries(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const key = req.ip || 'unknown';
  const now = Date.now();
  const recent = (inquiryHits.get(key) ?? []).filter(
    (timestamp) => now - timestamp < WINDOW_MS
  );

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    res.status(429).json({
      error: 'Too many inquiry submissions. Please wait a few minutes and try again.',
    });
    return;
  }

  recent.push(now);
  inquiryHits.set(key, recent);
  next();
}

export const inquiryRoutes = Router();

inquiryRoutes.post('/', rateLimitInquiries, validateInquiry, createInquiry);
