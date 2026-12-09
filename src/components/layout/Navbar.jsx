import React, { useState } from 'react';
import Logo from '../common/Logo';

/**
 * Reusable Header / Navbar Component for White Dental Hospital
 * 
 * Features:
 * - Brand Colors: Deep Purple (#371157), Accent Yellow (#FFF256), Pure White (#FFFFFF)
 * - Navigation links: Home | About Us | Treatments | Facilities | Gallery | Branches (Enlarged for readability)
 * - Logo: Enlarged for clear, prominent brand recognition
 * - WhatsApp CTA: "Contact Now" enlarged with white icon (static, non-blinking)
 * - Responsive: Desktop, Tablet (adaptive spacing), Mobile (slide-out drawer)
 * - Non-broken placeholders for future phase pages
 */

const WHATSAPP_URL = "https://wa.me/919655800777?text=Hi%20White%20Dental%20Hospital!%20I%20would%20like%20to%20enquire%20about%20your%20dental%20treatments.";

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home', isCurrent: true },
  { id: 'about', label: 'About Us', href: '#about', isCurrent: false },
  { id: 'treatments', label: 'Treatments', href: '#treatments', isCurrent: false },
  { id: 'facilities', label: 'Facilities', href: '#facilities', isCurrent: false },
  { id: 'gallery', label: 'Gallery', href: '#gallery', isCurrent: false },
  { id: 'branches', label: 'Branches', href: '#branches', isCurrent: false },
];

export default function Navbar({ activePage = 'home', onNavigate, onShowNotice }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (link) => {
    setMobileMenuOpen(false);

    if (link.id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (onNavigate) onNavigate('home');
      return;
    }

    if (link.id === 'about') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (onNavigate) onNavigate('about');
      return;
    }

    if (link.id === 'treatments') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (onNavigate) onNavigate('treatments');
      return;
    }

    if (link.id === 'facilities') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (onNavigate) onNavigate('facilities');
      return;
    }

    if (link.id === 'gallery') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (onNavigate) onNavigate('gallery');
      return;
    }

    if (link.id === 'branches') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (onNavigate) onNavigate('branches');
      return;
    }

    // For future pages not yet implemented in Phase 1
    if (onShowNotice) {
      onShowNotice(link.label);
    } else if (onNavigate) {
      onNavigate(link.id);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-100 py-3 sm:py-3.5 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Hospital Logo (Enlarged) */}
          <div className="shrink-0 flex items-center">
            <Logo onClick={() => handleLinkClick(NAV_LINKS[0])} />
          </div>

          {/* Desktop Navigation Links (Enlarged) */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2.5">
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link)}
                  className={`px-3 xl:px-3.5 py-2 rounded-lg text-[15px] xl:text-base font-semibold transition-all duration-200 relative group cursor-pointer ${isActive
                    ? 'text-[#371157]'
                    : 'text-slate-700 hover:text-[#371157] hover:bg-[#371157]/5'
                    }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                  {/* Subtle active / hover indicator */}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#371157] rounded-full" />
                  )}
                  {!isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#FFF256] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Tablet & Desktop Contact Now CTA (Enlarged) */}
          <div className="hidden md:flex items-center space-x-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-[#371157] text-white text-sm sm:text-base font-bold tracking-wide shadow-sm hover:bg-[#4c1879] hover:shadow-md transition-all duration-200 active:scale-95 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#371157] focus-visible:ring-offset-2"
              aria-label="Contact White Dental Hospital on WhatsApp"
            >
              {/* WhatsApp Icon in clean white (static, non-blinking) */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-white transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              <span>Contact Now</span>
            </a>
          </div>

          {/* Tablet & Mobile Hamburger Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Quick Contact button for mobile top bar (compact) */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="md:hidden p-2.5 rounded-xl bg-[#371157] text-white hover:bg-[#4c1879] transition-colors shadow-xs"
              aria-label="Contact on WhatsApp"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-white"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-700 hover:text-[#371157] hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#371157] transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            >
              {mobileMenuOpen ? (
                // Close 'X' icon
                <svg
                  className="w-6 h-6 text-[#371157]"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // Hamburger icon
                <svg
                  className="w-6 h-6 text-[#371157]"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Backdrop Overlay (Click outside to close - below top nav, no blur) */}
      <div
        className={`fixed inset-0 top-[56px] sm:top-[64px] z-40 bg-black/40 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Navigation Dropdown (Neatly slides Down and Up, instantly visible) */}
      <div
        className={`absolute top-full left-0 right-0 w-full bg-white border-b border-slate-200/90 shadow-2xl lg:hidden z-50 transition-all duration-300 ease-in-out transform origin-top ${
          mobileMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex flex-col space-y-2">
          
          <p className="px-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Menu Navigation
          </p>

          {/* Enlarged, Spacious Mobile Navigation Links */}
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link)}
                className={`w-full flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl text-base sm:text-lg font-bold transition-all text-left cursor-pointer ${
                  isActive
                    ? 'bg-[#371157] text-white shadow-xs'
                    : 'text-slate-800 hover:bg-[#371157]/5 hover:text-[#371157]'
                }`}
              >
                <span>{link.label}</span>
                {isActive ? (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFF256]" />
                ) : (
                  <svg
                    className="w-4 h-4 text-slate-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </button>
            );
          })}

          {/* Full-Width Prominent Contact Now Action */}
          <div className="pt-3 border-t border-slate-100 mt-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2.5 px-5 py-3.5 sm:py-4 rounded-xl bg-[#371157] text-white text-base sm:text-lg font-bold shadow hover:bg-[#4c1879] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-white"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              <span>Contact Now</span>
            </a>
          </div>

          {/* Quick Hospital Contact Details Strip */}
          <div className="pt-2 text-xs sm:text-sm text-slate-500 flex flex-wrap items-center justify-between gap-2 px-2">
            <span className="font-semibold text-slate-700">Coimbatore • Tamil Nadu</span>
            <span className="font-mono text-[#371157] font-bold">+91 96558 00777</span>
          </div>

        </div>
      </div>
    </header>
  );
}
