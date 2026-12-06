export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_ALLOWED_REGEX = /^[+\d\s()-]+$/;

const MIN_DONATION_INR = 100;
const MAX_DONATION_INR = 500000;

export const DONATION_PURPOSES = new Map([
  ['education', 'Education Programs'],
  ['cultural', 'Cultural Activities'],
  ['community', 'Community Development'],
  ['general', 'General Support'],
]);

function validatePhoneValue(phone, { required = false } = {}) {
  if (!phone) {
    return required ? 'Please enter your phone number.' : '';
  }
  if (phone.length > 30) {
    return 'Phone number must be 30 characters or fewer.';
  }
  const digits = phone.replace(/\D/g, '');
  if (!PHONE_ALLOWED_REGEX.test(phone) || digits.length < 10 || digits.length > 15) {
    return 'Please enter a valid phone number (10 to 15 digits).';
  }
  return '';
}

export function validateContactPayload(body = {}) {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const subject =
    typeof body.subject === 'string' && body.subject.trim()
      ? body.subject.trim()
      : 'General Inquiry';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const website = typeof body.website === 'string' ? body.website.trim() : '';

  if (website) {
    return { isSpam: true };
  }
  if (name.length < 2 || name.length > 100) {
    return { error: 'Please enter your full name (2 to 100 characters).' };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return { error: 'Please enter a valid email address.' };
  }
  const phoneError = validatePhoneValue(phone, { required: false });
  if (phoneError) {
    return { error: phoneError };
  }
  if (subject.length > 120) {
    return { error: 'Subject must be 120 characters or fewer.' };
  }
  if (message.length < 5 || message.length > 3000) {
    return { error: 'Please enter a message between 5 and 3000 characters.' };
  }

  return {
    isSpam: false,
    data: { name, email, phone, subject, message },
  };
}

export function validateCreateOrderPayload(body = {}) {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const purpose = typeof body.purpose === 'string' ? body.purpose.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const amount = Number(body.amount);

  if (name.length < 2 || name.length > 100) {
    return { error: 'Please enter your full name (2 to 100 characters).' };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return { error: 'Please enter a valid email address.' };
  }
  const phoneError = validatePhoneValue(phone, { required: true });
  if (phoneError) {
    return { error: phoneError };
  }
  if (!Number.isFinite(amount) || amount < MIN_DONATION_INR || amount > MAX_DONATION_INR) {
    return {
      error: `Donation amount must be between ₹${MIN_DONATION_INR} and ₹${MAX_DONATION_INR.toLocaleString('en-IN')}.`,
    };
  }
  const purposeLabel = DONATION_PURPOSES.get(purpose);
  if (!purposeLabel) {
    return { error: 'Please select a valid donation purpose.' };
  }
  if (message.length > 1000) {
    return { error: 'Message must be 1000 characters or fewer.' };
  }

  return {
    data: {
      name,
      email,
      phone,
      amountInPaise: Math.round(amount * 100),
      purpose,
      purposeLabel,
      message,
    },
  };
}

export function validateVerifyPaymentPayload(body = {}) {
  const orderId =
    typeof body.razorpay_order_id === 'string' ? body.razorpay_order_id.trim() : '';
  const paymentId =
    typeof body.razorpay_payment_id === 'string' ? body.razorpay_payment_id.trim() : '';
  const signature =
    typeof body.razorpay_signature === 'string' ? body.razorpay_signature.trim() : '';

  if (!orderId || !paymentId || !signature) {
    return { error: 'Missing payment verification details.' };
  }

  return {
    data: { orderId, paymentId, signature },
  };
}
