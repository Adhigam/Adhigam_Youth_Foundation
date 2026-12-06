import { Router } from 'express';
import { submitContact } from '../controllers/contact.controller.js';
import { contactRateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/', contactRateLimiter, submitContact);

export default router;
