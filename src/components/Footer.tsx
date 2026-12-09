import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { useSiteData, isSafeExternalOrRelativeUrl } from '../context/SiteDataContext';
import { CountryFlag } from './CountryFlagBadge';
import footerLogoImg from '../assets/images/regenerated_image_1796761874041.jpg';
import type { CounselingOpenOptions } from '../App';

interface FooterProps {
  onOpenCounseling: (arg1?: string | CounselingOpenOptions, arg2?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCounseling }) => {
  const [logoError, setLogoError] = useState(false);
  const { cms } = useSiteData();
  const { destinations, services, siteSettings } = cms;
  const partner = siteSettings.partnerGermany;
  const safePartnerUrl = isSafeExternalOrRelativeUrl(partner.url)
    ? partner.url
    : 'https://juristradehub.de/';

  return (
    <>
      {/* Highlighted Partner in Germany Section above Footer */}
      {partner.enabled && (
        <section
          aria-label={partner.heading}
          className="bg-[#F8F8F6] border-t border-slate-200 py-10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden bg-white rounded-3xl border border-slate-200 shadow-md px-6 py-6 sm:px-10 sm:py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              {/* Subtle German tricolor accent bar */}
              <div className="absolute top-0 inset-x-0 h-1.5 flex" aria-hidden="true">
                <span className="flex-1 bg-[#111827]" />
                <span className="flex-1 bg-[#DD0000]" />
                <span className="flex-1 bg-[#FFCE00]" />
              </div>

              <div className="flex items-start sm:items-center gap-4 pt-1">
                <div className="p-2.5 rounded-2xl bg-[#F8F8F6] border border-slate-200 shrink-0">
                  <CountryFlag
                    country="germany"
                    className="w-10 h-7 rounded-[4px] ring-1 ring-black/10"
                  />
                </div>
                <div className="space-y-1">
                  <span className="inline-block px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#D8F48C] text-[#0E1E25]">
                    {partner.badgeLabel}
                  </span>
                  <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#0E1E25] leading-snug">
                    {partner.heading}
                  </h2>
                  <a
                    href={safePartnerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm sm:text-base font-semibold text-[#2835D6] hover:underline break-all"
                  >
                    {safePartnerUrl}
                  </a>
                </div>
              </div>

              <a
                href={safePartnerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#2835D6] hover:bg-[#1E28A8] rounded-full shadow-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>{partner.ctaLabel}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      )}

      <footer className="bg-white text-slate-600 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
            {/* Column 1: Brand Identity */}
            <div className="lg:col-span-4 space-y-4">
              <Link to="/" className="inline-block">
                {!logoError ? (
                  <img
                    src={footerLogoImg}
                    alt={siteSettings.brandName}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-16 w-auto object-contain"
                  />
                ) : (
                  <span className="font-display text-lg font-extrabold text-[#0E1E25]">
                    {siteSettings.brandName}
                  </span>
                )}
              </Link>
              <p className="font-serif-display text-lg font-bold text-[#0E1E25]">
                “{siteSettings.tagline}”
              </p>
              <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
                {siteSettings.brandPromise}. At Gradsail Global, our mission is to simplify study abroad journeys by providing verified university partnerships, transparent fee structures, and expert guidance without hidden costs.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenCounseling({ source: 'Footer Counseling CTA' })}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Book Free Consultation</span>
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Column 2: Study Destinations */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-bold text-[#2835D6] tracking-wider uppercase">
                Study Destinations
              </h3>
              <ul className="space-y-2.5 text-sm">
                {destinations.map((dest) => (
                  <li key={dest.slug}>
                    <Link
                      to={`/destinations/${dest.slug}`}
                      className="inline-flex items-center gap-2 text-slate-600 hover:text-[#2835D6] transition-colors"
                    >
                      <CountryFlag
                        country={dest.slug}
                        className="w-4 h-3 rounded-[2px] shrink-0 ring-1 ring-black/10"
                      />
                      <span>{dest.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Advisory Services */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-bold text-[#2835D6] tracking-wider uppercase">
                Our Services
              </h3>
              <ul className="space-y-2.5 text-sm">
                {services.map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      to={`/services/${svc.slug}`}
                      className="text-slate-600 hover:text-[#2835D6] transition-colors"
                    >
                      {svc.number}. {svc.navTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Student Desk & Contact Configuration */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-bold text-[#2835D6] tracking-wider uppercase">
                Student Desk &amp; Tools
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/course-finder" className="text-slate-600 hover:text-[#2835D6] transition-colors">
                    Course &amp; Pathway Finder
                  </Link>
                </li>
                <li>
                  <Link to="/scholarships" className="text-slate-600 hover:text-[#2835D6] transition-colors">
                    Scholarship Desk
                  </Link>
                </li>
                <li>
                  <Link to="/resources" className="text-slate-600 hover:text-[#2835D6] transition-colors">
                    Resource Hub &amp; Guides
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-slate-600 hover:text-[#2835D6] transition-colors">
                    About Gradsail Global
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-slate-600 hover:text-[#2835D6] transition-colors">
                    Frequently Asked Questions
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-slate-600 hover:text-[#2835D6] transition-colors">
                    Contact &amp; Counseling Desk
                  </Link>
                </li>
              </ul>

              <div className="pt-4 border-t border-slate-200 text-xs text-slate-600 space-y-1.5">
                <p className="font-bold text-[#0E1E25]">Advisory Hours</p>
                <p>{siteSettings.contact.counselingHours}</p>
                {siteSettings.contact.email && (
                  <p className="text-slate-700 font-medium">{siteSettings.contact.email}</p>
                )}
                {siteSettings.contact.phone && (
                  <p className="text-slate-700 font-medium">{siteSettings.contact.phone}</p>
                )}
                <p className="text-slate-500">
                  Online counseling and eligibility requests are recorded 24/7 via our student desk.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Copyright Row */}
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} {siteSettings.brandName}. All rights reserved. {siteSettings.tagline}.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link to="/privacy-policy" className="hover:text-[#0E1E25] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-[#0E1E25] transition-colors">
                Terms &amp; Conditions
              </Link>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0E1E25] transition-colors"
              >
                Sitemap
              </a>
              <Link
                to="/admin"
                className="inline-flex items-center gap-1 text-slate-400 hover:text-[#2835D6] transition-colors font-medium"
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Admin Portal</span>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
