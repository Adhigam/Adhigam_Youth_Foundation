import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function expressBackendDevPlugin() {
  return {
    name: 'express-backend-dev-middleware',
    async configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      for (const [key, value] of Object.entries(env)) {
        if (process.env[key] === undefined) {
          process.env[key] = value;
        }
      }

      const { default: app } = await import('./server/app.js');
      server.middlewares.use((req, res, next) => {
        if (!req.url || !req.url.startsWith('/api')) {
          next();
          return;
        }
        app(req, res, next);
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const proxyTarget = env.VITE_API_PROXY;

  if (proxyTarget) {
    return {
      plugins: [react()],
      server: {
        proxy: {
          '/api': {
            target: proxyTarget,
            changeOrigin: true,
          },
        },
      },
    };
  }

  return {
    plugins: [react(), expressBackendDevPlugin()],
  };
});
