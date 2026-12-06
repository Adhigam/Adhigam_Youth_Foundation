import { Router } from 'express';
import {
  createOrder,
  verifyPayment,
  handleWebhook,
} from '../controllers/donate.controller.js';
import { donateRateLimiter, webhookRateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/create-order', donateRateLimiter, createOrder);
router.post('/verify', donateRateLimiter, verifyPayment);
router.post('/webhook', webhookRateLimiter, handleWebhook);

export default router;
