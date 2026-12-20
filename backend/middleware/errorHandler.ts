import type { NextFunction, Request, Response } from 'express';

export function notFoundApiHandler(req: Request, res: Response): void {
  res.status(404).json({
    error: `API endpoint not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (
    typeof err === 'object' &&
    err !== null &&
    'type' in err &&
    (err as { type?: string }).type === 'entity.parse.failed'
  ) {
    res.status(400).json({ error: 'Malformed JSON payload.' });
    return;
  }

  if (err instanceof Error) {
    console.error('[API Error]', err.message);
  } else {
    console.error('[API Error] Unknown error');
  }

  res.status(500).json({
    error: 'An unexpected server error occurred. Please try again later.',
  });
}
