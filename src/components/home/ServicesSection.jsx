import React from 'react';

/**
 * Our Dental Services Section Component
 * 
 * Features:
 * - Tightened, clean spacing above section
 * - "Our Dental Services" label placed directly on top of heading
 * - "Complete Dental Care for Every Smile" sized in a balanced, smaller proportion
 * - Right column: Minimal plain text numbered list
 */

const SERVICES_LIST = [
  {
    id: 'laser-rct',
    number: '01',
    title: 'Single-Visit / Laser Root Canal Treatment',
  },
  {
    id: 'implants',
    number: '02',
    title: 'Dental Implants',
  },
  {
    id: 'aligners',
    number: '03',
    title: 'Braces & Clear Aligners',
  },
  {
    id: 'whitening-smile',
    number: '04',
    title: 'Teeth Whitening & Smile Makeovers',
  },
  {
    id: 'wisdom-tooth',
    number: '05',
    title: 'Painless Wisdom Tooth Extraction',
  },
];

export default function ServicesSection({ onExploreTreatments }) {
  return (
    <section id="services" className="relative bg-white pt-6 pb-8 sm:pt-8 sm:pb-10 lg:pt-10 lg:pb-12 border-b border-[#371157]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          
          {/* Left Column: Heading, Description & Action */}
          <div className="lg:col-span-5 flex flex-col items-start">
            
            {/* Main Section Heading (Bolder Title) */}
            <h2 className="text-2xl min-[360px]:text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#371157] tracking-tight leading-tight mb-4 font-['Manrope']">
              Our Dental Services
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-5 max-w-xl">
              From routine dental care to advanced treatments, we offer comprehensive solutions to help you maintain a healthy and confident smile.
            </p>

            {/* Explore All Treatments CTA Button */}
            <button
              type="button"
              onClick={onExploreTreatments}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#371157] text-white text-sm sm:text-base font-semibold shadow-sm hover:bg-[#4c1879] hover:shadow-md transition-all duration-200 active:scale-[0.98] cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#371157] focus-visible:ring-offset-2"
            >
              <span>Explore All Treatments</span>
              <svg
                className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-1"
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

          {/* Right Column: Minimal Plain Text Services List */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-slate-100 border-t border-b border-slate-100">
            {SERVICES_LIST.map((service) => (
              <div
                key={service.id}
                className="flex items-center gap-4 sm:gap-6 py-3.5 sm:py-4"
              >
                {/* Number Indicator */}
                <span className="text-base sm:text-lg font-mono font-bold text-[#371157]/50 shrink-0">
                  {service.number}
                </span>

                {/* Plain Text Service Title */}
                <span className="text-base min-[380px]:text-lg sm:text-xl lg:text-[22px] font-bold text-slate-800 tracking-tight font-['Manrope'] break-words">
                  {service.title}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
