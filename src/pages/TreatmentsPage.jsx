import React, { useState, useEffect } from 'react';
import { CheckCircle2, ShieldCheck, Clock, Award, Sparkles, MessageCircle } from 'lucide-react';
import ContactSection from '../components/home/ContactSection';
import NextPageButton from '../components/common/NextPageButton';

// High-resolution clinical treatment imagery
import rctImg from '../assets/treatments/root-canal-treatment.jpg';
import implantsImg from '../assets/treatments/dental-implants.jpg';
import orthoImg from '../assets/treatments/orthodontics-aligners.jpg';
import whiteningImg from '../assets/treatments/teeth-whitening.jpg';
import surgeryImg from '../assets/treatments/wisdom-tooth-surgery.jpg';
import crownsImg from '../assets/treatments/crowns-bridges.jpg';
import pediatricImg from '../assets/treatments/pediatric-cleaning.jpg';
import bracesImg from '../assets/treatments/braces.jpg';
import checkupsImg from '../assets/treatments/general-checkups.jpg';

const WHATSAPP_BASE = "https://wa.me/919655800777";

/**
 * Filter Categories requested by user
 */
const FILTER_CATEGORIES = [
  { id: 'all', label: 'All Treatments (9)' },
  { id: 'root-canal-crowns', label: 'Root Canal & Crowns' },
  { id: 'implants-dentures', label: 'Implants & Dentures' },
  { id: 'aligners-braces', label: 'Aligners & Braces' },
  { id: 'cosmetics-whitening', label: 'Cosmetics & Whitening' },
  { id: 'wisdom-tooth-surgery', label: 'Wisdom Tooth Surgery' },
  { id: 'pediatric-cleaning', label: 'Pediatric & Cleaning' },
  { id: 'general-checkups', label: 'General Checkups' },
];

/**
 * Dental Treatments Catalog
 * Full SEO-optimized clinical data matching hospital standards in Coimbatore
 */
const TREATMENTS_DATA = [
  {
    id: 'rct',
    category: 'root-canal-crowns',
    badge: 'Laser Endodontics',
    title: 'Root Canal Treatment (RCT / Laser RCT)',
    tagline: 'Pain-free pulp treatment to preserve natural teeth.',
    description:
      'High-precision laser and rotary root canal therapy in Coimbatore. We eradicate deep dental pulp infections, relieve throbbing toothache, and preserve your original tooth structure in a single, relaxed chairside visit.',
    features: [
      'Single-sitting laser root canal sterilization',
      'Digital apex locators for microscopic canal accuracy',
      'Gentle, pain-free localized anesthesia',
    ],
    image: rctImg,
    alt: 'Laser Root Canal Treatment and Precision Endodontics at White Dental Hospital Coimbatore',
    waText: 'Hi White Dental Hospital! I would like to enquire about Root Canal Treatment (RCT / Laser RCT).',
  },
  {
    id: 'implants',
    category: 'implants-dentures',
    badge: 'Implantology & Prosthodontics',
    title: 'Dental Implants & Dentures',
    tagline: 'Permanent tooth replacement and BPS custom dentures for full oral rehabilitation.',
    description:
      'Regain 100% natural chewing strength, jawbone health, and confident smiles. We specialize in bio-compatible titanium implants and custom-molded BPS dentures engineered for seamless comfort and longevity.',
    features: [
      'High-grade titanium implants with natural bone integration',
      'Precision BPS bio-functional full & partial dentures',
      'Complete full-mouth rehabilitation & missing teeth restoration',
    ],
    image: implantsImg,
    alt: 'Titanium Dental Implants and Custom Denture Restoration Model Coimbatore',
    waText: 'Hi White Dental Hospital! I would like to enquire about Dental Implants & Dentures.',
  },
  {
    id: 'orthodontics',
    category: 'aligners-braces',
    badge: 'Discreet Orthodontics',
    title: 'Orthodontics & Aligners',
    tagline: 'Traditional braces and modern clear aligners for teeth straightening and bite alignment.',
    description:
      'Correct crooked teeth, spacing, overbites, and misaligned jaws. We offer virtually invisible clear aligners alongside advanced ceramic and self-ligating metal braces tailored for teenagers and working professionals.',
    features: [
      'Removable, invisible clear aligners for comfortable daily wear',
      'Low-friction ceramic & self-ligating metal braces',
      'Digital 3D orthodontic smile preview and bite correction',
    ],
    image: orthoImg,
    alt: 'Clear Aligners and Orthodontic Teeth Straightening Treatment Coimbatore',
    waText: 'Hi White Dental Hospital! I would like to enquire about Orthodontics & Clear Aligners.',
  },
  {
    id: 'whitening',
    category: 'cosmetics-whitening',
    badge: 'Cosmetic Dentistry',
    title: 'Teeth Whitening & Veneers / Laminates',
    tagline: 'Cosmetic procedures to restore bright smiles and reshape discolored or chipped teeth.',
    description:
      'Elevate your smile with hospital-grade power teeth whitening and ultra-thin custom ceramic veneers. We safely eliminate stubborn enamel stains, close gaps, and repair chipped or discolored teeth.',
    features: [
      'Instant in-office laser whitening up to 6–8 shades brighter',
      'Ultra-thin custom porcelain veneers & composite laminates',
      'Long-lasting stain resistance with enamel-safe gentle care',
    ],
    image: whiteningImg,
    alt: 'Professional Teeth Whitening and Porcelain Veneer Cosmetic Smile Makeover Coimbatore',
    waText: 'Hi White Dental Hospital! I would like to enquire about Teeth Whitening & Veneers.',
  },
  {
    id: 'surgery',
    category: 'wisdom-tooth-surgery',
    badge: 'Oral & Maxillofacial',
    title: 'Wisdom Tooth & Surgical Extractions',
    tagline: 'Minimally invasive surgical extractions and oral surgery under localized pain management.',
    description:
      'Atraumatic extraction of impacted, painful, or crowded third molars. Our surgical specialists utilize digital X-ray diagnostics and precision micro-surgical instruments to ensure zero pain and fast postoperative healing.',
    features: [
      'Pain-free extraction of deeply impacted wisdom teeth',
      'Targeted local pain management for relaxed, anxiety-free visits',
      'Accelerated tissue recovery and complete postoperative guidance',
    ],
    image: surgeryImg,
    alt: 'Wisdom Tooth Surgical Extraction and Digital Diagnostic Analysis Coimbatore',
    waText: 'Hi White Dental Hospital! I would like to enquire about Wisdom Tooth & Surgical Extractions.',
  },
  {
    id: 'crowns',
    category: 'root-canal-crowns',
    badge: 'Restorative Prosthetics',
    title: 'Crowns & Bridges',
    tagline: 'Ceramic and zirconia crown restorations to restore bite strength and appearance.',
    description:
      'Protect root-canal-treated or fractured teeth with indestructible monolithic zirconia and CAD/CAM ceramic crowns. Precision-shaded to blend invisibly with your natural teeth while restoring full bite function.',
    features: [
      'High-translucency monolithic zirconia & porcelain crowns',
      'Fixed ceramic dental bridges to bridge missing teeth gaps',
      'Digital 3D impressions for snug, irritation-free gum fit',
    ],
    image: crownsImg,
    alt: 'Monolithic Zirconia Dental Crowns and Ceramic Bridge Restoration Coimbatore',
    waText: 'Hi White Dental Hospital! I would like to enquire about Dental Crowns & Bridges.',
  },
  {
    id: 'pediatric',
    category: 'pediatric-cleaning',
    badge: 'Preventive & Family',
    title: 'Pediatric Dental Care & Oral Prophylaxis',
    tagline: 'Routine cleanings, sealants, and cavity fillings for children and adults.',
    description:
      'Gentle, proactive oral hygiene and child dental care designed for fear-free experiences. Services include ultrasonic calculus removal, deep polishing, dental pit & fissure sealants, and fluoride decay prevention.',
    features: [
      'Ultrasonic plaque & tartar prophylaxis (teeth cleaning & polishing)',
      'Child-friendly pediatric cavity fillings & fluoride varnish',
      'Comprehensive preventive exams to stop tooth decay early',
    ],
    image: pediatricImg,
    alt: 'Gentle Pediatric Dental Care and Ultrasonic Oral Prophylaxis Cleaning Coimbatore',
    waText: 'Hi White Dental Hospital! I would like to enquire about Pediatric Dental Care & Oral Prophylaxis.',
  },
  {
    id: 'braces',
    category: 'aligners-braces',
    badge: 'Fixed Orthodontics',
    title: 'Dental Braces (Metal, Ceramic & Self-Ligating)',
    tagline: 'Precision fixed braces for comprehensive teeth alignment and bite correction.',
    description:
      'Structured orthodontic braces treatment in Coimbatore for complex crowding, spacing, crossbites, and jaw alignment. Choose from durable stainless-steel, tooth-colored ceramic, or low-friction self-ligating brackets for predictable results.',
    features: [
      'Tooth-colored ceramic & low-friction self-ligating braces',
      'Comprehensive bite, overbite & spacing correction',
      'Scheduled monthly adjustments with gentle archwire progression',
    ],
    image: bracesImg,
    alt: 'Orthodontic Dental Braces Treatment at White Dental Hospital Coimbatore',
    waText: 'Hi White Dental Hospital! I would like to enquire about Dental Braces.',
  },
  {
    id: 'general-checkups',
    category: 'general-checkups',
    badge: 'Preventive Diagnostics',
    title: 'General Dental Checkups & Oral Exams',
    tagline: 'Comprehensive routine dental checkups, digital X-rays, and early cavity screening.',
    description:
      'Proactive 6-month dental examinations in Coimbatore to detect early enamel decay, gum inflammation, and bite issues before they become painful. Includes thorough oral screening, digital radiographs, and personalized hygiene guidance.',
    features: [
      'Full-mouth chairside checkup & digital X-ray screening',
      'Early detection of cavities, gum disease & enamel wear',
      'Honest preventive care plan with transparent guidance',
    ],
    image: checkupsImg,
    alt: 'Routine General Dental Checkup and Oral Examination at White Dental Hospital Coimbatore',
    waText: 'Hi White Dental Hospital! I would like to book a General Dental Checkup.',
  },
];

export default function TreatmentsPage({ onNavigate, onShowNotice }) {
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const filteredTreatments = activeFilter === 'all'
    ? TREATMENTS_DATA
    : TREATMENTS_DATA.filter((t) => t.category === activeFilter);

  return (
    <div className="w-full bg-white text-slate-800 font-sans selection:bg-[#371157] selection:text-white">
      
      {/* Semantic Localized SEO Block for Search Engines */}
      <div className="sr-only" aria-hidden="true">
        <h1>Dental Treatments at White Dental Hospital Coimbatore - Dr. Ganasree</h1>
        <p>
          Best dental treatments in North Coimbatore: Single-visit laser root canal treatment Jothipuram,
          titanium dental implants Karamadai, invisible clear aligners Veerapandi Pirivu, teeth whitening,
          pain-free wisdom tooth extraction, ceramic zirconia crowns and bridges, pediatric dentistry and oral prophylaxis.
        </p>
      </div>

      {/* Seamless Unified Treatments Section (Zero partition between heading and cards) */}
      <section className="pt-8 sm:pt-10 lg:pt-12 pb-12 sm:pb-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Heading Alone */}
          <h1 className="text-2xl min-[360px]:text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#371157] tracking-tight font-['Manrope'] leading-tight mb-5 sm:mb-6 text-left break-words">
            Advanced Dental Treatments
          </h1>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-8 sm:mb-10">
            {FILTER_CATEGORIES.map((cat) => {
              const isSelected = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveFilter(cat.id)}
                  className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#371157] text-white shadow-xs'
                      : 'bg-slate-50 text-slate-700 border border-slate-200/80 hover:border-purple-200 hover:text-[#371157]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Responsive 2-Column Treatments Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            
            {filteredTreatments.map((treatment, idx) => {
              const itemNumber = String(idx + 1).padStart(2, '0');
              const waUrl = `${WHATSAPP_BASE}?text=${encodeURIComponent(treatment.waText)}`;

              return (
                <div
                  key={treatment.id}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-purple-200 transition-all duration-300 flex flex-col overflow-hidden group"
                >
                  {/* Image Container with Aspect Ratio & Tags */}
                  <div className="relative w-full h-52 sm:h-56 lg:h-60 overflow-hidden bg-[#371157]">
                    <img
                      src={treatment.image}
                      alt={treatment.alt}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 block"
                      loading="lazy"
                    />
                    
                    {/* Top-Left Order Number Tag */}
                    <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-lg bg-[#371157]/90 text-white text-xs font-mono font-bold tracking-wider uppercase backdrop-blur-xs">
                      Treatment {itemNumber}
                    </div>

                    {/* Top-Right Clinical Category Badge */}
                    <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-lg bg-white/95 text-[#371157] text-xs font-bold shadow-2xs backdrop-blur-xs">
                      {treatment.badge}
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-5 sm:p-7 flex flex-col flex-1 justify-between text-left">
                    <div>
                      {/* Treatment Title */}
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#371157] tracking-tight font-['Manrope'] mb-2 leading-snug break-words">
                        {treatment.title}
                      </h2>

                      {/* User's Exact Core Definition / Tagline */}
                      <p className="text-sm sm:text-base font-bold text-slate-800 tracking-tight mb-2.5">
                        {treatment.tagline}
                      </p>

                      {/* Detailed SEO Clinical Description */}
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-5">
                        {treatment.description}
                      </p>

                      {/* Key Clinical Features Checklist */}
                      <div className="space-y-2 mb-6">
                        {treatment.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-[13px] font-semibold text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-[#371157] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom CTA Row: Safety & Direct WhatsApp Enquiry */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider hidden sm:inline">
                        100% Sterile Protocol
                      </span>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-[#371157] text-white text-xs sm:text-sm font-bold shadow-xs hover:bg-[#4c1879] active:scale-95 transition-all cursor-pointer ml-auto"
                        aria-label={`Enquire about ${treatment.title} on WhatsApp`}
                      >
                        <MessageCircle className="w-4 h-4 text-white" />
                        <span>Enquire on WhatsApp</span>
                      </a>
                    </div>

                  </div>
                </div>
              );
            })}

            {/* Clinical Guidance Card: Shown exclusively in All Treatments to complete the 4x2 grid */}
            {activeFilter === 'all' && (
              <div className="bg-[#371157] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between text-left shadow-sm border border-[#371157] relative overflow-hidden">
                {/* Subtle Decorative Background Glow */}
                <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-white/5 pointer-events-none" />

                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/10 text-purple-200 text-xs font-mono font-bold tracking-wider uppercase mb-4">
                    <Sparkles className="w-3.5 h-3.5 text-purple-200" />
                    <span>Clinical Guidance</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-['Manrope'] mb-3 leading-tight">
                    Unsure Which Treatment You Need?
                  </h2>

                  <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed font-normal mb-5">
                    Consult Chief Doctor Dr. Ganasree B.D.S., F.A.D.A. directly on WhatsApp. Share your symptoms or dental concerns for a friendly initial review and transparent treatment guidance.
                  </p>

                  <div className="space-y-2.5 mb-6 text-xs sm:text-sm text-purple-200 font-medium">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-purple-200 shrink-0" />
                      <span>Accurate chairside diagnosis &amp; digital X-ray review</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-purple-200 shrink-0" />
                      <span>Painless, single-sitting options whenever clinically possible</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-purple-200 shrink-0" />
                      <span>Transparent fee estimates with zero hidden costs</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-mono text-purple-300">
                    Jothipuram • Karamadai • Veerapandi Pirivu
                  </span>
                  <a
                    href="https://wa.me/919655800777?text=Hi%20White%20Dental%20Hospital!%20I%20am%20unsure%20which%20treatment%20I%20need.%20Could%20I%20consult%20Dr.%20Ganasree%20about%20my%20symptoms?"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#371157] text-xs sm:text-sm font-bold shadow-xs hover:bg-purple-100 active:scale-95 transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-[#371157]" />
                    <span>Consult Chief Doctor</span>
                  </a>
                </div>

              </div>
            )}

          </div>

        </div>
      </section>

      {/* 3. Three-Pillar Clinical Assurance Strip */}
      <section className="py-8 sm:py-10 bg-slate-50 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            
            <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
              <div className="p-2.5 rounded-lg bg-[#371157]/10 text-[#371157] shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                  Hospital-Grade Sterilization
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 mt-1 leading-relaxed">
                  Class-B autoclaves with individually sealed pouches opened fresh chairside for zero cross-infection.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
              <div className="p-2.5 rounded-lg bg-[#371157]/10 text-[#371157] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                  Single-Visit Efficiency
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 mt-1 leading-relaxed">
                  Advanced rotary systems and digital impression technology minimizing chair time and repeat visits.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
              <div className="p-2.5 rounded-lg bg-[#371157]/10 text-[#371157] shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                  Transparent Treatment Guidance
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 mt-1 leading-relaxed">
                  Clear explanation of procedures, radiographs, and written estimates before commencing any clinical work.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Mobile & Tablet Back / Next Page CTA */}
      <NextPageButton
        backLabel="Back to About Us"
        onBack={() => onNavigate && onNavigate('about')}
        label="Explore Our Facilities"
        onClick={() => onNavigate && onNavigate('facilities')}
      />

      {/* 4. Complete Footer Closure with Branch Addresses & Hours */}
      <ContactSection onNavigate={onNavigate} onShowNotice={onShowNotice} />

    </div>
  );
}
