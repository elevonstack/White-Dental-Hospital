import React, { useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import NextPageButton from '../components/common/NextPageButton';
import ContactSection from '../components/home/ContactSection';

// Aligned & uniform 4:3 clinical before/after cases
import case1BeforeImg from '../assets/gallery/case-1-before.jpg';
import case1AfterImg from '../assets/gallery/case-1-after.jpg';
import case2BeforeImg from '../assets/gallery/case-2-before.jpg';
import case2AfterImg from '../assets/gallery/case-2-after.jpg';
import case3BeforeImg from '../assets/gallery/case-3-before.jpg';
import case3AfterImg from '../assets/gallery/case-3-after.jpg';
import case4BeforeImg from '../assets/gallery/case-4-before.jpg';
import case4AfterImg from '../assets/gallery/case-4-after.jpg';
import case5BeforeImg from '../assets/gallery/case-5-before.jpg';
import case5AfterImg from '../assets/gallery/case-5-after.jpg';
import case6BeforeImg from '../assets/gallery/case-6-before.jpg';
import case6AfterImg from '../assets/gallery/case-6-after.jpg';
import case7BeforeImg from '../assets/gallery/case-7-before.jpg';
import case7AfterImg from '../assets/gallery/case-7-after.jpg';

const WHATSAPP_URL = "https://wa.me/919655800777?text=Hi%20White%20Dental%20Hospital!%20I%20saw%20your%20smile%20transformation%20gallery%20and%20would%20like%20to%20book%20a%20consultation.";

/**
 * Before & After Transformation Pairs
 * Displayed 2 pairs (4 photos) per row on desktop, with Before and After standing side by side.
 */
const BEFORE_AFTER_PAIRS = [
  {
    id: 'case-1',
    title: 'Smile & Crown Restoration',
    beforeImg: case1BeforeImg,
    beforeAlt: 'Before dental crown and smile restoration at White Dental Hospital Coimbatore',
    afterImg: case1AfterImg,
    afterAlt: 'After dental crown and smile restoration at White Dental Hospital Coimbatore',
  },
  {
    id: 'case-2',
    title: 'Anterior Tooth Restoration',
    beforeImg: case2BeforeImg,
    beforeAlt: 'Before anterior tooth restoration at White Dental Hospital Coimbatore',
    afterImg: case2AfterImg,
    afterAlt: 'After anterior tooth restoration at White Dental Hospital Coimbatore',
  },
  {
    id: 'case-3',
    title: 'Missing Tooth Replacement',
    beforeImg: case3BeforeImg,
    beforeAlt: 'Before missing front tooth replacement at White Dental Hospital Coimbatore',
    afterImg: case3AfterImg,
    afterAlt: 'After missing front tooth replacement at White Dental Hospital Coimbatore',
  },
  {
    id: 'case-4',
    title: 'Upper Anterior Bridge & Smile Makeover',
    beforeImg: case4BeforeImg,
    beforeAlt: 'Before upper anterior bridge and smile makeover at White Dental Hospital Coimbatore',
    afterImg: case4AfterImg,
    afterAlt: 'After upper anterior bridge and smile makeover at White Dental Hospital Coimbatore',
  },
  {
    id: 'case-5',
    title: 'Lower Anterior Bridge Restoration',
    beforeImg: case5BeforeImg,
    beforeAlt: 'Before lower anterior dental bridge restoration at White Dental Hospital Coimbatore',
    afterImg: case5AfterImg,
    afterAlt: 'After lower anterior dental bridge restoration at White Dental Hospital Coimbatore',
  },
  {
    id: 'case-6',
    title: 'Central Incisor Crown Restoration',
    beforeImg: case6BeforeImg,
    beforeAlt: 'Before central incisor crown restoration at White Dental Hospital Coimbatore',
    afterImg: case6AfterImg,
    afterAlt: 'After central incisor crown restoration at White Dental Hospital Coimbatore',
  },
  {
    id: 'case-7',
    title: 'Full Anterior Cosmetic Restoration',
    beforeImg: case7BeforeImg,
    beforeAlt: 'Before full anterior cosmetic crown restoration at White Dental Hospital Coimbatore',
    afterImg: case7AfterImg,
    afterAlt: 'After full anterior cosmetic crown restoration at White Dental Hospital Coimbatore',
  },
];

/**
 * General Clinical & Treatment Moments (4-column row)
 * Ready to populate as photos are added.
 */
const GENERAL_TREATMENT_PHOTOS = [];

export default function GalleryPage({ onNavigate, onShowNotice }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="w-full bg-white text-slate-800 font-sans selection:bg-[#371157] selection:text-white">
      
      {/* Semantic SEO Block */}
      <div className="sr-only" aria-hidden="true">
        <h1>White Dental Hospital Smile Gallery - Before &amp; After Dental Results Coimbatore</h1>
        <p>
          Explore real dental treatment transformations at White Dental Hospital, Coimbatore.
          Before and after dental crowns, bridges, smile makeovers, root canal restorations, and clinical care.
        </p>
      </div>

      {/* 1. Header Section */}
      <section className="pt-8 sm:pt-10 lg:pt-12 pb-6 sm:pb-8 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <h1 className="text-2xl min-[360px]:text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#371157] tracking-tight font-['Manrope'] leading-tight">
            Smile Gallery
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
            Real patient smile transformations and clinical care at White Dental Hospital, Coimbatore.
          </p>
        </div>
      </section>

      {/* 2. Before & After Section (2 Pairs = 4 Photos per Row on Desktop) */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-6 text-left">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#371157] tracking-tight font-['Manrope']">
              Before &amp; After Transformations
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
            {BEFORE_AFTER_PAIRS.map((pair, idx) => (
              <div
                key={pair.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-3.5 sm:p-4 shadow-2xs hover:border-purple-200 transition-colors"
              >
                {/* Pair Header */}
                <div className="flex items-center justify-between gap-2 mb-3 px-0.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 font-['Manrope'] tracking-tight">
                    {pair.title}
                  </h3>
                  <span className="text-xs font-mono font-bold text-[#371157]/70">
                    Case 0{idx + 1}
                  </span>
                </div>

                {/* Before & After Next to Each Other (Same 4:3 Ratio) */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  
                  {/* Before Photo */}
                  <div className="flex flex-col">
                    <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-slate-200/80 bg-slate-100">
                      <img
                        src={pair.beforeImg}
                        alt={pair.beforeAlt}
                        className="w-full h-full object-cover object-center block"
                        loading="lazy"
                      />
                    </div>
                    <span className="mt-2 text-center text-xs font-mono font-bold uppercase tracking-wider text-slate-600">
                      Before
                    </span>
                  </div>

                  {/* After Photo */}
                  <div className="flex flex-col">
                    <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-[#371157]/30 bg-slate-100">
                      <img
                        src={pair.afterImg}
                        alt={pair.afterAlt}
                        className="w-full h-full object-cover object-center block"
                        loading="lazy"
                      />
                    </div>
                    <span className="mt-2 text-center text-xs font-mono font-bold uppercase tracking-wider text-[#371157]">
                      After
                    </span>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. General Treatment Moments (4 Photos in a Single Row) */}
      {GENERAL_TREATMENT_PHOTOS.length > 0 && (
        <section className="py-8 sm:py-12 bg-slate-50 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6 text-left">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#371157] tracking-tight font-['Manrope']">
                Clinical Care &amp; Treatments
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {GENERAL_TREATMENT_PHOTOS.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-2xs"
                >
                  <div className="w-full aspect-[4/3] bg-slate-100 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover object-center block"
                      loading="lazy"
                    />
                  </div>
                  {item.caption && (
                    <div className="p-3 text-center">
                      <p className="text-xs sm:text-sm font-semibold text-slate-800">{item.caption}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Minimal Consultation CTA */}
      <section className="py-8 sm:py-10 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Manrope'] mb-2">
            Start Your Smile Transformation
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mb-5 max-w-xl mx-auto">
            Consult Chief Doctor Dr. Ganasree for a personalized dental evaluation.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#371157] text-white text-sm sm:text-base font-bold shadow-sm hover:bg-[#4c1879] transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-white" />
            <span>Contact Now</span>
          </a>
        </div>
      </section>

      {/* Mobile & Tablet Back / Next Page CTA */}
      <NextPageButton
        backLabel="Back to Facilities"
        onBack={() => onNavigate && onNavigate('facilities')}
        label="Explore Our Branches"
        onClick={() => onNavigate && onNavigate('branches')}
      />

      {/* 5. Standard Footer Closure */}
      <ContactSection onNavigate={onNavigate} onShowNotice={onShowNotice} />

    </div>
  );
}
