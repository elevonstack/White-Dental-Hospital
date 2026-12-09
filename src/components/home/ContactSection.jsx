import React from 'react';
import Logo from '../common/Logo';

/**
 * Professional Footer Closure for White Dental Hospital
 * 
 * Design Criteria:
 * - Professional modern typography (Plus Jakarta Sans)
 * - Large font sizes for high legibility and presence (WITHOUT bold/heavy weights)
 * - Zero yellow: monochrome Deep Purple (#371157) and pure white
 * - Content fills the vertical and horizontal space efficiently without empty voids
 * - 4 columns side by side:
 *   1. Large white logo & title (font-medium, text-2xl/3xl)
 *   2. Navigation links alone (font-normal, text-lg/xl, generous spacing)
 *   3. Numbered branches (font-medium, text-lg/xl with landmarks, generous spacing)
 *   4. Convincing quote (font-normal, text-lg/xl) + well-proportioned Contact Now button
 * - Cohesive single-line closure
 */

const WHATSAPP_URL = "https://wa.me/919655800777?text=Hi%20White%20Dental%20Hospital!%20I%20would%20like%20to%20enquire%20about%20your%20dental%20treatments.";

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'treatments', label: 'Treatments' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'branches', label: 'Branches' },
];

const NUMBERED_BRANCHES = [
  { num: '01', name: 'Jothipuram Branch', detail: 'Serving for 7 Years' },
  { num: '02', name: 'Karamadai Branch', detail: 'Serving for 4 Years' },
  { num: '03', name: 'Veerapandi Pirivu', detail: 'New Branch Opening Next Week' },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function ContactSection({ onNavigate, onShowNotice }) {
  const handleLinkClick = (linkId, label) => {
    if (linkId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (onNavigate) onNavigate('home');
      return;
    }

    if (linkId === 'about') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (onNavigate) onNavigate('about');
      return;
    }

    if (linkId === 'treatments') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (onNavigate) onNavigate('treatments');
      return;
    }

    if (linkId === 'facilities') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (onNavigate) onNavigate('facilities');
      return;
    }

    if (linkId === 'gallery') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (onNavigate) onNavigate('gallery');
      return;
    }

    if (linkId === 'branches') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (onNavigate) onNavigate('branches');
      return;
    }

    if (onShowNotice) {
      onShowNotice(label);
    } else if (onNavigate) {
      onNavigate(linkId);
    }
  };

  return (
    <footer id="contact" className="w-full bg-[#371157] text-white py-5 sm:py-6 md:py-7 border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 4-Column Layout: Center-aligned on mobile, left-aligned on tablet and desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-8 lg:gap-12 xl:gap-16 items-start text-center sm:text-left">
          
          {/* Column 1: Large White Logo & Professional Title */}
          <div className="flex flex-col items-center sm:items-start pr-0 lg:pr-2">
            <Logo 
              theme="white" 
              imgClassName="h-13 sm:h-15 lg:h-16"
              onClick={() => handleLinkClick('home', 'Home')}
              className="mb-1.5"
            />
            <h3 className="text-xl sm:text-2xl font-medium text-white tracking-tight leading-tight mt-1">
              White Dental Hospital
            </h3>
            <p className="text-sm sm:text-[15px] text-white/70 mt-1.5 leading-relaxed font-normal max-w-xs sm:max-w-none">
              Advanced &amp; Painless Dental Healthcare in Coimbatore.
            </p>
          </div>

          {/* Column 2: Navigation Links Alone (Larger font, normal weight, fills height) */}
          <div className="flex flex-col items-center sm:items-start pt-0.5">
            <nav className="flex flex-col items-center sm:items-start space-y-2 sm:space-y-2.5 w-full">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id, link.label)}
                  className="text-center sm:text-left text-[15px] sm:text-base lg:text-[17px] font-normal text-white/80 hover:text-white transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:underline"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Column 3: Numbered Branches (Larger font, normal/medium weight, fills height) */}
          <div id="branches" className="flex flex-col items-center sm:items-start pt-0.5">
            <div className="flex flex-col items-center sm:items-start space-y-2.5 sm:space-y-3 w-full">
              {NUMBERED_BRANCHES.map((branch) => (
                <div key={branch.num} className="flex flex-col items-center sm:items-start text-center sm:text-left">
                  <div className="flex items-baseline justify-center sm:justify-start gap-2">
                    <span className="text-sm sm:text-[15px] font-mono text-white/50 font-normal">
                      {branch.num}.
                    </span>
                    <span className="text-[16px] sm:text-[17px] font-medium text-white tracking-tight">
                      {branch.name}
                    </span>
                  </div>
                  <span className="text-xs sm:text-[13px] text-white/65 mt-0.5 sm:ml-6 font-normal">
                    {branch.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Larger Quote + Scaled Professional Button (No void space) */}
          <div className="flex flex-col items-center sm:items-start pt-0.5">
            {/* Convincing Quote in larger, non-bold professional font */}
            <p className="text-[15px] sm:text-base lg:text-[17px] text-white/90 leading-relaxed font-normal max-w-sm sm:max-w-none">
              &ldquo;Coimbatore&rsquo;s trusted dental hospital delivering advanced, painless treatments and gentle care for every smile.&rdquo;
            </p>

            {/* Contact Now Button (Comfortably sized, no yellow, white & purple) */}
            <div className="mt-4 w-full sm:w-auto flex justify-center sm:justify-start">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-white text-[#371157] text-[14px] sm:text-[15px] font-medium shadow-sm hover:bg-white/90 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#371157]"
                aria-label="Contact White Dental Hospital on WhatsApp"
              >
                {/* WhatsApp Icon */}
                <svg 
                  className="w-4 h-4 fill-[#371157] shrink-0" 
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2M12.04 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.04 3.67M9.53 7.34C9.36 7.34 9.09 7.4 8.87 7.65C8.65 7.89 8.02 8.48 8.02 9.69C8.02 10.9 8.91 12.06 9.03 12.22C9.15 12.39 10.74 14.86 13.21 15.91C15.26 16.79 15.68 16.62 16.12 16.58C16.56 16.54 17.55 15.99 17.75 15.42C17.96 14.85 17.96 14.36 17.9 14.26C17.83 14.16 17.67 14.1 17.42 13.98C17.17 13.85 15.96 13.26 15.73 13.18C15.51 13.09 15.34 13.05 15.18 13.3C15.01 13.55 14.54 14.1 14.4 14.26C14.25 14.43 14.11 14.45 13.86 14.33C13.62 14.2 12.83 13.94 11.89 13.11C11.16 12.46 10.66 11.65 10.52 11.41C10.38 11.16 10.5 11.03 10.63 10.91C10.74 10.8 10.88 10.62 11.01 10.47C11.13 10.33 11.17 10.22 11.25 10.06C11.34 9.89 11.29 9.75 11.23 9.63C11.17 9.5 10.7 8.35 10.5 7.88C10.31 7.42 10.11 7.48 9.96 7.47C9.82 7.46 9.67 7.46 9.53 7.34Z" />
                </svg>
                <span>Contact Now</span>
              </a>
            </div>
          </div>

        </div>

        {/* Clean, Subtle Bottom Copyright */}
        <div className="mt-5 pt-3.5 border-t border-white/10 text-center">
          <p className="text-xs sm:text-[13px] text-white/50 font-normal">
            &copy; {CURRENT_YEAR} White Dental Hospital. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
