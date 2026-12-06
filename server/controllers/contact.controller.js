import { getEnv } from '../config/env.js';
import { AppError } from '../middleware/errorHandler.js';
import { sendContactEmail } from '../services/mail.service.js';
import { validateContactPayload } from '../utils/validators.js';

export async function submitContact(req, res, next) {
  try {
    const validation = validateContactPayload(req.body);
    if (validation.isSpam) {
      res.status(200).json({
        ok: true,
        message: 'Thank you! Your message has been sent.',
      });
      return;
    }

    if (validation.error) {
      throw new AppError(400, validation.error);
    }

    const result = await sendContactEmail(validation.data);
    if (!result.sent) {
      const { officialEmail } = getEnv();
      console.error('[contact.controller] Missing SMTP_USER or SMTP_PASS.');
      throw new AppError(
        500,
        `Email service is not configured yet. Please reach us at ${officialEmail}.`
      );
    }

    res.status(200).json({
      ok: true,
      message: 'Thank you for reaching out! Your message has been sent to Adhigam Youth Foundation.',
    });
  } catch (err) {
    if (err instanceof AppError) {
      next(err);
      return;
    }
    const { officialEmail } = getEnv();
    console.error('[contact.controller] Failed to send email:', err);
    next(
      new AppError(
        500,
        `Unable to send your message right now. Please try again or email ${officialEmail}.`
      )
    );
  }
}
