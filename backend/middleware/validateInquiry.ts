import type { NextFunction, Request, Response } from 'express';

export interface ValidatedInquiryInput {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function asCleanString(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  return value.trim();
}

export function validateInquiry(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    res.status(400).json({ error: 'Invalid request payload.' });
    return;
  }

  const name = asCleanString(body.name);
  const email = asCleanString(body.email);
  const company = body.company === undefined ? '' : asCleanString(body.company);
  const service = asCleanString(body.service);
  const budget = body.budget === undefined ? '' : asCleanString(body.budget);
  const timeline = asCleanString(body.timeline);
  const message = asCleanString(body.message);

  const errors: Record<string, string> = {};

  if (name === null || name.length < 2 || name.length > 120) {
    errors.name = 'Name must be between 2 and 120 characters.';
  }
  if (email === null || email.length > 180 || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }
  if (company === null || company.length > 140) {
    errors.company = 'Company name must be under 140 characters.';
  }
  if (service === null || service.length < 2 || service.length > 120) {
    errors.service = 'Please select a valid service.';
  }
  if (budget === null || budget.length > 80) {
    errors.budget = 'Budget selection is invalid.';
  }
  if (timeline === null || timeline.length < 2 || timeline.length > 80) {
    errors.timeline = 'Please select a valid timeline.';
  }
  if (message === null || message.length < 15 || message.length > 2500) {
    errors.message = 'Project details must be between 15 and 2500 characters.';
  }

  if (Object.keys(errors).length > 0) {
    res.status(400).json({ error: 'Validation failed.', fields: errors });
    return;
  }

  res.locals.validatedInquiry = {
    name: name as string,
    email: (email as string).toLowerCase(),
    company: company ?? '',
    service: service as string,
    budget: budget ?? '',
    timeline: timeline as string,
    message: message as string,
  } satisfies ValidatedInquiryInput;

  next();
}
