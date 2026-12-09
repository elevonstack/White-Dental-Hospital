import React from 'react';
import HeroSection from '../components/home/HeroSection';
import ServicesSection from '../components/home/ServicesSection';
import DoctorIntroSection from '../components/home/DoctorIntroSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import NextPageButton from '../components/common/NextPageButton';
import ContactSection from '../components/home/ContactSection';

/**
 * HomePage Component
 * Integrates:
 * 1. HeroSection
 * 2. ServicesSection (Our Dental Services)
 * 3. DoctorIntroSection (Simple Chief Doctor Introduction with Photo & Navigation)
 * 4. WhyChooseUsSection (Why Choose Us Horizontal Timeline)
 * 5. ContactSection (Deep Purple Contact & Branch Locations Closure)
 */

export default function HomePage({ notice, onDismissNotice, onExploreTreatments, onNavigate, onShowNotice }) {
  return (
    <main id="home" className="flex-1 w-full bg-white">
      {/* Non-intrusive interactive notice banner for future phase placeholders */}
      {notice && (
        <aside
          role="status"
          aria-live="polite"
          className="bg-[#371157] text-white px-4 py-2.5 transition-all duration-300 shadow-inner flex items-center justify-between text-xs sm:text-sm relative z-30"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FFF256] animate-pulse" />
              <p>
                <strong className="font-semibold text-[#FFF256]">{notice}</strong>{' '}
                <span className="text-white/80">is scheduled for next phase development. Enquiries are welcome on WhatsApp.</span>
              </p>
            </div>
            <button
              type="button"
              onClick={onDismissNotice}
              className="ml-4 p-1 rounded-md text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Dismiss notice"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </aside>
      )}

      {/* 1. Hero Section */}
      <HeroSection onExploreTreatments={onExploreTreatments} />

      {/* 2. Our Dental Services Section */}
      <ServicesSection onExploreTreatments={onExploreTreatments} />

      {/* 3. Chief Doctor Simple Introduction Section */}
      <DoctorIntroSection onNavigate={onNavigate} />

      {/* 4. Why Choose Us Section */}
      <WhyChooseUsSection />

      {/* Mobile & Tablet Next Page CTA */}
      <NextPageButton
        label="Explore About Us"
        onClick={() => onNavigate && onNavigate('about')}
      />

      {/* 5. Contact & Branches Closure Section */}
      <ContactSection onNavigate={onNavigate} onShowNotice={onShowNotice} />
    </main>
  );
}
