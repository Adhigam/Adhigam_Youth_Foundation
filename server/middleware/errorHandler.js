export class AppError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'AppError';
  }
}

export function notFoundHandler(req, res) {
  res.status(404).json({
    ok: false,
    error: `Route ${req.method} ${req.originalUrl} not found.`,
  });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, _next) {
  if (err?.type === 'entity.too.large') {
    res.status(413).json({ ok: false, error: 'Request payload is too large.' });
    return;
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
    return;
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json({ ok: false, error: err.message });
    return;
  }

  console.error('[server] Unhandled error:', err);
  res.status(500).json({
    ok: false,
    error: 'Internal server error. Please try again shortly.',
  });
}
