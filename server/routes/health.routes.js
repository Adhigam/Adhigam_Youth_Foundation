import { Router } from 'express';
import { getEnv } from '../config/env.js';

const router = Router();

router.get('/', (_req, res) => {
  const { nodeEnv, smtp, razorpay } = getEnv();
  res.status(200).json({
    ok: true,
    status: 'healthy',
    environment: nodeEnv,
    uptimeSeconds: Math.floor(process.uptime()),
    services: {
      mailConfigured: smtp.isConfigured,
      razorpayEnabled: razorpay.enabled,
      razorpayConfigured: razorpay.isConfigured,
      razorpayWebhookConfigured: razorpay.isWebhookConfigured,
    },
  });
});

export default router;
