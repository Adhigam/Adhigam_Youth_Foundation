import http from 'node:http';
import app from './app.js';
import { getEnv } from './config/env.js';
import { closeMailTransporter } from './services/mail.service.js';

const { port, nodeEnv } = getEnv();
const server = http.createServer(app);

// Keep-alive slightly above common reverse-proxy timeouts (60s) to prevent 502 resets
server.keepAliveTimeout = 65_000;
server.headersTimeout = 66_000;

server.listen(port, () => {
  console.log(`[server] Adhigam backend listening on http://localhost:${port} (${nodeEnv})`);
});

function shutdown(signal) {
  console.log(`[server] ${signal} received, shutting down gracefully...`);
  server.close((err) => {
    closeMailTransporter();
    if (err) {
      console.error('[server] Error during HTTP server close:', err);
      process.exit(1);
    }
    process.exit(0);
  });

  setTimeout(() => {
    console.error('[server] Forced shutdown after timeout.');
    process.exit(1);
  }, 10_000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
