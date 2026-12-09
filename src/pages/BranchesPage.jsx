import React, { useEffect } from 'react';
import { MapPin, Clock, Phone, MessageCircle, Mail, Globe, ArrowUpRight, Sparkles } from 'lucide-react';
import ContactSection from '../components/home/ContactSection';
import NextPageButton from '../components/common/NextPageButton';

/**
 * BranchesPage Component
 * 
 * Spacious, large-card presentation of White Dental Hospital branches across North Coimbatore.
 * Fully responsive across Mobile (320px–440px), Tablet (600px–1024px), Desktop & 4K (1024px–3840px).
 * 
 * Branches:
 * 1. Primary Branch (Jothipuram / Vannan Kovil) - 7+ Years Legacy
 * 2. Karamadai Branch - 4+ Years Legacy
 * 3. Veerapandi Pirivu Branch - Opening Next Week
 * 
 * Centralized Contact Details:
 * - Phone & WhatsApp: +91 96558 00777
 * - Email: infowhitedental@gmail.com
 * - Website: whitedentalhospital.com
 * 
 * Operating Timings:
 * - Monday to Saturday: Morning 9:30 AM to 2:00 PM | Evening 4:30 PM to 8:30 PM
 * - Sunday: Based on appointments
 */

const WHATSAPP_URL = "https://wa.me/919655800777";
const PHONE_NUMBER = "+91 96558 00777";
const EMAIL_ADDRESS = "infowhitedental@gmail.com";
const WEBSITE_URL = "https://whitedentalhospital.com";

const BRANCHES_DATA = [
  {
    id: 'jothipuram',
    num: '01',
    name: 'Primary Branch (Jothipuram / Vannan Kovil)',
    tag: 'Flagship Clinic • 7+ Years Legacy',
    isNew: false,
    area: 'Jothipuram / Vannan Kovil, Coimbatore',
    address: '602E-8, 1st Floor, Vellammal Complex, Near DJ Hospital / Vinayagar Temple, Ooty Main Road, Vannan Kovil, Jothipuram (PO), Coimbatore – 641047, Tamil Nadu',
    landmark: 'Near DJ Hospital & Vinayagar Temple, Ooty Main Road',
    pincode: '641047',
    hoursMorning: '9:30 AM – 2:00 PM',
    hoursEvening: '4:30 PM – 8:30 PM',
    hoursSunday: 'Based on appointments',
    mapQuery: 'White Dental Hospital, Vellammal Complex, Ooty Main Road, Jothipuram, Coimbatore',
    waText: 'Hi White Dental Hospital! I would like to book an appointment at the Primary Jothipuram branch.',
  },
  {
    id: 'karamadai',
    num: '02',
    name: 'Karamadai Branch',
    tag: 'Established • 4+ Years Legacy',
    isNew: false,
    area: 'Karamadai, Coimbatore',
    address: '90/2, V & V Hall, Mettupalayam Main Road, Near VKR Steels, Karamadai, Coimbatore – 641104, Tamil Nadu',
    landmark: 'Near VKR Steels, Mettupalayam Main Road',
    pincode: '641104',
    hoursMorning: '9:30 AM – 2:00 PM',
    hoursEvening: '4:30 PM – 8:30 PM',
    hoursSunday: 'Based on appointments',
    mapQuery: 'White Dental Hospital, V & V Hall, Mettupalayam Main Road, Karamadai, Coimbatore',
    waText: 'Hi White Dental Hospital! I would like to book an appointment at the Karamadai branch.',
  },
  {
    id: 'veerapandi',
    num: '03',
    name: 'Veerapandi Pirivu Branch',
    tag: 'Brand New Clinic • Opening Next Week',
    isNew: true,
    area: 'Veerapandi Pirivu, Coimbatore',
    address: 'Veerapandi Pirivu, Mettupalayam Road, Coimbatore, Tamil Nadu',
    landmark: 'Mettupalayam Road Junction, Veerapandi Pirivu',
    pincode: '641019',
    hoursMorning: '9:30 AM – 2:00 PM',
    hoursEvening: '4:30 PM – 8:30 PM',
    hoursSunday: 'Based on appointments',
    mapQuery: 'Veerapandi Pirivu, Mettupalayam Road, Coimbatore',
    waText: 'Hi White Dental Hospital! I would like to enquire about the new Veerapandi Pirivu branch opening next week.',
  },
];

export default function BranchesPage({ onNavigate, onShowNotice }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="w-full bg-white text-slate-800 font-sans selection:bg-[#371157] selection:text-white">
      
      {/* Semantic Localized SEO Block */}
      <div className="sr-only" aria-hidden="true">
        <h1>White Dental Hospital Branches - Coimbatore Dental Clinics</h1>
        <p>
          White Dental Hospital branches across North Coimbatore: Primary branch at Jothipuram Vannan Kovil Ooty Main Road (641047),
          Karamadai branch near VKR Steels on Mettupalayam Road (641104), and brand new branch opening next week at Veerapandi Pirivu.
          Clinic Contact: +91 96558 00777, WhatsApp: +91 96558 00777, infowhitedental@gmail.com, whitedentalhospital.com.
          Clinical services: Laser root canal treatment, dental implants, teeth alignment, pediatric dentistry, and emergency dental care.
        </p>
      </div>

      {/* 1. Header Section - Clean & Balanced */}
      <section className="pt-8 sm:pt-10 lg:pt-12 pb-6 sm:pb-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          
          <h1 className="text-2xl min-[360px]:text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#371157] tracking-tight font-['Manrope'] leading-tight mb-2.5 break-words">
            Our Hospital Branches
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed font-normal max-w-3xl">
            Delivering accessible, hospital-grade dental care across North Coimbatore with certified sterilization, digital diagnostics, and gentle treatment standards.
          </p>

        </div>
      </section>

      {/* 2. Clean, Neatly Arranged Branch Cards */}
      <section className="pb-10 sm:pb-14 lg:pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="space-y-5 sm:space-y-6">
            {BRANCHES_DATA.map((branch) => {
              const branchWaUrl = `${WHATSAPP_URL}?text=${encodeURIComponent(branch.waText)}`;
              const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.mapQuery)}`;

              return (
                <div
                  key={branch.id}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-purple-200 transition-all duration-300 p-5 sm:p-7 lg:p-8 flex flex-col lg:flex-row items-stretch justify-between gap-6 lg:gap-10 text-left"
                >
                  
                  {/* Left Column: Branch Identity, Address, Landmark & City/Pincode */}
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      {/* Minimal Eyebrow Row */}
                      <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                        <span className="text-xs font-mono font-bold text-[#371157] tracking-wider uppercase">
                          Branch {branch.num}
                        </span>
                        <span className="text-slate-300">•</span>
                        <span
                          className={`text-xs font-semibold px-2.5 py-0.5 rounded-md ${
                            branch.isNew
                              ? 'bg-[#371157]/10 text-[#371157] inline-flex items-center gap-1'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {branch.isNew && <Sparkles className="w-3 h-3 text-[#371157]" />}
                          <span>{branch.tag}</span>
                        </span>
                      </div>

                      {/* Branch Heading */}
                      <h2 className="text-xl sm:text-2xl lg:text-[28px] font-extrabold text-[#371157] tracking-tight font-['Manrope'] mb-4 leading-snug break-words">
                        {branch.name}
                      </h2>

                      {/* Clean Address & Landmark Stack */}
                      <div className="space-y-2.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed break-words">
                        <div className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-[#371157] shrink-0 mt-1" />
                          <span>{branch.address}</span>
                        </div>
                        <p className="pl-6 text-xs sm:text-sm text-slate-600">
                          <strong className="font-semibold text-slate-800">Key Landmark:</strong>{' '}
                          {branch.landmark}
                        </p>
                      </div>
                    </div>

                    {/* Clean City & Pincode Metadata */}
                    <div className="pt-4 mt-5 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 font-mono">
                      <span>City: Coimbatore</span>
                      <span className="text-slate-300">|</span>
                      <span>Pincode: {branch.pincode}</span>
                    </div>

                  </div>

                  {/* Right Column: Clean Divider + Consultation Timings & Actions */}
                  <div className="w-full lg:w-[360px] xl:w-[400px] pt-5 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-100 lg:pl-8 xl:pl-10 flex flex-col justify-between shrink-0">
                    
                    <div>
                      {/* Hours Heading */}
                      <div className="flex items-center gap-2 mb-3.5">
                        <Clock className="w-4 h-4 text-[#371157] shrink-0" />
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 font-['Manrope']">
                          Consultation Timings
                        </h3>
                      </div>

                      {/* Clean Aligned Schedule */}
                      <div className="space-y-3 mb-5 text-xs sm:text-sm">
                        <div>
                          <p className="font-mono font-bold text-[#371157] uppercase tracking-wider text-[11px] sm:text-xs mb-1.5">
                            Monday to Saturday
                          </p>
                          <div className="space-y-1 text-slate-700">
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-slate-500">Morning Session</span>
                              <span className="font-semibold text-slate-800">{branch.hoursMorning}</span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-slate-500">Evening Session</span>
                              <span className="font-semibold text-slate-800">{branch.hoursEvening}</span>
                            </div>
                          </div>
                        </div>

                        <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-3">
                          <span className="font-mono font-bold text-slate-500 uppercase tracking-wider text-[11px] sm:text-xs">
                            Sunday Schedule
                          </span>
                          <span className="font-semibold text-slate-800">{branch.hoursSunday}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-2.5">
                      <a
                        href={branchWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#371157] text-white text-sm font-bold shadow-xs hover:bg-[#4c1879] active:scale-[0.98] transition-all cursor-pointer"
                        aria-label={`Contact ${branch.name} on WhatsApp`}
                      >
                        <MessageCircle className="w-4 h-4 text-white shrink-0" />
                        <span>Contact Now</span>
                      </a>

                      <div className="grid grid-cols-2 gap-2.5">
                        <a
                          href={googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white border border-slate-200 text-[#371157] text-xs sm:text-sm font-bold hover:bg-slate-50 transition-colors truncate"
                        >
                          <span className="truncate">Directions</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </a>

                        <a
                          href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white border border-slate-200 text-[#371157] text-xs sm:text-sm font-bold hover:bg-slate-50 transition-colors truncate"
                          aria-label={`Call ${branch.name}`}
                        >
                          <Phone className="w-3.5 h-3.5 text-[#371157] shrink-0" />
                          <span className="truncate">Call Branch</span>
                        </a>
                      </div>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. Centralized Contact & Hospital Reception Strip */}
      <section className="py-10 sm:py-12 bg-slate-50 border-t border-slate-200/80 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center sm:text-left mb-6 sm:mb-7">
            <h2 className="text-xl sm:text-2xl lg:text-[28px] font-extrabold text-[#371157] tracking-tight font-['Manrope'] mb-1.5">
              Central Hospital Reception &amp; Inquiries
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Reach our central clinical support desk directly for treatment planning, emergency care, or appointment scheduling across all branches.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 text-left">
            
            {/* Phone */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-purple-200 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#371157]/10 text-[#371157] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                    Clinic Phone Number
                  </span>
                </div>
                <a
                  href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
                  className="text-base sm:text-lg font-extrabold text-[#371157] hover:underline block tracking-tight font-['Manrope'] break-all"
                >
                  {PHONE_NUMBER}
                </a>
              </div>
              <p className="text-xs text-slate-500 mt-3 pt-2.5 border-t border-slate-100">
                Direct Clinic Reception
              </p>
            </div>

            {/* WhatsApp */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-purple-200 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#371157]/10 text-[#371157] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                    WhatsApp Support
                  </span>
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base sm:text-lg font-extrabold text-[#371157] hover:underline block tracking-tight font-['Manrope'] break-all"
                >
                  {PHONE_NUMBER}
                </a>
              </div>
              <p className="text-xs text-slate-500 mt-3 pt-2.5 border-t border-slate-100">
                Fast Responses &amp; Photos
              </p>
            </div>

            {/* Email */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-purple-200 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#371157]/10 text-[#371157] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                    Email Address
                  </span>
                </div>
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="text-sm sm:text-base font-bold text-[#371157] hover:underline block truncate tracking-tight font-sans"
                  title={EMAIL_ADDRESS}
                >
                  {EMAIL_ADDRESS}
                </a>
              </div>
              <p className="text-xs text-slate-500 mt-3 pt-2.5 border-t border-slate-100">
                Reports &amp; Consultations
              </p>
            </div>

            {/* Website */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-purple-200 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#371157]/10 text-[#371157] flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                    Website Domain
                  </span>
                </div>
                <a
                  href={WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-base font-bold text-[#371157] hover:underline block truncate tracking-tight font-sans"
                >
                  whitedentalhospital.com
                </a>
              </div>
              <p className="text-xs text-slate-500 mt-3 pt-2.5 border-t border-slate-100">
                Official Hospital Portal
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Mobile & Tablet Back Page CTA */}
      <NextPageButton
        backLabel="Back to Gallery"
        onBack={() => onNavigate && onNavigate('gallery')}
      />

      {/* 4. Complete Footer Closure with Branch Addresses & Hours */}
      <ContactSection onNavigate={onNavigate} onShowNotice={onShowNotice} />

    </div>
  );
}
