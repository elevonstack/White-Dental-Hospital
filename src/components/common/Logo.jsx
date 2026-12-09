import React from 'react';
import logoPurple from '../../assets/logo-purple.png';
import logoLight from '../../assets/logo.png';
import logoWhite from '../../assets/logo-white.png';

/**
 * Hospital Logo Component
 * 
 * Supports:
 * - theme="dark" (default): Purple text for light backgrounds (navbar, cards)
 * - theme="light": White/Yellow text for dark backgrounds
 * - theme="white": 100% pure white logo for monochrome dark purple footer
 */
export default function Logo({ onClick, className = '', imgClassName = '', theme = 'dark' }) {
  let logoSrc = logoPurple;
  if (theme === 'white') {
    logoSrc = logoWhite;
  } else if (theme === 'light') {
    logoSrc = logoLight;
  }

  const defaultImgClass = "h-10 sm:h-12 md:h-13 w-auto object-contain transition-transform duration-200 hover:scale-[1.02]";

  return (
    <a
      href="#home"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg transition-transform duration-200 active:scale-95 ${className}`}
      aria-label="White Dental Hospital - Home"
    >
      <img
        src={logoSrc}
        alt="White Dental Hospital"
        className={imgClassName ? `${imgClassName} w-auto object-contain transition-transform duration-200 hover:scale-[1.02]` : defaultImgClass}
        loading="eager"
      />
    </a>
  );
}
