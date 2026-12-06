import React, { useState, useRef, useEffect } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Loader2,
  Copy,
  Check,
} from 'lucide-react';
import siteContent from '../content/siteContent.json';
import Reveal from './Reveal';
import {
  validateName,
  validateEmail,
  validatePhone,
  getFieldClass,
} from '../utils/formValidation';

const initialFormState = {
  name: '',
  email: '',
  phone: '',
  subject: 'General Inquiry',
  message: '',
  website: '',
};

function validateField(fieldName, value) {
  const trimmed = typeof value === 'string' ? value.trim() : '';

  switch (fieldName) {
    case 'name':
      return validateName(value);
    case 'email':
      return validateEmail(value);
    case 'phone':
      return validatePhone(value, { required: false });
    case 'subject':
      if (trimmed.length > 120) {
        return 'Topic must be 120 characters or fewer.';
      }
      return '';
    case 'message':
      if (!trimmed) return 'Please enter a message.';
      if (trimmed.length < 5) {
        return 'Message must be at least 5 characters.';
      }
      if (trimmed.length > 3000) {
        return 'Message must be 3000 characters or fewer.';
      }
      return '';
    default:
      return '';
  }
}

const Contact = () => {
  const { contact } = siteContent;
  const [hqOpen, setHqOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormState);
  const [touched, setTouched] = useState({});
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copiedKey, setCopiedKey] = useState('');
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = async (text, key) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const el = document.createElement('textarea');
        el.value = text;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopiedKey(key);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedKey(''), 1800);
    } catch {
      // Ignore clipboard errors on restricted contexts
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name] || fieldErrors[name]) {
      const error = validateField(name, value);
      setFieldErrors((prev) => ({ ...prev, [name]: error }));
    }

    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setFieldErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validatedFields = ['name', 'email', 'phone', 'subject', 'message'];
    const nextTouched = {};
    const nextErrors = {};
    let firstError = '';

    for (const field of validatedFields) {
      nextTouched[field] = true;
      const err = validateField(field, formData[field]);
      if (err) {
        nextErrors[field] = err;
        if (!firstError) firstError = err;
      }
    }

    setTouched((prev) => ({ ...prev, ...nextTouched }));
    setFieldErrors(nextErrors);

    if (firstError) {
      setStatus({ type: 'idle', message: '' });
      return;
    }

    setStatus({ type: 'loading', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        setStatus({
          type: 'error',
          message:
            data.error ||
            `Could not send your message. Please try again or email ${contact.email.address}.`,
        });
        return;
      }

      setStatus({
        type: 'success',
        message:
          data.message ||
          'Thank you! Your message has been sent to Adhigam Youth Foundation.',
      });
      setFormData(initialFormState);
      setTouched({});
      setFieldErrors({});
    } catch {
      setStatus({
        type: 'error',
        message: `Network error while sending your message. Please try again or email ${contact.email.address}.`,
      });
    }
  };

  const isSubmitting = status.type === 'loading';

  return (
    <section
      id="contact"
      className="lazy-section py-12 sm:py-16 md:py-24 bg-cream border-t border-navy/10 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white text-navy font-bold text-[11px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4 border border-navy/10 shadow-sm">
            <MessageSquare size={13} className="text-primary" />
            {contact.badge}
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-extrabold text-navy mb-2.5 sm:mb-4 tracking-tight">
            {contact.headingPrefix}{' '}
            <span className="text-primary">{contact.headingHighlight}</span>
          </h2>
          <p className="text-xs sm:text-lg text-muted">{contact.subtitle}</p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start mb-8 sm:mb-12">
          {/* Contact Us Form Card */}
          <Reveal className="lg:col-span-7">
            <div className="bg-white rounded-2xl sm:rounded-[2.2rem] p-5 sm:p-8 md:p-10 shadow-[0_14px_45px_rgba(30,27,58,0.08)] border border-navy/5">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-navy mb-1.5">
                {contact.form.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted mb-5 sm:mb-7">
                {contact.form.description}
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-5">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={contact.form.namePlaceholder}
                      minLength={2}
                      maxLength={100}
                      required
                      aria-label="Full Name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      className={getFieldClass(Boolean(fieldErrors.name))}
                    />
                    {fieldErrors.name && (
                      <p role="alert" className="mt-1.5 text-[11px] sm:text-xs font-semibold text-red-600 pl-1">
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
                      placeholder={contact.form.emailPlaceholder}
                      maxLength={254}
                      required
                      aria-label="Email Address"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className={getFieldClass(Boolean(fieldErrors.email))}
                    />
                    {fieldErrors.email && (
                      <p role="alert" className="mt-1.5 text-[11px] sm:text-xs font-semibold text-red-600 pl-1">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={contact.form.phonePlaceholder}
                      maxLength={30}
                      aria-label="Phone Number"
                      aria-invalid={Boolean(fieldErrors.phone)}
                      className={getFieldClass(Boolean(fieldErrors.phone))}
                    />
                    {fieldErrors.phone && (
                      <p role="alert" className="mt-1.5 text-[11px] sm:text-xs font-semibold text-red-600 pl-1">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-label={contact.form.subjectPlaceholder}
                      aria-invalid={Boolean(fieldErrors.subject)}
                      className={getFieldClass(Boolean(fieldErrors.subject))}
                    >
                      {contact.form.subjects.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.subject && (
                      <p role="alert" className="mt-1.5 text-[11px] sm:text-xs font-semibold text-red-600 pl-1">
                        {fieldErrors.subject}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={contact.form.messagePlaceholder}
                    rows="4"
                    minLength={5}
                    maxLength={3000}
                    required
                    aria-label="Message"
                    aria-invalid={Boolean(fieldErrors.message)}
                    className={`${getFieldClass(Boolean(fieldErrors.message))} resize-none`}
                  />
                  {fieldErrors.message && (
                    <p role="alert" className="mt-1.5 text-[11px] sm:text-xs font-semibold text-red-600 pl-1">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {status.type === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl sm:rounded-2xl bg-teal-soft border border-teal/30 px-4 py-3 text-teal-dark text-xs sm:text-sm font-semibold"
                  >
                    <CheckCircle2 size={18} className="flex-shrink-0 mt-0.5" />
                    <span>{status.message}</span>
                  </div>
                )}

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
                  disabled={isSubmitting}
                  className="w-full bg-primary text-navy py-3 sm:py-4 rounded-full font-extrabold text-sm sm:text-base md:text-lg hover:bg-[#e5641b] disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-primary/25 hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin sm:w-5 sm:h-5" />
                      {contact.form.sendingText}
                    </>
                  ) : (
                    <>
                      <Send size={18} className="sm:w-5 sm:h-5" />
                      {contact.form.submitText}
                    </>
                  )}
                </button>
              </form>
            </div>
          </Reveal>

          {/* 4 Contact Info Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 min-[340px]:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4">
            {/* Address Card with Collapsible HQ Address */}
            <div className="bg-white rounded-2xl sm:rounded-[1.75rem] p-3.5 sm:p-5 border border-navy/5 shadow-sm flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4">
              <div className="w-9 h-9 sm:w-11 sm:h-11 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
                <MapPin size={16} className="sm:w-[20px] sm:h-[20px]" />
              </div>
              <div className="min-w-0 w-full">
                <h4 className="text-sm sm:text-base font-extrabold text-navy mb-1">
                  {contact.address.title}
                </h4>
                <p className="text-muted text-[11px] sm:text-sm leading-relaxed">
                  {contact.address.lines.map((line, idx) => (
                    <React.Fragment key={line}>
                      {idx > 0 && <br />}
                      {line}
                    </React.Fragment>
                  ))}
                </p>

                <div className="mt-2 pt-2 border-t border-navy/10">
                  <button
                    type="button"
                    onClick={() => setHqOpen((prev) => !prev)}
                    aria-expanded={hqOpen}
                    className="w-full flex items-center justify-between gap-1 text-left text-[11px] sm:text-xs font-extrabold text-primary hover:text-navy transition-colors"
                  >
                    <span>{contact.address.hqTitle}</span>
                    <ChevronDown
                      size={14}
                      className={`flex-shrink-0 transition-transform duration-200 ${hqOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-200 ${
                      hqOpen ? 'max-h-32 pt-1.5 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-muted text-[11px] sm:text-sm leading-relaxed">
                      {contact.address.hqLines.map((line, idx) => (
                        <React.Fragment key={line}>
                          {idx > 0 && <br />}
                          {line}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-[1.75rem] p-3.5 sm:p-5 border border-navy/5 shadow-sm flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4">
              <div className="w-9 h-9 sm:w-11 sm:h-11 bg-secondary/25 rounded-full flex items-center justify-center text-navy flex-shrink-0">
                <Phone size={16} className="sm:w-[20px] sm:h-[20px]" />
              </div>
              <div className="min-w-0 w-full">
                <h4 className="text-sm sm:text-base font-extrabold text-navy mb-1">
                  {contact.phone.title}
                </h4>
                <div className="space-y-1 text-muted text-[11px] sm:text-sm leading-relaxed font-medium">
                  {contact.phone.numbers.map((num) => {
                    const isCopied = copiedKey === num;
                    return (
                      <div key={num} className="flex items-center justify-between gap-2">
                        <a href={`tel:${num.replace(/\s+/g, '')}`} className="hover:text-navy transition-colors">
                          {num}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(num, num)}
                          aria-label={`Copy ${num}`}
                          title={isCopied ? 'Copied!' : 'Copy phone number'}
                          className={`p-1.5 rounded-lg border transition-colors flex-shrink-0 ${
                            isCopied
                              ? 'bg-teal-soft text-teal-dark border-teal/30'
                              : 'bg-cream/80 text-navy/60 border-navy/10 hover:text-primary hover:border-primary/30'
                          }`}
                        >
                          {isCopied ? <Check size={13} /> : <Copy size={13} />}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-[1.75rem] p-3.5 sm:p-5 border border-navy/5 shadow-sm flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4">
              <div className="w-9 h-9 sm:w-11 sm:h-11 bg-teal/10 rounded-full flex items-center justify-center text-teal flex-shrink-0">
                <Mail size={16} className="sm:w-[20px] sm:h-[20px]" />
              </div>
              <div className="min-w-0 w-full">
                <h4 className="text-sm sm:text-base font-extrabold text-navy mb-1">
                  {contact.email.title}
                </h4>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${contact.email.address}`}
                    className="text-primary hover:underline text-[11px] sm:text-sm break-all font-bold min-w-0"
                  >
                    {contact.email.address}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(contact.email.address, 'email')}
                    aria-label={`Copy ${contact.email.address}`}
                    title={copiedKey === 'email' ? 'Copied!' : 'Copy email address'}
                    className={`p-1.5 rounded-lg border transition-colors flex-shrink-0 ${
                      copiedKey === 'email'
                        ? 'bg-teal-soft text-teal-dark border-teal/30'
                        : 'bg-cream/80 text-navy/60 border-navy/10 hover:text-primary hover:border-primary/30'
                    }`}
                  >
                    {copiedKey === 'email' ? <Check size={13} /> : <Copy size={13} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-[1.75rem] p-3.5 sm:p-5 border border-navy/5 shadow-sm flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4">
              <div className="w-9 h-9 sm:w-11 sm:h-11 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
                <Clock size={16} className="sm:w-[20px] sm:h-[20px]" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm sm:text-base font-extrabold text-navy mb-1">
                  {contact.hours.title}
                </h4>
                <p className="text-muted text-[11px] sm:text-sm leading-relaxed">
                  {contact.hours.lines.map((line, idx) => (
                    <React.Fragment key={line}>
                      {idx > 0 && <br />}
                      {line}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
