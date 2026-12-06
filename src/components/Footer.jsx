import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ChevronDown } from 'lucide-react';
import siteContent from '../content/siteContent.json';

const Footer = () => {
  const { brand, contact, footer } = siteContent;
  const [hqOpen, setHqOpen] = useState(false);

  return (
    <>
      {/* Pre-Footer Contact Section */}
      <section id="contact" className="lazy-section py-12 sm:py-16 md:py-20 bg-cream border-t border-navy/10">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="grid grid-cols-1 min-[340px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-8 items-start">
            {/* Address Card with Collapsible HQ Address */}
            <div className="bg-white rounded-2xl sm:rounded-[1.75rem] p-3.5 sm:p-6 border border-navy/5 shadow-sm flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4 h-full">
              <div className="w-9 h-9 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
                <MapPin size={16} className="sm:w-[22px] sm:h-[22px]" />
              </div>
              <div className="min-w-0 w-full">
                <h4 className="text-sm sm:text-lg font-extrabold text-navy mb-1">{contact.address.title}</h4>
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

            <div className="bg-white rounded-2xl sm:rounded-[1.75rem] p-3.5 sm:p-6 border border-navy/5 shadow-sm flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4 h-full">
              <div className="w-9 h-9 sm:w-12 sm:h-12 bg-secondary/25 rounded-full flex items-center justify-center text-navy flex-shrink-0">
                <Phone size={16} className="sm:w-[22px] sm:h-[22px]" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm sm:text-lg font-extrabold text-navy mb-1">{contact.phone.title}</h4>
                <p className="text-muted text-[11px] sm:text-sm leading-relaxed font-medium">
                  {contact.phone.numbers.map((num, idx) => (
                    <React.Fragment key={num}>
                      {idx > 0 && <br />}
                      {num}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-[1.75rem] p-3.5 sm:p-6 border border-navy/5 shadow-sm flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4 h-full">
              <div className="w-9 h-9 sm:w-12 sm:h-12 bg-teal/10 rounded-full flex items-center justify-center text-teal flex-shrink-0">
                <Mail size={16} className="sm:w-[22px] sm:h-[22px]" />
              </div>
              <div className="min-w-0 w-full">
                <h4 className="text-sm sm:text-lg font-extrabold text-navy mb-1">{contact.email.title}</h4>
                <a
                  href={`mailto:${contact.email.address}`}
                  className="text-primary hover:underline text-[11px] sm:text-sm break-all font-bold block"
                >
                  {contact.email.address}
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-[1.75rem] p-3.5 sm:p-6 border border-navy/5 shadow-sm flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4 h-full">
              <div className="w-9 h-9 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
                <Clock size={16} className="sm:w-[22px] sm:h-[22px]" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm sm:text-lg font-extrabold text-navy mb-1">{contact.hours.title}</h4>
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
      </section>

      {/* Main Footer */}
      <footer className="lazy-section bg-navy text-white pt-8 sm:pt-14 pb-5 sm:pb-7">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 sm:gap-10 mb-6 sm:mb-10">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={brand.logo}
                  alt={brand.logoAlt}
                  width="96"
                  height="54"
                  loading="lazy"
                  decoding="async"
                  className="h-10 sm:h-12 w-auto rounded-full border-2 border-secondary bg-white shadow-sm"
                />
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-none">{brand.name}</h3>
                  <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-widest text-secondary">
                    {brand.tagline}
                  </span>
                </div>
              </div>
              <p className="text-white/70 mb-4 leading-relaxed text-xs sm:text-sm">{footer.description}</p>
              <div className="flex gap-2.5">
                <a
                  href={footer.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-navy transition-colors text-white"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href={footer.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-navy transition-colors text-white"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Link Columns: stacked with horizontal flex on <340px, 3 side-by-side columns from >=340px */}
            <div className="lg:col-span-3 grid grid-cols-1 min-[340px]:grid-cols-3 gap-5 sm:gap-8">
              <div>
                <h4 className="text-sm sm:text-base font-extrabold mb-2 sm:mb-4 pb-1 border-b border-white/15 inline-block text-secondary">
                  {footer.quickLinksTitle}
                </h4>
                <ul className="flex flex-wrap min-[340px]:flex-col gap-x-4 gap-y-1.5 min-[340px]:gap-0 min-[340px]:space-y-1.5 sm:space-y-2.5 text-xs sm:text-sm">
                  {footer.quickLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-white/70 hover:text-primary hover:translate-x-1 inline-block transition-all font-medium"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm sm:text-base font-extrabold mb-2 sm:mb-4 pb-1 border-b border-white/15 inline-block text-secondary">
                  {footer.programsTitle}
                </h4>
                <ul className="flex flex-wrap min-[340px]:flex-col gap-x-4 gap-y-1.5 min-[340px]:gap-0 min-[340px]:space-y-1.5 sm:space-y-2.5 text-xs sm:text-sm">
                  {footer.programLinks.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="text-white/70 hover:text-primary hover:translate-x-1 inline-block transition-all font-medium">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm sm:text-base font-extrabold mb-2 sm:mb-4 pb-1 border-b border-white/15 inline-block text-secondary">
                  {footer.getInvolvedTitle}
                </h4>
                <ul className="flex flex-wrap min-[340px]:flex-col gap-x-4 gap-y-1.5 min-[340px]:gap-0 min-[340px]:space-y-1.5 sm:space-y-2.5 text-xs sm:text-sm">
                  {footer.getInvolvedLinks.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="text-white/70 hover:text-primary hover:translate-x-1 inline-block transition-all font-medium">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-4 sm:pt-6 border-t border-white/10 text-center text-white/55 text-[11px] sm:text-xs flex flex-col md:flex-row justify-between items-center gap-1.5 sm:gap-4">
            <p>&copy; {new Date().getFullYear()} {footer.copyrightHolder}</p>
            <p className="text-white/70 font-medium">{footer.professionalNote}</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
