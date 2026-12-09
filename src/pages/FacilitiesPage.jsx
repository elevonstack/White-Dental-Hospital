import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Cpu, 
  ShieldCheck, 
  MessageCircle 
} from 'lucide-react';
import ContactSection from '../components/home/ContactSection';
import NextPageButton from '../components/common/NextPageButton';

// Authentic hospital facility photography
import receptionLoungeImg from '../assets/facilities/reception-lounge.jpg';
import operatoryChair1Img from '../assets/facilities/operatory-chair-1.jpg';
import operatoryCubicle2Img from '../assets/facilities/operatory-cubicle-2.jpg';
import clinicEntranceImg from '../assets/facilities/clinic-entrance.jpg';
import doctorConsultationImg from '../assets/facilities/doctor-consultation.jpg';
import waitingLoungeTvImg from '../assets/facilities/waiting-lounge-tv.jpg';
import diagnosticRoomImg from '../assets/facilities/diagnostic-room.jpg';

const WHATSAPP_URL = "https://wa.me/919655800777?text=Hi%20White%20Dental%20Hospital!%20I%20would%20like%20to%20enquire%20about%20your%20clinic%20facilities%20and%20book%20an%20appointment.";

/**
 * 7 Authentic Facility Photographs
 */
const FACILITY_PHOTOS = [
  {
    id: 'reception',
    title: 'Hospital Reception & Welcome Lounge',
    category: 'Welcome Desk',
    image: receptionLoungeImg,
    alt: 'White Dental Hospital Reception Desk with ambient purple lighting and chandelier in Coimbatore',
  },
  {
    id: 'operatory-1',
    title: 'Advanced Treatment Operatory 1',
    category: 'Clinical Operatory',
    image: operatoryChair1Img,
    alt: 'Ergonomic dental treatment chair and rotary instruments at White Dental Hospital',
  },
  {
    id: 'operatory-2',
    title: 'Glass Cubicle Operatory & X-Ray Station',
    category: 'Clinical Operatory',
    image: operatoryCubicle2Img,
    alt: 'Glass partitioned treatment cubicle with dental emblem and digital operatory unit',
  },
  {
    id: 'entrance',
    title: 'Hospital Facade & Street-Level Entry',
    category: 'Clinic Entrance',
    image: clinicEntranceImg,
    alt: 'Glass entrance facade of White Dental Hospital Coimbatore',
  },
  {
    id: 'consultation',
    title: 'Chief Doctor Consultation Chamber',
    category: 'Consultation Suite',
    image: doctorConsultationImg,
    alt: 'Private doctor consultation desk for patient diagnosis and treatment planning',
  },
  {
    id: 'waiting-lounge',
    title: 'Patient Waiting Lounge & Infotainment',
    category: 'Comfort Amenities',
    image: waitingLoungeTvImg,
    alt: 'Air-conditioned patient waiting area with leather seating and television display',
  },
  {
    id: 'diagnostic-room',
    title: 'Clinical Examination & Diagnostic Room',
    category: 'Diagnostic Suite',
    image: diagnosticRoomImg,
    alt: 'Patient examination room with tooth anatomy chart and clinical couch',
  },
];

/**
 * Minimal Bulleted Facilities Data
 */
const CLINICAL_FACILITIES = [
  {
    title: 'Advanced Dental Operatories',
    desc: 'Motorized ergonomic treatment chairs with shadowless LED lighting and vibration-free rotary systems.',
  },
  {
    title: 'Class-B Hospital Autoclaving',
    desc: '100% sealed-pouch sterile instrument protocol opened fresh chairside for zero cross-infection.',
  },
  {
    title: 'Digital Diagnostics & Imaging',
    desc: 'High-definition intraoral cameras and apex locators for microscopic precision and painless single-visit RCT.',
  },
  {
    title: 'Private Doctor Consultation Suites',
    desc: 'Confidential one-on-one consultation chambers for digital radiograph reviews and clear treatment planning.',
  },
];

const PATIENT_AMENITIES = [
  {
    title: 'Air-Conditioned Waiting Lounge',
    desc: 'Spacious leather seating, ambient lighting, infotainment display, and pure drinking water.',
  },
  {
    title: 'Child-Friendly Examination Bay',
    desc: 'Vibrant, fear-free clinical environment designed to keep children and families relaxed.',
  },
  {
    title: 'Street-Level Accessible Entry',
    desc: 'Easy ground-floor access with welcoming glass facade and front-desk appointment assistance.',
  },
  {
    title: 'Multi-Stage Hygiene Protocols',
    desc: 'Ultrasonic bio-cleaning, medical-grade disposables, and operatory surface sanitization between patients.',
  },
];

export default function FacilitiesPage({ onNavigate, onShowNotice }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartXRef = useRef(null);
  const lastWheelTimeRef = useRef(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Automatically change the center image every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % FACILITY_PHOTOS.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? FACILITY_PHOTOS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % FACILITY_PHOTOS.length);
  };

  // Touch swipe support for mobile
  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const diff = touchStartXRef.current - e.changedTouches[0].clientX;
    if (diff > 40) {
      handleNext();
    } else if (diff < -40) {
      handlePrev();
    }
    touchStartXRef.current = null;
  };

  // Scroll wheel navigation over the carousel
  const handleWheel = (e) => {
    const now = Date.now();
    if (now - lastWheelTimeRef.current < 600) return; // 600ms debounce

    if (Math.abs(e.deltaX) > 25) {
      if (e.deltaX > 0) handleNext();
      else handlePrev();
      lastWheelTimeRef.current = now;
    } else if (Math.abs(e.deltaY) > 35) {
      if (e.deltaY > 0) handleNext();
      else handlePrev();
      lastWheelTimeRef.current = now;
    }
  };

  /**
   * Helper to determine position & styling of each slide relative to currentIndex
   * - diff === 0: Center (focused, largest, full opacity)
   * - diff === -1 / 1: Inner Left & Right (medium size, slightly dimmed)
   * - diff === -2 / 2: Outer Left & Right (smaller, dimmer, ~30-40% peeking from sides)
   * - |diff| > 2: Off-screen hidden
   */
  const getSlideConfig = (index) => {
    const count = FACILITY_PHOTOS.length;
    let diff = (index - currentIndex) % count;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;

    if (diff === 0) {
      return {
        role: 'center',
        classes: 'left-1/2 -translate-x-1/2 scale-100 sm:scale-105 opacity-100 z-30 shadow-lg border-[1.5px] border-[#371157] pointer-events-auto',
      };
    } else if (diff === -1) {
      return {
        role: 'left',
        classes: 'left-[16%] sm:left-[22%] lg:left-[23%] -translate-x-1/2 scale-82 sm:scale-86 opacity-55 sm:opacity-70 hover:opacity-90 z-20 shadow-sm border border-[#371157]/65 cursor-pointer pointer-events-auto',
      };
    } else if (diff === 1) {
      return {
        role: 'right',
        classes: 'left-[84%] sm:left-[78%] lg:left-[77%] -translate-x-1/2 scale-82 sm:scale-86 opacity-55 sm:opacity-70 hover:opacity-90 z-20 shadow-sm border border-[#371157]/65 cursor-pointer pointer-events-auto',
      };
    } else if (diff === -2) {
      return {
        role: 'far-left',
        classes: 'left-[-5%] sm:left-[-3%] lg:left-[-2%] -translate-x-1/2 scale-72 sm:scale-75 opacity-25 sm:opacity-35 hover:opacity-55 z-10 shadow-xs border border-[#371157]/40 cursor-pointer pointer-events-auto',
      };
    } else if (diff === 2) {
      return {
        role: 'far-right',
        classes: 'left-[105%] sm:left-[103%] lg:left-[102%] -translate-x-1/2 scale-72 sm:scale-75 opacity-25 sm:opacity-35 hover:opacity-55 z-10 shadow-xs border border-[#371157]/40 cursor-pointer pointer-events-auto',
      };
    } else if (diff < -2) {
      return {
        role: 'hidden-left',
        classes: 'left-[-30%] -translate-x-1/2 scale-60 opacity-0 z-0 pointer-events-none',
      };
    } else {
      return {
        role: 'hidden-right',
        classes: 'left-[130%] -translate-x-1/2 scale-60 opacity-0 z-0 pointer-events-none',
      };
    }
  };

  return (
    <div className="w-full bg-white text-slate-800 font-sans selection:bg-[#371157] selection:text-white">
      
      {/* Semantic SEO Block for Local Search Engines */}
      <div className="sr-only" aria-hidden="true">
        <h1>White Dental Hospital Facilities & Infrastructure - Coimbatore</h1>
        <p>
          Explore White Dental Hospital clinic facilities in Coimbatore: advanced dental operatory chairs,
          Class-B autoclave sterilization, private consultation suites, digital diagnostics, air-conditioned waiting lounge,
          and gentle pediatric dental examination bay.
        </p>
      </div>

      {/* 1. Header Section - Heading Alone */}
      <section className="pt-8 sm:pt-10 lg:pt-12 pb-4 sm:pb-6 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#371157] tracking-tight font-['Manrope'] leading-tight">
            Hospital Facilities
          </h1>
        </div>
      </section>

      {/* 2. 5-Card Animated Gallery (Center Focused, Inner Sides + 30-40% Dimmed Outer Sides) */}
      <section className="pb-10 sm:pb-14 lg:pb-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div 
            className="relative w-full mx-auto"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onWheel={handleWheel}
          >
            {/* Reduced Height Gallery Stage Container (Clips outer side cards to ~30-40% visibility) */}
            <div className="relative w-full overflow-hidden py-3 sm:py-4">
              <div className="relative w-full h-[230px] min-[440px]:h-[270px] sm:h-[320px] md:h-[350px] lg:h-[380px]">
                {FACILITY_PHOTOS.map((photo, idx) => {
                  const config = getSlideConfig(idx);
                  const isCenter = config.role === 'center';

                  return (
                    <div
                      key={photo.id}
                      onClick={() => {
                        if (config.role === 'left') handlePrev();
                        else if (config.role === 'right') handleNext();
                        else if (config.role === 'far-left' || config.role === 'far-right') setCurrentIndex(idx);
                      }}
                      className={`absolute top-0 w-[68%] min-[440px]:w-[60%] sm:w-[46%] md:w-[40%] lg:w-[36%] h-full rounded-2xl sm:rounded-3xl bg-white p-1.5 sm:p-2 transition-all duration-600 ease-out select-none ${config.classes}`}
                    >
                    {/* Inner Photo Container (Separated from slim purple frame by clean white spacing) */}
                    <div className="relative w-full h-full rounded-xl sm:rounded-2xl overflow-hidden bg-slate-900">
                      {/* Facility Photograph */}
                      <img
                        src={photo.image}
                        alt={photo.alt}
                        className="w-full h-full object-cover object-center block"
                        loading={idx === 0 ? "eager" : "lazy"}
                        draggable={false}
                      />

                      {/* Gradient Overlay on Focused Slide for Text Legibility */}
                      <div 
                        className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent transition-opacity duration-300 pointer-events-none ${
                          isCenter ? 'opacity-100' : 'opacity-35'
                        }`}
                        aria-hidden="true" 
                      />

                      {/* Information Badge on Center Slide */}
                      {isCenter && (
                        <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-left text-white pointer-events-none transition-all duration-500">
                          <div className="max-w-md">
                            <span className="text-[11px] sm:text-xs font-mono font-bold text-[#FFF256] uppercase tracking-wider block mb-0.5 sm:mb-1">
                              {photo.category}
                            </span>
                            <h2 className="text-sm sm:text-base md:text-lg font-extrabold font-['Manrope'] tracking-tight drop-shadow-sm leading-snug">
                              {photo.title}
                            </h2>
                          </div>
                          <span className="text-[11px] sm:text-xs font-mono font-bold text-white/80 self-start sm:self-end shrink-0">
                            0{idx + 1} / 0{FACILITY_PHOTOS.length}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              </div>
            </div>

            {/* Slider Navigation Controls */}
            <div className="flex items-center justify-between max-w-5xl mx-auto px-4 mt-6 sm:mt-8">
              
              {/* Previous Button */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous facility photo"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-slate-200 text-[#371157] hover:bg-[#371157] hover:text-white shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#371157]"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
              </button>

              {/* Indicator Dots */}
              <div className="flex items-center gap-2">
                {FACILITY_PHOTOS.map((_, idx) => {
                  const isActive = currentIndex === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Go to photo ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive 
                          ? 'w-8 bg-[#371157]' 
                          : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Next Button */}
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next facility photo"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-slate-200 text-[#371157] hover:bg-[#371157] hover:text-white shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#371157]"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
              </button>

            </div>

          </div>

        </div>
      </section>

      {/* 3. Key Features Section - Minimal Bulleted Points (Placed Below Gallery) */}
      <section className="py-10 sm:py-14 lg:py-16 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-6 sm:mb-8 text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#371157] tracking-tight font-['Manrope'] mb-2">
              Key Features
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Modern dental technology and patient amenities ensuring safe, anxiety-free dental visits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 text-left">
            
            {/* Column 1: Clinical & Surgical Setup */}
            <div className="p-5 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
              <div className="flex items-center gap-2.5 pb-3 mb-4 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-[#371157]/10 text-[#371157] flex items-center justify-center shrink-0">
                  <Cpu className="w-5 h-5 text-[#371157]" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 font-['Manrope']">
                  Clinical &amp; Surgical Setup
                </h3>
              </div>

              {/* Minimal Bulleted Points */}
              <ul className="space-y-3.5 text-sm sm:text-base text-slate-700">
                {CLINICAL_FACILITIES.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#371157] mt-2 shrink-0" />
                    <div>
                      <strong className="font-bold text-slate-900">{item.title}</strong>
                      <span className="text-slate-500 font-normal"> — {item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Safety, Comfort & Amenities */}
            <div className="p-5 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
              <div className="flex items-center gap-2.5 pb-3 mb-4 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-[#371157]/10 text-[#371157] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[#371157]" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 font-['Manrope']">
                  Patient Comfort &amp; Safety
                </h3>
              </div>

              {/* Minimal Bulleted Points */}
              <ul className="space-y-3.5 text-sm sm:text-base text-slate-700">
                {PATIENT_AMENITIES.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#371157] mt-2 shrink-0" />
                    <div>
                      <strong className="font-bold text-slate-900">{item.title}</strong>
                      <span className="text-slate-500 font-normal"> — {item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* 4. Minimal WhatsApp Consultation Strip */}
      <section className="py-8 sm:py-10 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Manrope'] mb-2">
            Visit White Dental Hospital in Coimbatore
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mb-5 max-w-xl mx-auto">
            Experience advanced, gentle dental care in an ultra-clean, welcoming atmosphere.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#371157] text-white text-sm sm:text-base font-bold shadow-sm hover:bg-[#4c1879] transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-white" />
            <span>Schedule a Visit on WhatsApp</span>
          </a>
        </div>
      </section>

      {/* Mobile & Tablet Back / Next Page CTA */}
      <NextPageButton
        backLabel="Back to Treatments"
        onBack={() => onNavigate && onNavigate('treatments')}
        label="Explore Our Gallery"
        onClick={() => onNavigate && onNavigate('gallery')}
      />

      {/* 5. Standard Footer Closure */}
      <ContactSection onNavigate={onNavigate} onShowNotice={onShowNotice} />

    </div>
  );
}
