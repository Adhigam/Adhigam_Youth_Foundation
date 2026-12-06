export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_ALLOWED_REGEX = /^[+\d\s()-]+$/;

export function validateName(value) {
  const trimmed = typeof value === 'string' ? value.trim() : '';
  if (!trimmed) return 'Please enter your full name.';
  if (trimmed.length < 2 || trimmed.length > 100) {
    return 'Full name must be between 2 and 100 characters.';
  }
  return '';
}

export function validateEmail(value) {
  const trimmed = typeof value === 'string' ? value.trim() : '';
  if (!trimmed) return 'Please enter your email address.';
  if (!EMAIL_REGEX.test(trimmed) || trimmed.length > 254) {
    return 'Please enter a valid email address.';
  }
  return '';
}

export function validatePhone(value, { required = false } = {}) {
  const trimmed = typeof value === 'string' ? value.trim() : '';
  if (!trimmed) {
    return required ? 'Please enter your phone number.' : '';
  }
  if (trimmed.length > 30) {
    return 'Phone number must be 30 characters or fewer.';
  }
  const digits = trimmed.replace(/\D/g, '');
  if (!PHONE_ALLOWED_REGEX.test(trimmed) || digits.length < 10 || digits.length > 15) {
    return 'Please enter a valid phone number (10 to 15 digits).';
  }
  return '';
}

export function getFieldClass(hasError) {
  return `w-full px-3.5 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-base bg-cream border rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 transition-all text-navy placeholder:text-muted/70 font-medium ${
    hasError
      ? 'border-red-400 focus:ring-red-200 focus:border-red-500'
      : 'border-navy/10 focus:ring-primary/30 focus:border-primary'
  }`;
}
