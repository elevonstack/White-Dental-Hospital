import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

/**
 * NextPageButton Component
 * 
 * Shown exclusively on Mobile & Tablet viewports (lg:hidden) where the top navigation bar is toggled.
 * Placed at the end of a page right before the ContactSection footer to guide visitors smoothly
 * backward and forward through the hospital's pages: Home <-> About Us <-> Treatments <-> Facilities <-> Branches.
 */
export default function NextPageButton({ label, onClick, backLabel, onBack }) {
  return (
    <div className="lg:hidden w-full bg-white py-6 sm:py-8 px-4 sm:px-6 border-t border-slate-100">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
        {onBack && backLabel && (
          <button
            type="button"
            onClick={onBack}
            className="w-full sm:w-auto sm:min-w-[200px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:py-4 rounded-xl bg-white text-[#371157] border-2 border-[#371157] text-sm sm:text-base font-bold tracking-wide shadow-xs hover:bg-purple-50 active:scale-[0.98] transition-all duration-200 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#371157] focus-visible:ring-offset-2"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-[#371157] transition-transform duration-200 group-hover:-translate-x-1 shrink-0" />
            <span>{backLabel}</span>
          </button>
        )}

        {onClick && label && (
          <button
            type="button"
            onClick={onClick}
            className="w-full sm:w-auto sm:min-w-[240px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-xl bg-[#371157] text-white text-sm sm:text-base font-bold tracking-wide shadow-sm hover:bg-[#4c1879] active:scale-[0.98] transition-all duration-200 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#371157] focus-visible:ring-offset-2"
          >
            <span>{label}</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-white transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
}
