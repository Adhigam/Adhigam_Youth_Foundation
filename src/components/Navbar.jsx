import React, { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import siteContent from '../content/siteContent.json';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { brand, navbar } = siteContent;

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 30;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'glass shadow-[0_8px_30px_rgba(30,27,58,0.06)] py-2'
          : 'bg-cream/95 md:bg-cream/85 md:backdrop-blur-md py-2.5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2.5 sm:gap-3 group">
          <img
            src={brand.logo}
            alt={brand.logoAlt}
            width="114"
            height="64"
            decoding="async"
            className="h-10 sm:h-14 md:h-16 w-auto rounded-full shadow-sm border border-navy/10 bg-white transition-transform duration-300 group-hover:scale-105"
          />
          <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-navy">
            {brand.name}
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-1 bg-white/90 px-3 py-1.5 rounded-full border border-navy/10 shadow-sm">
            {navbar.links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="px-4 py-1.5 rounded-full text-sm font-semibold text-navy/80 hover:text-teal-dark hover:bg-teal-soft transition-colors duration-200 inline-block"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={navbar.donateButton.href}
            className="bg-primary text-navy px-6 py-2.5 rounded-full font-extrabold text-sm shadow-md shadow-primary/20 hover:bg-[#e5641b] hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center gap-2"
          >
            <Heart size={15} className="fill-navy/20" />
            {navbar.donateButton.label}
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="md:hidden w-9 h-9 rounded-full bg-white border border-navy/10 flex items-center justify-center text-navy focus:outline-none shadow-sm"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {/* Mobile Menu - Compact Floating Single-Column List */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 px-4 transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-[420px] pt-2 pb-3 opacity-100' : 'max-h-0 pt-0 pb-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-cream rounded-2xl border border-navy/10 shadow-xl p-3">
          <ul className="flex flex-col gap-0.5 mb-2.5">
            {navbar.links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="block py-1.5 px-3 rounded-xl text-center text-navy font-bold text-xs hover:bg-teal-soft hover:text-teal-dark transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={navbar.donateButton.href}
            className="w-full bg-primary text-navy py-2 rounded-full font-extrabold text-xs text-center block shadow-md shadow-primary/20 hover:bg-[#e5641b] transition-colors"
            onClick={() => setIsOpen(false)}
          >
            {navbar.donateButton.mobileLabel}
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
