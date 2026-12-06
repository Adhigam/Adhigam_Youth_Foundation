import 'dotenv/config';

const DEFAULT_OFFICIAL_EMAIL = 'adhigamyouthfoundation@gmail.com';

export function getEnv() {
  const smtpUser = (process.env.SMTP_USER || '').trim();
  const smtpPass = (process.env.SMTP_PASS || '').trim();
  const contactToEmail = (
    process.env.CONTACT_TO_EMAIL ||
    smtpUser ||
    DEFAULT_OFFICIAL_EMAIL
  ).trim();

  const razorpayEnabled = process.env.RAZORPAY_ENABLED === 'true';
  const razorpayKeyId = (process.env.RAZORPAY_KEY_ID || '').trim();
  const razorpayKeySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  const razorpayWebhookSecret = (process.env.RAZORPAY_WEBHOOK_SECRET || '').trim();

  const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  return {
    nodeEnv: process.env.NODE_ENV || 'development',
    isProduction: process.env.NODE_ENV === 'production',
    port: Number(process.env.PORT) || 5000,
    officialEmail: DEFAULT_OFFICIAL_EMAIL,
    serveStatic: process.env.SERVE_STATIC !== 'false',
    allowedOrigins,
    smtp: {
      user: smtpUser,
      pass: smtpPass,
      toEmail: contactToEmail,
      isConfigured: Boolean(smtpUser && smtpPass),
    },
    razorpay: {
      enabled: razorpayEnabled,
      keyId: razorpayKeyId,
      keySecret: razorpayKeySecret,
      webhookSecret: razorpayWebhookSecret,
      isConfigured: Boolean(razorpayKeyId && razorpayKeySecret),
      isWebhookConfigured: Boolean(razorpayWebhookSecret),
    },
  };
}
