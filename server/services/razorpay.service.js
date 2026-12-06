import crypto from 'node:crypto';
import { getEnv } from '../config/env.js';
import { AppError } from '../middleware/errorHandler.js';

const RAZORPAY_API_BASE = 'https://api.razorpay.com/v1';

function getAuthHeader(keyId, keySecret) {
  return `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`;
}

export async function createRazorpayOrder({
  name,
  email,
  phone,
  amountInPaise,
  purposeLabel,
  message,
}) {
  const { razorpay } = getEnv();
  if (!razorpay.isConfigured) {
    throw new AppError(
      500,
      'Donation gateway is not configured yet. Please contact +91 63923 32324.'
    );
  }

  const receipt = `adhigam_${Date.now()}`.slice(0, 40);
  const response = await fetch(`${RAZORPAY_API_BASE}/orders`, {
    method: 'POST',
    signal: AbortSignal.timeout(8000),
    headers: {
      Authorization: getAuthHeader(razorpay.keyId, razorpay.keySecret),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: amountInPaise,
      currency: 'INR',
      receipt,
      notes: {
        donor_name: name.slice(0, 100),
        donor_email: email.slice(0, 120),
        donor_phone: phone.slice(0, 30),
        purpose: purposeLabel,
        message: message.slice(0, 250),
      },
    }),
  });

  const orderData = await response.json().catch(() => ({}));
  if (!response.ok || !orderData.id) {
    console.error('[razorpay.service] Create order failed:', orderData);
    throw new AppError(
      502,
      orderData?.error?.description || 'Unable to initialize payment gateway. Please try again.'
    );
  }

  return {
    orderId: orderData.id,
    amount: orderData.amount,
    currency: orderData.currency,
    keyId: razorpay.keyId,
  };
}

function verifyHmacSha256(payload, signature, secret) {
  if (!signature || !secret) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const actualBuf = Buffer.from(String(signature), 'utf8');
  if (expectedBuf.length !== actualBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export function verifyRazorpaySignature(orderId, paymentId, signature) {
  const { razorpay } = getEnv();
  if (!razorpay.isConfigured) {
    throw new AppError(500, 'Payment gateway is not configured on the server.');
  }

  return verifyHmacSha256(`${orderId}|${paymentId}`, signature, razorpay.keySecret);
}

export function verifyRazorpayWebhookSignature(rawBody, signature) {
  const { razorpay } = getEnv();
  if (!razorpay.isWebhookConfigured) {
    throw new AppError(500, 'Razorpay webhook secret is not configured on the server.');
  }

  return verifyHmacSha256(rawBody, signature, razorpay.webhookSecret);
}

export async function fetchRazorpayOrder(orderId) {
  const { razorpay } = getEnv();
  if (!razorpay.isConfigured) {
    return null;
  }

  try {
    const response = await fetch(
      `${RAZORPAY_API_BASE}/orders/${encodeURIComponent(orderId)}`,
      {
        signal: AbortSignal.timeout(4000),
        headers: {
          Authorization: getAuthHeader(razorpay.keyId, razorpay.keySecret),
        },
      }
    );
    if (!response.ok) return null;
    return await response.json();
  } catch (err) {
    console.warn('[razorpay.service] Order metadata fetch skipped:', err.message);
    return null;
  }
}
