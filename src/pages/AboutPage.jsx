import React, { useEffect } from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  HeartHandshake, 
  ArrowRight, 
  Microscope, 
  Smile, 
  Clock, 
  Activity,
  MapPin
} from 'lucide-react';
import ContactSection from '../components/home/ContactSection';
import NextPageButton from '../components/common/NextPageButton';
import doctorImg from '../assets/dr-ganasree-deepak.jpg';
import aboutHospitalImg from '../assets/about-hospital-clinic.jpg';

/**
 * AboutPage Component for White Dental Hospital
 * 
 * Scope:
 * 1. Hospital Overview (North Coimbatore legacy, restorative, cosmetic, surgical oral healthcare)
 * 2. Doctor Profile: Dr. Ganasree (General & Cosmetic Dental Surgeon / Implantologist)
 * 3. Qualifications & Clinical Experience
 * 4. Approach to Patient Care (Soft-spoken, thorough diagnosis, minimally invasive)
 * 5. Hospital Hygiene & Class-B Sterilization Standards
 * 6. Authentic Branch Network (Jothipuram 7 yrs, Karamadai 4 yrs, Veerapandi Pirivu new branch)
 * 7. Integrated SEO Keywords for Coimbatore Healthcare Search Visibility
 */

const WHATSAPP_URL = "https://wa.me/919655800777?text=Hi%20White%20Dental%20Hospital!%20I%20would%20like%20to%20book%20a%20consultation%20with%20Dr.%20Ganasree.";

const DOCTOR_DETAILS = {
  name: "Dr. Ganasree",
  degrees: "B.D.S., F.A.D.A.",
  specialization: "Dental Surgeon & Certified RCT Specialist",
  experienceYears: "7+ Years Dedicated Clinical Practice",
  branches: "Jothipuram • Karamadai • Veerapandi Pirivu",
  phone: "+91 96558 00777",
  email: "infowhitedental@gmail.com",
  mainClinicAddress: "No. 602 E-8, 1st Floor, Vellammal Complex, Ooty Road, Vannan Koil, Jothipuram (post), Coimbatore - 641 047",
  bio: "Dedicated dental practitioner known for a soft-spoken, patient-centric approach. Focuses on thorough diagnosis, detailed treatment explanations, and minimally invasive, pain-free dental procedures.",
};

const STERILIZATION_STEPS = [
  {
    step: "01",
    title: "Ultrasonic Enzymatic Cleaning",
    desc: "Pre-sterilization high-frequency ultrasonic bath to eliminate all micro-debris and bio-burden."
  },
  {
    step: "02",
    title: "Class-B Hospital Autoclaving",
    desc: "Vacuum-assisted 134°C sterilization killing 100% of bacterial spores, viruses, and pathogens."
  },
  {
    step: "03",
    title: "Hermetically Sealed Pouches",
    desc: "Sterile pouches sealed with chemical indicators, opened exclusively in front of each patient."
  },
  {
    step: "04",
    title: "100% Single-Use Disposables",
    desc: "Medical-grade single-use drapes, suction tips, gloves, and barriers disposed per clinical protocols."
  }
];

const BRANCHES_DATA = [
  {
    num: "01",
    name: "Jothipuram Branch",
    location: "Vellammal Complex, Ooty Road",
    time: "Mon – Sat: 9:30 AM – 2:00 PM & 4:30 PM – 8:30 PM",
    isNew: false,
  },
  {
    num: "02",
    name: "Karamadai Branch",
    location: "Main Road, Karamadai",
    time: "Mon – Sat: 9:30 AM – 2:00 PM & 4:30 PM – 8:30 PM",
    isNew: false,
  },
  {
    num: "03",
    name: "Veerapandi Pirivu Branch",
    location: "Veerapandi Pirivu, Mettupalayam Road",
    time: "Opening Next Week",
    isNew: true,
  },
];

export default function AboutPage({ onNavigate, onShowNotice, onExploreTreatments, initialSection }) {
  // Scroll to section or top when page opens
  useEffect(() => {
    if (initialSection) {
      setTimeout(() => {
        const el = document.getElementById(initialSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [initialSection]);

  return (
    <div className="w-full bg-white text-slate-800 font-sans">
      
      {/* Hidden Semantic SEO Block for Local Search Engine Indexing */}
      <div className="sr-only" aria-hidden="true">
        <h1>About White Dental Hospital &amp; Dr. Ganasree - Coimbatore</h1>
        <p>
          Best dental clinic in North Coimbatore, cosmetic dental surgeon Coimbatore, dental implants specialist Jothipuram,
          painless root canal Karamadai, sterilized dental hospital Coimbatore, family dentistry Veerapandi Pirivu.
        </p>
      </div>

      {/* 1. About the Clinic / Hospital Section */}
      <section className="pt-8 sm:pt-12 lg:pt-14 pb-14 sm:pb-18 lg:pb-22 bg-white border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Visual Operatory Showcase & Purple Stats Cards (Swapped to Left) */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-md border border-slate-200/80 group">
                <img
                  src={aboutHospitalImg}
                  alt="White Dental Hospital Operatory"
                  className="w-full h-[360px] sm:h-[400px] object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Quick Trust Badges Strip (Pure Purple BG, White Text) */}
              <div className="grid grid-cols-3 gap-3 sm:gap-3.5 mt-4 text-center">
                
                {/* 7+ Years Legacy Card */}
                <div className="p-3.5 sm:p-4 rounded-xl bg-[#371157] text-white shadow-sm border border-[#371157] flex flex-col justify-center">
                  <span className="block text-2xl sm:text-3xl font-extrabold text-white font-['Manrope']">
                    7+
                  </span>
                  <span className="text-xs sm:text-[13px] text-white/90 font-medium mt-0.5 block leading-tight">
                    Years Legacy
                  </span>
                </div>

                {/* 3 Branches Card */}
                <div className="p-3.5 sm:p-4 rounded-xl bg-[#371157] text-white shadow-sm border border-[#371157] flex flex-col justify-center">
                  <span className="block text-2xl sm:text-3xl font-extrabold text-white font-['Manrope']">
                    3
                  </span>
                  <span className="text-xs sm:text-[13px] text-white/90 font-medium mt-0.5 block leading-tight">
                    Branches
                  </span>
                </div>

                {/* 100% Sterile Safety Card */}
                <div className="p-3.5 sm:p-4 rounded-xl bg-[#371157] text-white shadow-sm border border-[#371157] flex flex-col justify-center">
                  <span className="block text-2xl sm:text-3xl font-extrabold text-white font-['Manrope']">
                    100%
                  </span>
                  <span className="text-xs sm:text-[13px] text-white/90 font-medium mt-0.5 block leading-tight">
                    Sterile Safety
                  </span>
                </div>

              </div>
            </div>

            {/* Right Column: Heading with Breathing Room, Concise Text & 4 Clean Cards (Swapped to Right) */}
            <div className="lg:col-span-7 order-1 lg:order-2 text-left">
              
              {/* Big, Bold Section Heading with Generous Breathing Room */}
              <h1 className="text-2xl min-[360px]:text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#371157] tracking-tight leading-tight mb-4 sm:mb-5 font-['Manrope'] break-words">
                About The Hospital
              </h1>

              {/* Subheading: Coimbatore */}
              <h2 className="text-lg sm:text-xl md:text-[22px] font-bold text-slate-800 tracking-tight leading-snug mb-4">
                Comprehensive Dental Care for Every Generation in Coimbatore
              </h2>

              {/* Concise Clinic Description */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal mb-6">
                Delivering comprehensive, patient-first oral healthcare in Coimbatore with modern dental technology, hospital-grade sterilization, and a gentle touch for every generation.
              </p>

              {/* Four Feature Cards: Concise & Punchy */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 pt-1">
                
                {/* Modern Technology Card */}
                <div className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#371157]/20 transition-all">
                  <div className="p-2 rounded-lg bg-[#371157]/10 text-[#371157] shrink-0 mt-0.5">
                    <Microscope className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                      Modern Technology
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 mt-1 leading-relaxed font-normal">
                      Digital diagnostics and precision rotary endodontics for comfortable, pain-free treatments.
                    </p>
                  </div>
                </div>

                {/* Strict Sterilization Card */}
                <div className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#371157]/20 transition-all">
                  <div className="p-2 rounded-lg bg-[#371157]/10 text-[#371157] shrink-0 mt-0.5">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                      Strict Sterilization
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 mt-1 leading-relaxed font-normal">
                      Class-B autoclaves with sealed instrument pouches opened before every patient.
                    </p>
                  </div>
                </div>

                {/* Pain-Managed Approach Card */}
                <div className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#371157]/20 transition-all">
                  <div className="p-2 rounded-lg bg-[#371157]/10 text-[#371157] shrink-0 mt-0.5">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                      Pain-Managed Approach
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 mt-1 leading-relaxed font-normal">
                      Gentle chairside care and advanced local anesthetics for anxiety-free visits.
                    </p>
                  </div>
                </div>

                {/* All Age Care Card */}
                <div className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#371157]/20 transition-all">
                  <div className="p-2 rounded-lg bg-[#371157]/10 text-[#371157] shrink-0 mt-0.5">
                    <Smile className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                      All Age Care
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 mt-1 leading-relaxed font-normal">
                      Dedicated dental solutions for toddlers, working adults, and senior citizens.
                    </p>
                  </div>
                </div>

              </div>

              {/* Treatments Navigation Link */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreTreatments}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#371157] hover:text-[#4c1879] transition-colors cursor-pointer group"
                >
                  <span>Explore All Dental Treatments</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 2. Meet Our Chief Doctor Section (60% Content / 40% Purple Full-Bleed Split) */}
      <section id="doctor-profile" className="w-full bg-white border-b border-slate-200/60 font-sans overflow-hidden">
        <div className="w-full flex flex-col lg:flex-row items-stretch">
          
          {/* 60% Left Column: Content */}
          <div className="w-full lg:w-[60%] py-8 sm:py-10 lg:py-12 px-4 sm:px-6 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-8 xl:pr-10 flex flex-col justify-center text-left bg-white">
            
            {/* Bold, Prominent Section Heading */}
            <h2 className="text-2xl min-[360px]:text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#371157] tracking-tight leading-tight mb-4 font-['Manrope'] break-words">
              Meet Our Chief Doctor
            </h2>

            {/* Doctor Name & Qualifications (No Card, Large Bold Typography) */}
            <div className="mb-2">
              <h3 className="text-2xl min-[360px]:text-3xl lg:text-[36px] font-extrabold text-[#371157] tracking-tight font-['Manrope'] leading-tight break-words">
                {DOCTOR_DETAILS.name}{' '}
                <span className="text-lg min-[360px]:text-xl sm:text-2xl lg:text-[28px] font-bold text-slate-700 block sm:inline">
                  {DOCTOR_DETAILS.degrees}
                </span>
              </h3>
            </div>

            {/* Designation */}
            <p className="text-sm sm:text-base lg:text-lg font-bold text-[#371157] uppercase tracking-wide mb-3.5">
              {DOCTOR_DETAILS.specialization}
            </p>

            {/* Concise Doctor Bio */}
            <p className="text-base sm:text-lg lg:text-[18px] text-slate-700 leading-relaxed font-normal mb-6 max-w-2xl">
              Dedicated dental practitioner known for a soft-spoken, patient-centric approach. Specializes in thorough diagnosis, painless single-visit root canals, and minimally invasive oral care in Coimbatore.
            </p>

            {/* Four Minimalized & SEO-Optimized Feature Cards (Comfortable, Legible Font Size) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              
              {/* Card 1: Certified RCT Specialist */}
              <div className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#371157]/20 transition-all shadow-xs">
                <div className="p-2 rounded-lg bg-[#371157]/10 text-[#371157] shrink-0 mt-0.5">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base lg:text-[17px] font-bold text-slate-900 tracking-tight">
                    Certified RCT Specialist
                  </h4>
                  <p className="text-xs sm:text-sm lg:text-[14px] text-slate-600 mt-1 leading-relaxed font-normal">
                    Painless single-sitting root canals &amp; precision rotary endodontics.
                  </p>
                </div>
              </div>

              {/* Card 2: F.A.D.A. Aesthetic Dentistry */}
              <div className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#371157]/20 transition-all shadow-xs">
                <div className="p-2 rounded-lg bg-[#371157]/10 text-[#371157] shrink-0 mt-0.5">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base lg:text-[17px] font-bold text-slate-900 tracking-tight">
                    F.A.D.A. Aesthetic Dentistry
                  </h4>
                  <p className="text-xs sm:text-sm lg:text-[14px] text-slate-600 mt-1 leading-relaxed font-normal">
                    Cosmetic smile makeovers, porcelain veneers &amp; laser whitening.
                  </p>
                </div>
              </div>

              {/* Card 3: Dental Implants */}
              <div className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#371157]/20 transition-all shadow-xs">
                <div className="p-2 rounded-lg bg-[#371157]/10 text-[#371157] shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base lg:text-[17px] font-bold text-slate-900 tracking-tight">
                    Implantology &amp; Surgery
                  </h4>
                  <p className="text-xs sm:text-sm lg:text-[14px] text-slate-600 mt-1 leading-relaxed font-normal">
                    Permanent dental implants, crown restorations &amp; gentle extractions.
                  </p>
                </div>
              </div>

              {/* Card 4: Patient-Centric Care */}
              <div className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#371157]/20 transition-all shadow-xs">
                <div className="p-2 rounded-lg bg-[#371157]/10 text-[#371157] shrink-0 mt-0.5">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base lg:text-[17px] font-bold text-slate-900 tracking-tight">
                    Patient-Centric Care
                  </h4>
                  <p className="text-xs sm:text-sm lg:text-[14px] text-slate-600 mt-1 leading-relaxed font-normal">
                    Soft-spoken chairside care, clear diagnosis &amp; fear-free visits.
                  </p>
                </div>
              </div>

            </div>

            {/* Simple Contact Now Button with WhatsApp Symbol */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#371157] text-white text-sm sm:text-base font-semibold shadow hover:bg-[#4c1879] active:scale-95 transition-all cursor-pointer"
              >
                <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.043.073.043.42-.101.825z" />
                </svg>
                <span>Contact Now</span>
              </a>
            </div>

          </div>

          {/* 40% Right Column: Full-Bleed Purple Section without Padding or Border */}
          <div className="w-full lg:w-[40%] bg-[#371157] text-white flex flex-col justify-between p-0 m-0 border-0">
            
            {/* Image fully fitting the exact size of the 40% section with NO rounded border (Increased Size) */}
            <div className="w-full flex-1 relative overflow-hidden">
              <img
                src={doctorImg}
                alt="Dr. Ganasree B.D.S., F.A.D.A. - Chief Dental Surgeon, White Dental Hospital Coimbatore"
                className="w-full h-full min-h-[360px] sm:min-h-[420px] lg:min-h-[480px] object-cover object-[39%_28%] scale-[1.34] origin-[39%_35%] rounded-none block"
              />
            </div>

            {/* Direct White Text on Purple Background (No Card) */}
            <div className="py-3.5 sm:py-4 px-4 sm:px-6 text-center">
              <h4 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-white font-['Manrope'] tracking-tight">
                {DOCTOR_DETAILS.name}{' '}
                <span className="text-sm sm:text-base lg:text-lg font-semibold text-purple-200">
                  {DOCTOR_DETAILS.degrees}
                </span>
              </h4>
              <p className="text-xs sm:text-sm text-purple-200/90 font-medium tracking-wide mt-1">
                7+ Years Dedicated Clinical Practice &bull; Coimbatore
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 4. Approach to Patient Care */}
      <section className="py-8 sm:py-10 lg:py-12 bg-white border-b border-slate-200/60 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9">
            <h2 className="text-2xl min-[360px]:text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#371157] tracking-tight font-['Manrope'] mb-2.5 break-words">
              Approach to Patient Care
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto">
              Patient-first oral healthcare built on transparent digital diagnosis, minimally invasive tooth preservation, and gentle, anxiety-free dentistry.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 text-left">
            
            {/* Card 01 */}
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-[#371157]/20 transition-all flex flex-col justify-between shadow-xs">
              <div>
                <span className="text-xl sm:text-2xl font-mono font-bold text-[#371157] block mb-2">01</span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1.5 tracking-tight">
                  Digital Diagnosis
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  High-definition intraoral cameras and digital radiography for accurate, transparent dental evaluations in Coimbatore.
                </p>
              </div>
            </div>

            {/* Card 02 */}
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-[#371157]/20 transition-all flex flex-col justify-between shadow-xs">
              <div>
                <span className="text-xl sm:text-2xl font-mono font-bold text-[#371157] block mb-2">02</span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1.5 tracking-tight">
                  Transparent Guidance
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Clear procedural walkthroughs, honest treatment alternatives, and transparent estimates before every procedure.
                </p>
              </div>
            </div>

            {/* Card 03 */}
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-[#371157]/20 transition-all flex flex-col justify-between shadow-xs">
              <div>
                <span className="text-xl sm:text-2xl font-mono font-bold text-[#371157] block mb-2">03</span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1.5 tracking-tight">
                  Tooth Preservation
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Minimally invasive dentistry focused on protecting your natural enamel and preserving natural tooth structure.
                </p>
              </div>
            </div>

            {/* Card 04 */}
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-[#371157]/20 transition-all flex flex-col justify-between shadow-xs">
              <div>
                <span className="text-xl sm:text-2xl font-mono font-bold text-[#371157] block mb-2">04</span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1.5 tracking-tight">
                  Pain-Free Dentistry
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Gentle local anesthetics, rotary instruments, and a calming chairside touch designed to relieve dental anxiety.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. Hygiene & Sterilization Standards */}
      <section className="py-8 sm:py-10 lg:py-12 bg-[#fcfbfe] border-b border-purple-100/60 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9">
            <h2 className="text-2xl min-[360px]:text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#371157] tracking-tight font-['Manrope'] mb-2.5 break-words">
              Patient Safety First
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto">
              Multi-stage hospital-grade sterilization protocols ensuring 100% cross-infection protection for every patient and procedure.
            </p>
          </div>

          {/* 2-Column Split: 1 & 2 on left, 3 & 4 on right (Increased Width, Decreased Length, Clean & Professional) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 text-left">
            
            {/* Left Column: Steps 1 & 2 */}
            <div className="flex flex-col gap-3.5 sm:gap-4">
              {STERILIZATION_STEPS.slice(0, 2).map((item) => (
                <div 
                  key={item.step}
                  className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-[#371157]/30 transition-all flex items-start gap-4 shadow-xs"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#371157] text-white flex items-center justify-center font-mono font-bold text-sm shrink-0 shadow-xs">
                    {item.step}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-[17px] font-bold text-slate-900 tracking-tight mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Steps 3 & 4 */}
            <div className="flex flex-col gap-3.5 sm:gap-4">
              {STERILIZATION_STEPS.slice(2, 4).map((item) => (
                <div 
                  key={item.step}
                  className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-[#371157]/30 transition-all flex items-start gap-4 shadow-xs"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#371157] text-white flex items-center justify-center font-mono font-bold text-sm shrink-0 shadow-xs">
                    {item.step}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-[17px] font-bold text-slate-900 tracking-tight mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Hygiene Commitment Callout */}
          <div className="mt-8 p-6 sm:p-7 rounded-2xl bg-[#371157] text-white flex flex-col md:flex-row items-center justify-between gap-5 text-left shadow-md">
            <div className="max-w-2xl">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-['Manrope']">
                Zero Cross-Infection Safety
              </h3>
              <p className="text-xs sm:text-sm text-purple-100/90 mt-1 leading-relaxed font-normal">
                Individually sealed sterile instruments opened chairside, with hospital-grade operatory disinfection between every patient visit.
              </p>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-white text-[#371157] text-sm font-bold hover:bg-white/90 transition-all shrink-0 shadow-sm"
            >
              Enquire About Safety
            </a>
          </div>

        </div>
      </section>

      {/* 6. Authentic Branch Network Overview */}
      <section className="py-8 sm:py-10 lg:py-12 bg-white border-b border-slate-100 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
            <h2 className="text-2xl min-[360px]:text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#371157] tracking-tight font-['Manrope'] mb-1 break-words">
              Our Branches
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium tracking-tight">
              Branches Across North Coimbatore
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {BRANCHES_DATA.map((branch) => (
              <div 
                key={branch.num}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-[#371157]/40 hover:shadow-md transition-all flex flex-col justify-between text-left shadow-xs"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-[#371157] tracking-wider uppercase block mb-1.5">
                    Branch {branch.num}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-['Manrope'] mb-2.5">
                    {branch.name}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#371157] shrink-0" />
                    <span>{branch.location}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                  {branch.isNew ? (
                    <div className="flex items-center gap-1.5 text-[#371157] font-semibold">
                      <Sparkles className="w-3.5 h-3.5 text-[#371157] shrink-0" />
                      <span>{branch.time}</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{branch.time}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation CTA to Dedicated Branches Page */}
          <div className="mt-6 sm:mt-7 text-center">
            <button
              type="button"
              onClick={() => {
                if (onNavigate) onNavigate('branches');
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#371157] hover:underline transition-all cursor-pointer"
            >
              <span>Explore Complete Branches Page</span>
              <ArrowRight className="w-4 h-4 text-[#371157]" />
            </button>
          </div>

        </div>
      </section>

      {/* Mobile & Tablet Back / Next Page CTA */}
      <NextPageButton
        backLabel="Back to Home"
        onBack={() => onNavigate && onNavigate('home')}
        label="Explore Our Treatments"
        onClick={() => {
          if (onExploreTreatments) onExploreTreatments();
          else if (onNavigate) onNavigate('treatments');
        }}
      />

      {/* 7. Footer / Contact Closure Section */}
      <ContactSection 
        onNavigate={(pageId) => {
          if (pageId === 'home') {
            if (onNavigate) onNavigate('home');
          } else if (pageId === 'about') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else if (onNavigate) {
            onNavigate(pageId);
          }
        }} 
        onShowNotice={onShowNotice} 
      />

    </div>
  );
}
