import React from 'react';
import siteContent from '../content/siteContent.json';

const Footer = () => {
  const { brand, footer } = siteContent;

  return (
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
  );
};

export default Footer;
