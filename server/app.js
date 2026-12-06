import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import helmet from 'helmet';
import compression from 'compression';
import cors from 'cors';
import { getEnv } from './config/env.js';
import apiRouter from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');

export function createApp() {
  const env = getEnv();
  const app = express();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(
    helmet({
      // Checkout script and Google Fonts load from external origins
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
    })
  );

  app.use(compression({ threshold: 1024 }));

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || env.allowedOrigins.length === 0 || env.allowedOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error('Not allowed by CORS'));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
    })
  );

  // Preserve exact raw bytes for Razorpay webhook HMAC verification and skip JSON re-parsing
  const jsonParser = express.json({ limit: '64kb' });
  app.use('/api/donate/webhook', express.raw({ type: 'application/json', limit: '128kb' }));
  app.use((req, res, next) => {
    if (req.path === '/api/donate/webhook') {
      next();
      return;
    }
    jsonParser(req, res, next);
  });

  app.use('/api', apiRouter);
  app.use('/api', notFoundHandler);

  // Serve built frontend when running standalone Node.js in production
  const isVercel = Boolean(process.env.VERCEL);
  if (env.isProduction && env.serveStatic && !isVercel && fs.existsSync(DIST_DIR)) {
    app.use(
      '/assets',
      express.static(path.join(DIST_DIR, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );

    app.use(
      express.static(DIST_DIR, {
        maxAge: '1h',
      })
    );

    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  }

  app.use(errorHandler);

  return app;
}

const app = createApp();
export default app;
