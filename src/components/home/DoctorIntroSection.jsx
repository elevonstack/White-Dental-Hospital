import React from 'react';
import { ArrowRight } from 'lucide-react';
import doctorImg from '../../assets/dr-ganasree-deepak.jpg';

/**
 * DoctorIntroSection Component
 * 
 * Minimal introduction to Chief Doctor Dr. Ganasree on the Home page,
 * positioned between Our Dental Services and Why Choose Us.
 * 
 * Features:
 * - Image stretches seamlessly from top to bottom of the section (full height)
 * - Ultra-minimal, refined typography matching the rest of the page
 * - Clear credentials and 1-sentence SEO clinical summary
 * - Direct navigation button to full doctor overview on About page
 */

export default function DoctorIntroSection({ onNavigate }) {
  return (
    <section className="relative w-full bg-[#fcfbfe] border-b border-purple-100/70 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-stretch">

        {/* Left Column: Minimal Doctor Intro Text */}
        <div className="w-full md:w-[56%] lg:w-[56%] py-8 sm:py-10 lg:py-12 md:pr-8 lg:pr-10 flex flex-col justify-center text-left order-2 md:order-1">

          {/* Eyebrow & Clinical Experience */}
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-xs sm:text-sm font-mono font-bold text-[#371157] tracking-wider uppercase">
              Meet Our Chief Doctor
            </span>
            <span className="text-xs sm:text-sm font-semibold text-slate-500">
              • 7+ Years Clinical Practice
            </span>
          </div>

          {/* Doctor Name & Degrees */}
          <h2 className="text-2xl min-[360px]:text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#371157] tracking-tight font-['Manrope'] mb-2 leading-tight break-words">
            Dr. Ganasree{' '}
            <span className="text-base min-[360px]:text-lg sm:text-xl lg:text-2xl font-bold text-slate-700 font-sans block sm:inline">
              B.D.S., F.A.D.A.
            </span>
          </h2>

          {/* Designation */}
          <p className="text-base sm:text-lg lg:text-xl font-bold text-slate-800 tracking-tight mb-3">
            Dental Surgeon &amp; Certified RCT Specialist
          </p>

          {/* Minimal 1-Sentence SEO Summary */}
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal mb-6 max-w-xl">
            Specializing in painless single-visit laser root canals, aesthetic smile makeovers, and gentle family dental care in Coimbatore.
          </p>

          {/* Action Navigation Button */}
          <div>
            <button
              type="button"
              onClick={() => {
                if (onNavigate) onNavigate('doctor');
              }}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#371157] text-white text-sm sm:text-base font-bold shadow-sm hover:bg-[#4c1879] hover:shadow-md transition-all active:scale-95 cursor-pointer group"
            >
              <span>View Full Doctor Profile</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>

        {/* Right Column: Framed Doctor Photo with Proper Border Line & White Padding */}
        <div className="w-full md:w-[44%] lg:w-[44%] pt-4 pb-2 md:py-2.5 flex items-stretch order-1 md:order-2">
          <div className="w-full h-80 sm:h-96 md:h-auto bg-white border-[3px] border-[#371157] p-2 sm:p-2.5 flex">
            <div className="relative w-full h-full overflow-hidden">
              <img
                src={doctorImg}
                alt="Dr. Ganasree - Chief Dental Surgeon, White Dental Hospital Coimbatore"
                className="w-full h-full object-cover object-[39%_28%] scale-[1.34] absolute inset-0 block"
                loading="lazy"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
