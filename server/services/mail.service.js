import nodemailer from 'nodemailer';
import { getEnv } from '../config/env.js';
import { escapeHtml, stripHeaderBreaks, formatIstTimestamp } from '../utils/html.js';
import { EMAIL_REGEX } from '../utils/validators.js';

let cachedTransporter = null;
let cachedCredentialsKey = '';

function getTransporter() {
  const { smtp } = getEnv();
  if (!smtp.isConfigured) {
    return null;
  }

  const credentialsKey = `${smtp.user}:${smtp.pass}`;
  if (cachedTransporter && cachedCredentialsKey === credentialsKey) {
    return cachedTransporter;
  }

  if (cachedTransporter) {
    cachedTransporter.close();
  }

  // Pooled SMTP keeps TLS connections warm across requests, cutting per-email latency
  cachedTransporter = nodemailer.createTransport({
    service: 'gmail',
    pool: true,
    maxConnections: 5,
    maxMessages: 100,
    rateDelta: 1000,
    rateLimit: 5,
    auth: {
      user: smtp.user,
      pass: smtp.pass,
    },
  });
  cachedCredentialsKey = credentialsKey;

  return cachedTransporter;
}

export function closeMailTransporter() {
  if (cachedTransporter) {
    cachedTransporter.close();
    cachedTransporter = null;
    cachedCredentialsKey = '';
  }
}

function buildContactEmailHtml({ name, email, phone, subject, message }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = phone ? escapeHtml(phone) : 'Not provided';
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');
  const submittedAt = formatIstTimestamp();

  return `
    <div style="font-family: 'Plus Jakarta Sans', Arial, sans-serif; background-color: #FFF7EE; padding: 24px; color: #1E1B3A;">
      <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; border: 1px solid #ECE6DF; overflow: hidden;">
        <div style="background: #1E1B3A; color: #FFFFFF; padding: 20px 24px;">
          <p style="margin: 0; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; color: #FDBF45; font-weight: 700;">
            Adhigam Youth Foundation
          </p>
          <h1 style="margin: 6px 0 0; font-size: 20px; font-weight: 800;">
            New Contact Form Message
          </h1>
        </div>
        <div style="padding: 24px;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #5A5570; font-weight: 700; width: 110px;">Name</td>
              <td style="padding: 8px 0; color: #1E1B3A; font-weight: 600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #5A5570; font-weight: 700;">Email</td>
              <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #F27329; font-weight: 600; text-decoration: none;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #5A5570; font-weight: 700;">Phone</td>
              <td style="padding: 8px 0; color: #1E1B3A;">${safePhone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #5A5570; font-weight: 700;">Topic</td>
              <td style="padding: 8px 0; color: #1E1B3A; font-weight: 600;">${safeSubject}</td>
            </tr>
          </table>
          <div style="background: #FFF7EE; border-left: 4px solid #F27329; border-radius: 8px; padding: 14px 16px;">
            <p style="margin: 0 0 6px; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #5A5570; font-weight: 700;">Message</p>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #1E1B3A;">${safeMessage}</p>
          </div>
          <p style="margin: 18px 0 0; font-size: 12px; color: #5A5570;">
            Submitted on ${escapeHtml(submittedAt)} IST &bull; Reply directly to this email to respond to ${safeName}.
          </p>
        </div>
      </div>
    </div>
  `;
}

function buildAdminDonationEmailHtml({
  name,
  email,
  phone,
  amountInr,
  purpose,
  message,
  paymentId,
  orderId,
  paidAt,
}) {
  return `
    <div style="font-family: 'Plus Jakarta Sans', Arial, sans-serif; background-color: #FFF7EE; padding: 24px; color: #1E1B3A;">
      <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; border: 1px solid #ECE6DF; overflow: hidden;">
        <div style="background: #1E1B3A; color: #FFFFFF; padding: 20px 24px;">
          <p style="margin: 0; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; color: #FDBF45; font-weight: 700;">
            Adhigam Youth Foundation
          </p>
          <h1 style="margin: 6px 0 0; font-size: 20px; font-weight: 800;">
            New Donation Received: ₹${escapeHtml(amountInr.toLocaleString('en-IN'))}
          </h1>
        </div>
        <div style="padding: 24px;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #5A5570; font-weight: 700; width: 130px;">Donor Name</td>
              <td style="padding: 8px 0; color: #1E1B3A; font-weight: 600;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #5A5570; font-weight: 700;">Email</td>
              <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #F27329; font-weight: 600; text-decoration: none;">${escapeHtml(email)}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #5A5570; font-weight: 700;">Phone</td>
              <td style="padding: 8px 0; color: #1E1B3A;">${escapeHtml(phone || 'Not provided')}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #5A5570; font-weight: 700;">Amount</td>
              <td style="padding: 8px 0; color: #128C82; font-weight: 800;">₹${escapeHtml(amountInr.toLocaleString('en-IN'))} INR</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #5A5570; font-weight: 700;">Purpose</td>
              <td style="padding: 8px 0; color: #1E1B3A; font-weight: 600;">${escapeHtml(purpose)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #5A5570; font-weight: 700;">Payment ID</td>
              <td style="padding: 8px 0; color: #1E1B3A; font-family: monospace;">${escapeHtml(paymentId)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #5A5570; font-weight: 700;">Order ID</td>
              <td style="padding: 8px 0; color: #1E1B3A; font-family: monospace;">${escapeHtml(orderId)}</td>
            </tr>
          </table>
          ${
            message
              ? `<div style="background: #FFF7EE; border-left: 4px solid #F27329; border-radius: 8px; padding: 14px 16px;">
                  <p style="margin: 0 0 6px; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #5A5570; font-weight: 700;">Donor Note</p>
                  <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #1E1B3A;">${escapeHtml(message).replace(/\n/g, '<br />')}</p>
                </div>`
              : ''
          }
          <p style="margin: 18px 0 0; font-size: 12px; color: #5A5570;">
            Verified via Razorpay on ${escapeHtml(paidAt)} IST.
          </p>
        </div>
      </div>
    </div>
  `;
}

function buildDonorReceiptEmailHtml({
  name,
  amountInr,
  purpose,
  paymentId,
  orderId,
  paidAt,
  officialEmail,
}) {
  return `
    <div style="font-family: 'Plus Jakarta Sans', Arial, sans-serif; background-color: #FFF7EE; padding: 24px; color: #1E1B3A;">
      <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; border: 1px solid #ECE6DF; overflow: hidden;">
        <div style="background: #1E1B3A; color: #FFFFFF; padding: 22px 24px;">
          <p style="margin: 0; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; color: #FDBF45; font-weight: 700;">
            Adhigam Youth Foundation
          </p>
          <h1 style="margin: 6px 0 0; font-size: 21px; font-weight: 800;">
            Thank You for Your Donation!
          </h1>
        </div>
        <div style="padding: 24px;">
          <p style="margin: 0 0 14px; font-size: 15px; line-height: 1.6;">
            Dear <strong>${escapeHtml(name)}</strong>,
          </p>
          <p style="margin: 0 0 18px; font-size: 14px; line-height: 1.6; color: #5A5570;">
            We are deeply grateful for your contribution to Adhigam Youth Foundation. Your generosity helps empower children and youth with creative learning, arts, and mentorship.
          </p>
          <div style="background: #FFF7EE; border-radius: 12px; padding: 16px; margin-bottom: 18px; border: 1px solid #F3E4D3;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 6px 0; color: #5A5570; font-weight: 700;">Amount Paid</td>
                <td style="padding: 6px 0; color: #128C82; font-weight: 800;">₹${escapeHtml(amountInr.toLocaleString('en-IN'))} INR</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #5A5570; font-weight: 700;">Purpose</td>
                <td style="padding: 6px 0; color: #1E1B3A; font-weight: 600;">${escapeHtml(purpose)}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #5A5570; font-weight: 700;">Payment ID</td>
                <td style="padding: 6px 0; color: #1E1B3A; font-family: monospace;">${escapeHtml(paymentId)}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #5A5570; font-weight: 700;">Order ID</td>
                <td style="padding: 6px 0; color: #1E1B3A; font-family: monospace;">${escapeHtml(orderId)}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #5A5570; font-weight: 700;">Date</td>
                <td style="padding: 6px 0; color: #1E1B3A;">${escapeHtml(paidAt)} IST</td>
              </tr>
            </table>
          </div>
          <p style="margin: 0; font-size: 13px; line-height: 1.6; color: #5A5570;">
            For any questions or official receipt inquiries, please reply to this email or contact us at
            <a href="mailto:${escapeHtml(officialEmail)}" style="color: #F27329; font-weight: 600; text-decoration: none;">${escapeHtml(officialEmail)}</a>.
          </p>
        </div>
      </div>
    </div>
  `;
}

export async function sendContactEmail({ name, email, phone, subject, message }) {
  const { smtp } = getEnv();
  const transporter = getTransporter();
  if (!transporter) {
    return { sent: false, reason: 'SMTP_NOT_CONFIGURED' };
  }

  const headerName = stripHeaderBreaks(name);
  const headerEmail = stripHeaderBreaks(email);
  const headerSubject = stripHeaderBreaks(subject);

  await transporter.sendMail({
    from: `"Adhigam Website" <${smtp.user}>`,
    to: smtp.toEmail,
    replyTo: `"${headerName}" <${headerEmail}>`,
    subject: `[Contact Us] ${headerSubject} — ${headerName}`,
    text: [
      'New Contact Form Message - Adhigam Youth Foundation',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || 'Not provided'}`,
      `Topic: ${subject}`,
      '',
      'Message:',
      message,
    ].join('\n'),
    html: buildContactEmailHtml({ name, email, phone, subject, message }),
  });

  return { sent: true };
}

export async function sendDonationEmails({
  donorName,
  donorEmail,
  donorPhone,
  amountInr,
  purpose,
  message,
  paymentId,
  orderId,
}) {
  const { smtp, officialEmail } = getEnv();
  const transporter = getTransporter();
  if (!transporter) {
    return false;
  }

  const paidAt = formatIstTimestamp();
  const headerName = stripHeaderBreaks(donorName);
  const headerEmail = EMAIL_REGEX.test(donorEmail) ? stripHeaderBreaks(donorEmail) : '';

  const tasks = [
    transporter.sendMail({
      from: `"Adhigam Donations" <${smtp.user}>`,
      to: smtp.toEmail,
      ...(headerEmail ? { replyTo: `"${headerName}" <${headerEmail}>` } : {}),
      subject: `[Donation ₹${amountInr.toLocaleString('en-IN')}] ${stripHeaderBreaks(purpose)} — ${headerName}`,
      text: [
        'New Donation Received - Adhigam Youth Foundation',
        '',
        `Donor: ${donorName}`,
        `Email: ${donorEmail || 'Not provided'}`,
        `Phone: ${donorPhone || 'Not provided'}`,
        `Amount: ₹${amountInr.toLocaleString('en-IN')} INR`,
        `Purpose: ${purpose}`,
        `Payment ID: ${paymentId}`,
        `Order ID: ${orderId}`,
        message ? `Message: ${message}` : '',
        `Time: ${paidAt} IST`,
      ]
        .filter(Boolean)
        .join('\n'),
      html: buildAdminDonationEmailHtml({
        name: donorName,
        email: donorEmail,
        phone: donorPhone,
        amountInr,
        purpose,
        message,
        paymentId,
        orderId,
        paidAt,
      }),
    }),
  ];

  if (headerEmail) {
    tasks.push(
      transporter.sendMail({
        from: `"Adhigam Youth Foundation" <${smtp.user}>`,
        to: headerEmail,
        replyTo: smtp.toEmail,
        subject: `Thank you for your ₹${amountInr.toLocaleString('en-IN')} donation to Adhigam Youth Foundation`,
        text: [
          `Dear ${donorName},`,
          '',
          'Thank you for your generous donation to Adhigam Youth Foundation!',
          `Amount Paid: ₹${amountInr.toLocaleString('en-IN')} INR`,
          `Purpose: ${purpose}`,
          `Payment ID: ${paymentId}`,
          `Order ID: ${orderId}`,
          `Date: ${paidAt} IST`,
          '',
          `For any questions, reach us at ${officialEmail}.`,
        ].join('\n'),
        html: buildDonorReceiptEmailHtml({
          name: donorName,
          amountInr,
          purpose,
          paymentId,
          orderId,
          paidAt,
          officialEmail,
        }),
      })
    );
  }

  const results = await Promise.allSettled(tasks);
  return results.some((r) => r.status === 'fulfilled');
}
