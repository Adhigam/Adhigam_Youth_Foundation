import { getEnv } from '../config/env.js';
import { AppError } from '../middleware/errorHandler.js';
import { sendDonationEmails } from '../services/mail.service.js';
import {
  createRazorpayOrder,
  fetchRazorpayOrder,
  verifyRazorpaySignature,
  verifyRazorpayWebhookSignature,
} from '../services/razorpay.service.js';
import { hasProcessedKey, markKeyProcessed } from '../utils/idempotency.js';
import {
  validateCreateOrderPayload,
  validateVerifyPaymentPayload,
} from '../utils/validators.js';

function logDonationEvent(level, event, details) {
  const entry = JSON.stringify({
    scope: 'donation',
    event,
    timestamp: new Date().toISOString(),
    ...details,
  });
  if (level === 'error') {
    console.error(entry);
  } else {
    console.info(entry);
  }
}

export async function createOrder(req, res, next) {
  try {
    const { razorpay } = getEnv();
    if (!razorpay.enabled) {
      throw new AppError(
        503,
        'Online donations are coming soon. Please contact +91 63923 32324.'
      );
    }

    const validation = validateCreateOrderPayload(req.body);
    if (validation.error) {
      throw new AppError(400, validation.error);
    }

    const order = await createRazorpayOrder(validation.data);
    res.status(200).json({
      ok: true,
      ...order,
    });
  } catch (err) {
    next(err);
  }
}

export async function verifyPayment(req, res, next) {
  try {
    const validation = validateVerifyPaymentPayload(req.body);
    if (validation.error) {
      throw new AppError(400, validation.error);
    }

    const { orderId, paymentId, signature } = validation.data;
    const isValid = verifyRazorpaySignature(orderId, paymentId, signature);
    if (!isValid) {
      logDonationEvent('error', 'verify.invalid_signature', { orderId, paymentId });
      throw new AppError(400, 'Payment signature verification failed.');
    }

    const paymentKey = `payment:${paymentId}`;
    const alreadyProcessed = hasProcessedKey(paymentKey);

    const orderDetails = await fetchRazorpayOrder(orderId);
    const notes = orderDetails?.notes || {};
    const donorName = String(notes.donor_name || req.body?.name || 'Well-wisher').trim();
    const donorEmail = String(notes.donor_email || req.body?.email || '').trim();
    const donorPhone = String(notes.donor_phone || req.body?.phone || '').trim();
    const purpose = String(notes.purpose || req.body?.purposeLabel || 'General Support').trim();
    const message = String(notes.message || req.body?.message || '').trim();
    const amountInr = orderDetails?.amount
      ? Number((orderDetails.amount / 100).toFixed(2))
      : Number(req.body?.amount || 0);

    let emailSent = false;
    if (!alreadyProcessed) {
      markKeyProcessed(paymentKey);
      emailSent = await sendDonationEmails({
        donorName,
        donorEmail,
        donorPhone,
        amountInr,
        purpose,
        message,
        paymentId,
        orderId,
      });
      logDonationEvent('info', 'payment.verified', {
        orderId,
        paymentId,
        amountInr,
        purpose,
        emailSent,
      });
    }

    res.status(200).json({
      ok: true,
      verified: true,
      paymentId,
      orderId,
      amountInr,
      purpose,
      emailSent,
      deduplicated: alreadyProcessed,
    });
  } catch (err) {
    next(err);
  }
}

export async function handleWebhook(req, res, next) {
  try {
    const signature = req.get('x-razorpay-signature') || '';
    const eventId = req.get('x-razorpay-event-id') || '';
    const rawBody = Buffer.isBuffer(req.body)
      ? req.body
      : Buffer.from(typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {}));

    const isValid = verifyRazorpayWebhookSignature(rawBody, signature);
    if (!isValid) {
      logDonationEvent('error', 'webhook.invalid_signature', { eventId });
      throw new AppError(400, 'Invalid webhook signature.');
    }

    let payload;
    try {
      payload = JSON.parse(rawBody.toString('utf8'));
    } catch {
      throw new AppError(400, 'Invalid webhook JSON payload.');
    }

    if (eventId && hasProcessedKey(`event:${eventId}`)) {
      res.status(200).json({ ok: true, deduplicated: true });
      return;
    }

    const eventType = payload?.event || '';
    const payment = payload?.payload?.payment?.entity;

    if (eventType === 'payment.captured' && payment?.id) {
      const paymentKey = `payment:${payment.id}`;
      if (hasProcessedKey(paymentKey)) {
        if (eventId) markKeyProcessed(`event:${eventId}`);
        res.status(200).json({ ok: true, deduplicated: true, paymentId: payment.id });
        return;
      }

      markKeyProcessed(paymentKey);
      if (eventId) markKeyProcessed(`event:${eventId}`);

      const notes = payment.notes || {};
      const donorName = String(notes.donor_name || 'Well-wisher').trim();
      const donorEmail = String(notes.donor_email || payment.email || '').trim();
      const donorPhone = String(notes.donor_phone || payment.contact || '').trim();
      const purpose = String(notes.purpose || 'General Support').trim();
      const message = String(notes.message || '').trim();
      const amountInr = Number(((payment.amount || 0) / 100).toFixed(2));

      const emailSent = await sendDonationEmails({
        donorName,
        donorEmail,
        donorPhone,
        amountInr,
        purpose,
        message,
        paymentId: payment.id,
        orderId: payment.order_id || '',
      });

      logDonationEvent('info', 'webhook.payment_captured', {
        eventId,
        paymentId: payment.id,
        orderId: payment.order_id || '',
        amountInr,
        method: payment.method || '',
        emailSent,
      });

      res.status(200).json({ ok: true, handled: true, emailSent });
      return;
    }

    if (eventType === 'payment.failed' && payment?.id) {
      if (eventId) markKeyProcessed(`event:${eventId}`);

      logDonationEvent('error', 'webhook.payment_failed', {
        eventId,
        paymentId: payment.id,
        orderId: payment.order_id || '',
        amountInr: Number(((payment.amount || 0) / 100).toFixed(2)),
        method: payment.method || '',
        errorCode: payment.error_code || '',
        errorDescription: payment.error_description || '',
        errorReason: payment.error_reason || '',
        donorEmail: payment.notes?.donor_email || payment.email || '',
      });

      res.status(200).json({ ok: true, handled: true });
      return;
    }

    if (eventId) markKeyProcessed(`event:${eventId}`);
    res.status(200).json({ ok: true, ignored: true, event: eventType });
  } catch (err) {
    next(err);
  }
}
