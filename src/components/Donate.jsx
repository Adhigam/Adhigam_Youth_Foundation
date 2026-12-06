import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Heart,
  X,
  Sparkles,
  BookOpen,
  Gift,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import siteContent from '../content/siteContent.json';
import { getIcon } from './iconMap';
import Reveal from './Reveal';
import {
  validateName,
  validateEmail,
  validatePhone,
  getFieldClass,
} from '../utils/formValidation';

const reasonIconStyles = {
  secondary: 'bg-secondary text-navy',
  primary: 'bg-primary text-navy',
  teal: 'bg-teal text-white',
};

const highlightTextStyles = {
  teal: 'text-teal',
  primary: 'text-primary',
  secondary: 'text-secondary',
};

const initialDonateState = {
  name: '',
  email: '',
  phone: '',
  amount: '',
  purpose: '',
  message: '',
};

let razorpayScriptPromise = null;

function loadRazorpayScript() {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  if (razorpayScriptPromise) return razorpayScriptPromise;

  razorpayScriptPromise = new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => {
      razorpayScriptPromise = null;
      resolve(false);
    };
    document.body.appendChild(script);
  });

  return razorpayScriptPromise;
}

function validateDonateField(fieldName, value, minAmount = 100) {
  switch (fieldName) {
    case 'name':
      return validateName(value);
    case 'email':
      return validateEmail(value);
    case 'phone':
      return validatePhone(value, { required: true });
    case 'amount': {
      const trimmed = String(value ?? '').trim();
      if (!trimmed) return 'Please enter a donation amount.';
      const num = Number(trimmed);
      if (!Number.isFinite(num) || num < minAmount) {
        return `Minimum donation amount is ₹${minAmount}.`;
      }
      if (num > 500000) {
        return 'Maximum single online donation is ₹5,00,000.';
      }
      return '';
    }
    case 'purpose':
      return String(value ?? '').trim() ? '' : 'Please select a donation purpose.';
    case 'message':
      return String(value ?? '').trim().length > 1000
        ? 'Message must be 1000 characters or fewer.'
        : '';
    default:
      return '';
  }
}

const Donate = () => {
  const { brand, donate } = siteContent;
  const isRazorpayEnabled =
    import.meta.env.VITE_ENABLE_RAZORPAY === 'true' ||
    (import.meta.env.VITE_ENABLE_RAZORPAY !== 'false' && Boolean(donate.razorpayEnabled));
  const minAmount = donate.form.minAmount || 100;
  const [formData, setFormData] = useState(initialDonateState);
  const [touched, setTouched] = useState({});
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [receipt, setReceipt] = useState(null);
  const [showComingSoon, setShowComingSoon] = useState(false);

  useEffect(() => {
    if (!receipt && !showComingSoon) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setReceipt(null);
        setShowComingSoon(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [receipt, showComingSoon]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name] || fieldErrors[name]) {
      const err = validateDonateField(name, value, minAmount);
      setFieldErrors((prev) => ({ ...prev, [name]: err }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateDonateField(name, value, minAmount);
    setFieldErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handlePresetClick = (preset) => {
    const nextValue = String(preset);
    setFormData((prev) => ({ ...prev, amount: nextValue }));
    setTouched((prev) => ({ ...prev, amount: true }));
    setFieldErrors((prev) => ({ ...prev, amount: '' }));
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleDonateSubmit = async (e) => {
    e.preventDefault();

    if (!isRazorpayEnabled) {
      setShowComingSoon(true);
      return;
    }

    const fields = ['name', 'email', 'phone', 'amount', 'purpose', 'message'];
    const nextTouched = {};
    const nextErrors = {};
    let hasError = false;

    for (const field of fields) {
      nextTouched[field] = true;
      const err = validateDonateField(field, formData[field], minAmount);
      if (err) {
        nextErrors[field] = err;
        hasError = true;
      }
    }

    setTouched((prev) => ({ ...prev, ...nextTouched }));
    setFieldErrors(nextErrors);

    if (hasError) {
      setStatus({ type: 'idle', message: '' });
      return;
    }

    setStatus({ type: 'loading', message: '' });

    try {
      const [scriptLoaded, orderRes] = await Promise.all([
        loadRazorpayScript(),
        fetch('/api/donate/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        }),
      ]);

      const orderData = await orderRes.json().catch(() => ({}));
      if (!orderRes.ok || !orderData.ok) {
        setStatus({
          type: 'error',
          message:
            orderData.error ||
            'Unable to start donation checkout. Please try again or call +91 63923 32324.',
        });
        return;
      }

      if (!scriptLoaded || !window.Razorpay) {
        setStatus({
          type: 'error',
          message: 'Unable to load Razorpay Checkout. Please check your internet connection and try again.',
        });
        return;
      }

      const selectedPurpose =
        donate.form.purposes.find((p) => p.value === formData.purpose)?.label || 'General Support';

      const razorpayOptions = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: brand.fullName,
        description: selectedPurpose,
        order_id: orderData.orderId,
        prefill: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          contact: formData.phone.trim(),
        },
        notes: {
          purpose: selectedPurpose,
        },
        theme: {
          color: '#F27329',
        },
        modal: {
          ondismiss: () => {
            setStatus((prev) =>
              prev.type === 'loading'
                ? { type: 'idle', message: '' }
                : prev
            );
          },
        },
        handler: async (paymentResponse) => {
          setStatus({ type: 'verifying', message: '' });
          try {
            const verifyRes = await fetch('/api/donate/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...paymentResponse,
                name: formData.name.trim(),
                email: formData.email.trim(),
                phone: formData.phone.trim(),
                amount: Number(formData.amount),
                purposeLabel: selectedPurpose,
                message: formData.message.trim(),
              }),
            });

            const verifyData = await verifyRes.json().catch(() => ({}));
            if (!verifyRes.ok || !verifyData.ok) {
              setStatus({
                type: 'error',
                message:
                  verifyData.error ||
                  `Payment completed (${paymentResponse.razorpay_payment_id}), but verification failed. Please contact ${siteContent.contact.email.address}.`,
              });
              return;
            }

            setStatus({ type: 'idle', message: '' });
            setReceipt({
              paymentId: verifyData.paymentId,
              orderId: verifyData.orderId,
              amountInr: verifyData.amountInr,
              purpose: verifyData.purpose || selectedPurpose,
              emailSent: Boolean(verifyData.emailSent),
            });
            setFormData(initialDonateState);
            setTouched({});
            setFieldErrors({});
          } catch {
            setStatus({
              type: 'error',
              message: `Payment completed (${paymentResponse.razorpay_payment_id}), but confirmation failed due to a network error.`,
            });
          }
        },
      };

      const rzp = new window.Razorpay(razorpayOptions);
      rzp.on('payment.failed', (failure) => {
        const desc = failure?.error?.description || 'Payment was declined or cancelled.';
        setStatus({ type: 'error', message: desc });
      });
      rzp.open();
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while connecting to the payment gateway. Please try again.',
      });
    }
  };

  const isBusy = status.type === 'loading' || status.type === 'verifying';

  return (
    <section id="donate" className="lazy-section py-12 sm:py-16 md:py-28 bg-cream-soft relative overflow-hidden">
      <Gift strokeWidth={1.3} className="w-24 h-24 sm:w-36 sm:h-36 absolute top-8 right-3 sm:top-12 sm:right-8 text-primary/[0.08] rotate-12 pointer-events-none select-none z-0" />
      <BookOpen strokeWidth={1.3} className="w-24 h-24 sm:w-36 sm:h-36 absolute bottom-8 left-3 sm:bottom-12 sm:left-8 text-secondary/[0.24] -rotate-12 pointer-events-none select-none z-0" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white text-navy font-bold text-[11px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4 border border-navy/10 shadow-sm">
            <Sparkles size={13} className="text-primary" />
            {donate.badge}
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-extrabold text-navy mb-2.5 sm:mb-4 tracking-tight">
            {donate.headingPrefix} <span className="text-primary">{donate.headingHighlight}</span>
          </h2>
          <p className="text-xs sm:text-lg text-muted">{donate.subtitle}</p>
        </Reveal>

        <div className="flex flex-col lg:flex-row gap-5 sm:gap-10 max-w-6xl mx-auto items-stretch">
          {/* Info Side */}
          <div className="lg:w-1/2">
            <div
              className="bg-navy text-white rounded-2xl sm:rounded-[2.2rem] p-5 sm:p-8 md:p-11 h-full shadow-xl flex flex-col justify-between relative overflow-hidden"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 94% 6%, rgba(242, 115, 41, 0.28) 0%, transparent 42%)',
              }}
            >

              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mb-5 sm:mb-8">
                  {donate.whyDonateTitlePrefix} <span className="text-secondary">{donate.whyDonateTitleHighlight}</span>
                </h3>

                <div className="space-y-4 sm:space-y-7 mb-6 sm:mb-10">
                  {donate.reasons.map((reason) => {
                    const IconComp = getIcon(reason.icon, Heart);
                    return (
                      <div key={reason.title} className="flex gap-3 sm:gap-4 items-start">
                        <div className={`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-md ${reasonIconStyles[reason.variant] || reasonIconStyles.primary}`}>
                          <IconComp size={18} className="sm:w-[22px] sm:h-[22px]" />
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-lg font-extrabold text-white mb-0.5 sm:mb-1">{reason.title}</h4>
                          <p className="text-white/75 text-xs sm:text-sm leading-relaxed">{reason.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-4 border-t border-white/15 pt-5 sm:pt-7 relative z-10">
                {donate.highlights.map((item, idx) => (
                  <div
                    key={item.label}
                    className={`text-center ${idx === 1 ? 'border-l border-r border-white/15' : ''}`}
                  >
                    <h4 className={`text-lg sm:text-2xl font-black mb-0.5 sm:mb-1 ${highlightTextStyles[item.variant] || 'text-secondary'}`}>
                      {item.value}
                    </h4>
                    <p className="text-[9.5px] sm:text-[11px] text-white/70 font-bold uppercase tracking-wider">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-1/2">
            <div className="bg-white rounded-2xl sm:rounded-[2.2rem] p-5 sm:p-8 md:p-11 shadow-[0_14px_45px_rgba(30,27,58,0.08)] border border-navy/5 relative overflow-hidden h-full">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-navy mb-4 sm:mb-6">{donate.form.title}</h3>

              {/* Quick preset amounts */}
              {Array.isArray(donate.form.presetAmounts) && (
                <div className="flex flex-wrap gap-2 mb-4 sm:mb-5">
                  {donate.form.presetAmounts.map((preset) => {
                    const isSelected = Number(formData.amount) === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handlePresetClick(preset)}
                        className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold border transition-all ${
                          isSelected
                            ? 'bg-navy text-white border-navy shadow-sm'
                            : 'bg-cream text-navy border-navy/15 hover:border-primary hover:text-primary'
                        }`}
                      >
                        ₹{preset.toLocaleString('en-IN')}
                      </button>
                    );
                  })}
                </div>
              )}

              <form onSubmit={handleDonateSubmit} noValidate className="space-y-3 sm:space-y-4">
                <div className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-2.5 sm:gap-4">
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={donate.form.namePlaceholder}
                      required
                      aria-label={donate.form.namePlaceholder}
                      aria-invalid={Boolean(fieldErrors.name)}
                      className={getFieldClass(Boolean(fieldErrors.name))}
                    />
                    {fieldErrors.name && (
                      <p role="alert" className="mt-1 text-[11px] sm:text-xs font-semibold text-red-600 pl-1">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={donate.form.emailPlaceholder}
                      required
                      aria-label={donate.form.emailPlaceholder}
                      aria-invalid={Boolean(fieldErrors.email)}
                      className={getFieldClass(Boolean(fieldErrors.email))}
                    />
                    {fieldErrors.email && (
                      <p role="alert" className="mt-1 text-[11px] sm:text-xs font-semibold text-red-600 pl-1">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-2.5 sm:gap-4">
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={donate.form.phonePlaceholder}
                      required
                      aria-label={donate.form.phonePlaceholder}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      className={getFieldClass(Boolean(fieldErrors.phone))}
                    />
                    {fieldErrors.phone && (
                      <p role="alert" className="mt-1 text-[11px] sm:text-xs font-semibold text-red-600 pl-1">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={donate.form.amountPlaceholder}
                      min={minAmount}
                      required
                      aria-label={donate.form.amountPlaceholder}
                      aria-invalid={Boolean(fieldErrors.amount)}
                      className={`${getFieldClass(Boolean(fieldErrors.amount))} font-bold`}
                    />
                    {fieldErrors.amount && (
                      <p role="alert" className="mt-1 text-[11px] sm:text-xs font-semibold text-red-600 pl-1">
                        {fieldErrors.amount}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <select
                    name="purpose"
                    value={formData.purpose}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    aria-label={donate.form.purposePlaceholder}
                    aria-invalid={Boolean(fieldErrors.purpose)}
                    className={getFieldClass(Boolean(fieldErrors.purpose))}
                  >
                    <option value="" disabled>
                      {donate.form.purposePlaceholder}
                    </option>
                    {donate.form.purposes.map((purpose) => (
                      <option key={purpose.value} value={purpose.value}>
                        {purpose.label}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.purpose && (
                    <p role="alert" className="mt-1 text-[11px] sm:text-xs font-semibold text-red-600 pl-1">
                      {fieldErrors.purpose}
                    </p>
                  )}
                </div>

                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={donate.form.messagePlaceholder}
                    rows="3"
                    aria-label={donate.form.messagePlaceholder}
                    aria-invalid={Boolean(fieldErrors.message)}
                    className={`${getFieldClass(Boolean(fieldErrors.message))} resize-none`}
                  />
                  {fieldErrors.message && (
                    <p role="alert" className="mt-1 text-[11px] sm:text-xs font-semibold text-red-600 pl-1">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {status.type === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl sm:rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-red-700 text-xs sm:text-sm font-semibold"
                  >
                    <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                    <span>{status.message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isBusy}
                  className="w-full bg-primary text-navy py-3 sm:py-4 rounded-full font-extrabold text-sm sm:text-base md:text-lg hover:bg-[#e5641b] disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-primary/25 hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  {isBusy ? (
                    <>
                      <Loader2 size={18} className="animate-spin sm:w-5 sm:h-5" />
                      {status.type === 'verifying' ? 'Verifying Payment...' : donate.form.processingText}
                    </>
                  ) : (
                    <>
                      <Heart size={18} className="fill-navy/20 sm:w-5 sm:h-5" /> {donate.form.submitText}
                    </>
                  )}
                </button>

                {isRazorpayEnabled && (
                  <p className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs text-muted pt-1 text-center">
                    <ShieldCheck size={14} className="text-teal-dark flex-shrink-0" />
                    <span>Secure UPI, Cards & NetBanking via Razorpay</span>
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Coming Soon Modal (when Razorpay flag is disabled) */}
      {showComingSoon &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-navy/70 backdrop-blur-sm" onClick={() => setShowComingSoon(false)} />
            <div className="relative bg-cream rounded-2xl sm:rounded-[2rem] p-6 sm:p-10 text-center max-w-sm w-full shadow-2xl border border-white">
              <button
                type="button"
                onClick={() => setShowComingSoon(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white text-navy hover:bg-primary hover:text-white transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
              <div className="w-14 h-14 bg-primary/15 rounded-full flex items-center justify-center text-primary mx-auto mb-4">
                <Heart size={26} />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-navy mb-2.5">
                {donate.comingSoonModal?.title || 'This feature is coming soon'}
              </h2>
              <p className="text-sm sm:text-base text-muted mb-6 leading-relaxed">
                {donate.comingSoonModal?.messagePrefix || 'Please Contact'}{' '}
                <strong className="text-navy border-b-2 border-primary pb-0.5">
                  {donate.comingSoonModal?.contactNumber || '+91 63923 32324'}
                </strong>{' '}
                {donate.comingSoonModal?.messageSuffix || 'to make a Donation.'}
              </p>
              <button type="button" onClick={() => setShowComingSoon(false)} className="w-full btn-primary">
                {donate.comingSoonModal?.closeText || 'Close'}
              </button>
            </div>
          </div>,
          document.body
        )}

      {/* Donation Success Modal via Portal */}
      {receipt &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-navy/70 backdrop-blur-sm" onClick={() => setReceipt(null)} />
            <div className="relative bg-cream rounded-2xl sm:rounded-[2rem] p-6 sm:p-10 text-center max-w-md w-full shadow-2xl border border-white">
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white text-navy hover:bg-primary hover:text-white transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
              <div className="w-14 h-14 bg-teal-soft rounded-full flex items-center justify-center text-teal-dark mx-auto mb-4">
                <CheckCircle2 size={28} />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-navy mb-1.5">{donate.modal.title}</h2>
              <p className="text-xs sm:text-sm text-muted mb-5">{donate.modal.subtitle}</p>

              <div className="bg-white rounded-2xl p-4 text-left border border-navy/10 space-y-2 text-xs sm:text-sm mb-5">
                <div className="flex justify-between gap-2">
                  <span className="text-muted font-semibold">Amount</span>
                  <span className="font-extrabold text-teal-dark">₹{Number(receipt.amountInr).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-muted font-semibold">Purpose</span>
                  <span className="font-bold text-navy text-right">{receipt.purpose}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-muted font-semibold">Payment ID</span>
                  <span className="font-mono text-navy text-[11px] sm:text-xs break-all text-right">{receipt.paymentId}</span>
                </div>
              </div>

              {receipt.emailSent && (
                <p className="text-xs text-muted mb-5 leading-relaxed">{donate.modal.emailNote}</p>
              )}

              <button type="button" onClick={() => setReceipt(null)} className="w-full btn-primary">
                {donate.modal.closeText}
              </button>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Donate;
