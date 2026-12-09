import React from 'react';
import { Heart, Cpu, ShieldCheck, FileCheck, MapPin } from 'lucide-react';

/**
 * Why Choose Us Section Component
 * 
 * Features:
 * - Centered, large "Why Choose Us" headline
 * - Zero yellow accents (pure Deep Purple #371157, clean white, slate)
 * - Bold horizontal timestamp line running through the center of all marks
 * - Distinct icon inside each bolder circular timestamp marking
 * - Centered text directly below each respective marking
 */

const WHY_CHOOSE_ITEMS = [
  {
    step: '01',
    title: 'Gentle & Patient-Focused Care',
    icon: Heart,
  },
  {
    step: '02',
    title: 'Advanced Dental Technology',
    icon: Cpu,
  },
  {
    step: '03',
    title: 'Hygiene & Patient Safety',
    icon: ShieldCheck,
  },
  {
    step: '04',
    title: 'Transparent Treatment Guidance',
    icon: FileCheck,
  },
  {
    step: '05',
    title: 'Convenient Clinic Access',
    icon: MapPin,
  },
];

export default function WhyChooseUsSection() {
  return (
    <section id="why-us" className="relative bg-white pt-7 pb-10 sm:pt-9 sm:pb-12 lg:pt-11 lg:pb-14 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Large Section Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#371157] text-center tracking-tight mb-8 sm:mb-10 font-['Manrope']">
          Why Choose Us
        </h2>

        {/* Timestamp Timeline Container */}
        <div className="relative">
          
          {/* Horizontal Connecting Timestamp Line (Desktop / Tablet) */}
          <div 
            className="hidden md:block absolute top-7 left-12 right-12 h-[3px] bg-[#371157]/20 -z-0"
            aria-hidden="true"
          />

          {/* Vertical Connecting Timestamp Line (Mobile) */}
          <div 
            className="md:hidden absolute top-7 bottom-7 left-1/2 -translate-x-1/2 w-[3px] bg-[#371157]/20 -z-0"
            aria-hidden="true"
          />

          {/* Timeline Nodes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-7 md:gap-4 lg:gap-6 relative z-10">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const IconComponent = item.icon;
              return (
                <div 
                  key={item.step} 
                  className="group flex flex-col items-center text-center relative"
                >
                  {/* Bolder Timestamp Circular Marking with Icon */}
                  <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-white border-2 border-[#371157] shadow-sm text-[#371157] group-hover:bg-[#371157] group-hover:text-white group-hover:scale-110 transition-all duration-200 shrink-0">
                    <IconComponent className="w-6 h-6 stroke-[2.2]" />
                  </div>

                  {/* Step Monospace Tag */}
                  <span className="text-xs font-mono font-bold text-[#371157]/70 mt-2.5 mb-1 tracking-wider">
                    {item.step}
                  </span>

                  {/* Center-Aligned Heading Below Marking */}
                  <h3 className="text-base md:text-sm lg:text-base xl:text-lg font-bold text-slate-800 tracking-tight leading-snug font-['Manrope'] max-w-[190px] mx-auto group-hover:text-[#371157] transition-colors">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
