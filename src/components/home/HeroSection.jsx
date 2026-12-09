import React from 'react';
// Official dental clinic operatory visual
import heroClinicImg from '../../assets/hero-clinic.png';
import heroReceptionImg from '../../assets/hero-reception.jpg';

/**
 * Hero Section Component for White Dental Hospital
 * 
 * Features:
 * - Full-bleed background image across the entire section without borders or cards
 * - Neutral transparent tint overlay spreading across ~3/4 of the section to host text with high contrast
 * - Seamless natural image separation on the right side
 * - Main heading: "Advanced" (very large), "Painless Dentistry" & "& Complete Oral Healthcare"
 * - Description for White Dental Hospital, Coimbatore
 * - CTA 1: "Explore Treatments"
 * - CTA 2: "Enquire on WhatsApp" (+919655800777 with prefilled enquiry text)
 */

const WHATSAPP_URL = "https://wa.me/919655800777?text=Hi%20White%20Dental%20Hospital!%20I%20would%20like%20to%20enquire%20about%20your%20dental%20treatments.";

export default function HeroSection({ onExploreTreatments }) {
  return (
    <section className="relative w-full overflow-hidden bg-white min-h-[500px] md:min-h-[560px] lg:min-h-[620px] flex flex-col lg:flex-row lg:items-center border-b border-slate-100">

      {/* 1. Complete Background Image (Edge to edge, full stretch) */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src={heroClinicImg}
          alt="White Dental Hospital Operatory"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
      </div>

      {/* 2. Translucent Grey-White Coat (Uniform soft milky veil matching reference image) */}
      <div
        className="absolute inset-0 bg-[#f1f3f6]/85 pointer-events-none"
        style={{ backgroundColor: 'rgba(241, 243, 246, 0.85)' }}
        aria-hidden="true"
      />

      {/* 3. Text & Content Layer */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="max-w-2xl lg:max-w-3xl xl:max-w-4xl text-left">

          {/* Main Heading */}
          <h1 className="mb-6 font-['Manrope'] tracking-tight">
            <span className="block text-[40px] min-[380px]:text-5xl sm:text-6xl md:text-7xl lg:text-[66px] xl:text-[76px] font-extrabold text-[#371157] leading-[1.05] mb-2 sm:mb-2.5">
              Advanced
            </span>
            <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[46px] font-bold text-[#371157] leading-[1.18]">
              Painless Dentistry
            </span>
            <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[46px] font-bold text-slate-800 leading-[1.18] mt-1 sm:mt-1.5">
              &amp; Complete Oral Healthcare
            </span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mb-8">
            Experience patient-focused dental care with modern technology, advanced facilities and a gentle approach at{' '}
            <strong className="font-semibold text-[#371157]">White Dental Hospital, Coimbatore</strong>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">

            {/* CTA: Enquire on WhatsApp (Purple) */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#371157] text-white text-sm sm:text-base font-bold shadow-sm hover:bg-[#4c1879] hover:shadow-md transition-all duration-200 active:scale-[0.98] group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#371157] focus-visible:ring-offset-2"
              aria-label="Enquire about dental treatments on WhatsApp"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-white transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              <span>Enquire on WhatsApp</span>
            </a>

            {/* Secondary CTA: Explore Treatments */}
            <button
              type="button"
              onClick={onExploreTreatments}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#371157] border-2 border-[#371157] text-sm sm:text-base font-bold shadow-xs hover:bg-purple-50 hover:shadow transition-all duration-200 active:scale-[0.98] cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#371157] focus-visible:ring-offset-2"
            >
              <span>Explore Treatments</span>
              <svg
                className="w-4 h-4 text-[#371157] transition-transform duration-200 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>

          </div>

        </div>
      </div>

      {/* 4. Right Side Full-Bleed Reception Image (No border, no card, distinguished clean edge) */}
      <div className="relative z-[5] w-full h-64 sm:h-80 lg:h-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-[43%] xl:w-[45%]">
        <img
          src={heroReceptionImg}
          alt="White Dental Hospital Reception Lounge Coimbatore"
          className="w-full h-full object-cover object-center block"
          loading="eager"
        />
      </div>
    </section>
  );
}
