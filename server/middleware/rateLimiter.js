import rateLimit from 'express-rate-limit';

function createJsonRateLimiter({ windowMs, max, message }) {
  return rateLimit({
    windowMs,
    max,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({
        ok: false,
        error: message,
      });
    },
  });
}

export const contactRateLimiter = createJsonRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  message: 'Too many contact requests from this IP. Please try again in 15 minutes.',
});

export const donateRateLimiter = createJsonRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 25,
  message: 'Too many donation attempts from this IP. Please wait a few minutes.',
});

export const webhookRateLimiter = createJsonRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  message: 'Too many webhook requests.',
});
