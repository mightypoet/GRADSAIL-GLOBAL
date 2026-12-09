import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { PageSEO } from '../components/PageSEO';

interface FaqPageProps {
  onOpenCounseling: (defaultCountry?: string, source?: string) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onOpenCounseling }) => {
  const { cms } = useSiteData();
  const [openKey, setOpenKey] = useState<string>('0-0');

  return (
    <div>
      <PageSEO
        title="Frequently Asked Questions — Admissions, Visas, Forex & Language Prep"
        description="Find answers to common questions about overseas university admissions, SOPs, scholarships, visa guidance, German blocked accounts, IELTS/PTE, and student housing."
      />

      <section className="bg-white text-[#0E1E25] py-14 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold text-[#2835D6] tracking-wider">
              STUDENT KNOWLEDGE BASE
            </p>
            <h1 className="font-serif-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0E1E25]">
              Frequently Asked Questions
            </h1>
            <p className="text-base sm:text-lg text-slate-600">
              Clear, honest answers covering university shortlisting, SOPs, scholarships, visa preparation, blocked accounts, apostille attestation, and language coaching.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F8F8F6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {cms.faqs.map((group, gIdx) => (
            <div key={group.category} className="space-y-4">
              <h2 className="font-serif-display text-2xl font-bold text-[#0E1E25]">
                {group.category}
              </h2>
              <div className="space-y-3">
                {group.items.map((item, iIdx) => {
                  const key = `${gIdx}-${iIdx}`;
                  const isOpen = openKey === key;
                  return (
                    <div
                      key={key}
                      className="bg-white rounded-xl border border-slate-200 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenKey(isOpen ? '' : key)}
                        aria-expanded={isOpen}
                        className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <span className="font-display font-bold text-[#0E1E25] text-sm sm:text-base">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-[#2835D6]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-3 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="bg-[#D8F48C] text-[#0E1E25] rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-serif-display text-xl font-bold">Have a Specific Profile Question?</h3>
              <p className="text-xs text-[#0E1E25]/80 mt-1">
                Book a free 1-on-1 counseling session to discuss your academic background and target intake.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenCounseling(undefined, 'FAQ Page Bottom CTA')}
              className="px-6 py-3 text-xs font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] rounded-full whitespace-nowrap cursor-pointer transition-colors"
            >
              Book Free Consultation &gt;
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
