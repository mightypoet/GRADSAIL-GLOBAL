import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight, Search } from 'lucide-react';
import { DESTINATIONS, SERVICES, SITE_CONFIG } from '../data/siteContent';

interface NavbarProps {
  onOpenCounseling: (options?: {
    defaultCountry?: string;
    defaultLevel?: string;
    defaultSubject?: string;
    source?: string;
  }) => void;
}

const DESTINATION_GROUPS = [
  {
    region: 'Europe',
    slugs: ['united-kingdom', 'germany', 'france'],
  },
  {
    region: 'Asia-Pacific',
    slugs: ['australia', 'south-korea'],
  },
  {
    region: 'Middle East',
    slugs: ['dubai-uae'],
  },
];

const SERVICE_GROUPS = [
  {
    groupLabel: 'Core Advisory',
    slugs: [
      'admissions-university-selection',
      'visa-guidance-preparation',
      'language-coaching-hub',
    ],
  },
  {
    groupLabel: 'Student Essentials',
    slugs: [
      'forex-blocked-account-assistance',
      'apostille-legal-attestation',
      'pre-departure-accommodation',
    ],
  },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenCounseling }) => {
  const [openDropdown, setOpenDropdown] = useState<
    'destinations' | 'services' | 'resources' | 'about' | null
  >(null);
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<
    'destinations' | 'services' | 'resources' | 'about' | null
  >(null);
  const [logoError, setLogoError] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const quickSearchInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setQuickSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (quickSearchOpen) {
      setTimeout(() => quickSearchInputRef.current?.focus(), 50);
    }
  }, [quickSearchOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        setQuickSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = quickQuery.trim();
    setQuickSearchOpen(false);
    navigate(trimmed ? `/course-finder?q=${encodeURIComponent(trimmed)}` : '/course-finder');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Left: Preserved Gradsail Global Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded-lg"
          aria-label="Gradsail Global Home"
        >
          {!logoError ? (
            <img
              src={SITE_CONFIG.logoUrl}
              alt="Gradsail Global — Sail Towards Your Global Degree"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-11 md:h-13 w-auto object-contain"
            />
          ) : (
            <span className="font-display text-xl font-extrabold tracking-tight text-slate-900">
              GRADSAIL GLOBAL
            </span>
          )}
        </Link>

        {/* Center: Mega-Menu Navigation (StudyIn-Style) */}
        <nav
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700"
          aria-label="Main Navigation"
        >
          {/* 1. Destinations Grouped Mega-Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('destinations')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'destinations' ? null : 'destinations')
              }
              aria-expanded={openDropdown === 'destinations'}
              aria-haspopup="true"
              className={`flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 hover:text-sky-700 cursor-pointer rounded ${
                location.pathname.startsWith('/destinations')
                  ? 'text-sky-700 font-semibold underline underline-offset-8 decoration-2 decoration-sky-600'
                  : ''
              }`}
            >
              <span>Destinations</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'destinations' ? 'rotate-180 text-sky-700' : 'text-slate-400'
                }`}
              />
            </button>

            {openDropdown === 'destinations' && (
              <div
                className="absolute left-0 top-full pt-2 w-[640px] z-50"
                role="menu"
                aria-label="Study Destinations by Region"
              >
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 grid grid-cols-3 gap-5">
                  {DESTINATION_GROUPS.map((group) => (
                    <div key={group.region} className="space-y-2.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-sky-700 border-b border-slate-100 pb-1.5">
                        {group.region}
                      </p>
                      <div className="space-y-1.5">
                        {group.slugs.map((slug) => {
                          const dest = DESTINATIONS.find((d) => d.slug === slug);
                          if (!dest) return null;
                          return (
                            <Link
                              key={dest.slug}
                              to={`/destinations/${dest.slug}`}
                              role="menuitem"
                              className="group block p-2 rounded-lg hover:bg-sky-50/80 transition-colors"
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-display text-sm font-semibold text-slate-900 group-hover:text-sky-700">
                                  {dest.name}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600" />
                              </div>
                              <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                                {dest.universityCategories}
                              </p>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 2. Course Finder Direct Link */}
          <Link
            to="/course-finder"
            className={`py-2 transition-colors whitespace-nowrap shrink-0 hover:text-sky-700 ${
              isActive('/course-finder')
                ? 'text-sky-700 font-semibold underline underline-offset-8 decoration-2 decoration-sky-600'
                : ''
            }`}
          >
            Course Finder
          </Link>

          {/* 3. Services Split Mega-Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'services' ? null : 'services')
              }
              aria-expanded={openDropdown === 'services'}
              aria-haspopup="true"
              className={`flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 hover:text-sky-700 cursor-pointer rounded ${
                location.pathname.startsWith('/services')
                  ? 'text-sky-700 font-semibold underline underline-offset-8 decoration-2 decoration-sky-600'
                  : ''
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180 text-sky-700' : 'text-slate-400'
                }`}
              />
            </button>

            {openDropdown === 'services' && (
              <div
                className="absolute -left-16 top-full pt-2 w-[640px] z-50"
                role="menu"
                aria-label="Gradsail Global Services"
              >
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 grid grid-cols-2 gap-6">
                  {SERVICE_GROUPS.map((grp) => (
                    <div key={grp.groupLabel} className="space-y-2.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-sky-700 border-b border-slate-100 pb-1.5">
                        {grp.groupLabel}
                      </p>
                      <div className="space-y-1.5">
                        {grp.slugs.map((slug) => {
                          const svc = SERVICES.find((s) => s.slug === slug);
                          if (!svc) return null;
                          return (
                            <Link
                              key={svc.slug}
                              to={`/services/${svc.slug}`}
                              role="menuitem"
                              className="group block p-2.5 rounded-lg hover:bg-sky-50/80 transition-colors"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-display text-sm font-semibold text-slate-900 group-hover:text-sky-700">
                                  {svc.navTitle}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 shrink-0" />
                              </div>
                              <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">
                                {svc.blueprintSummary}
                              </p>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 4. Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('resources')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'resources' ? null : 'resources')
              }
              aria-expanded={openDropdown === 'resources'}
              aria-haspopup="true"
              className={`flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 hover:text-sky-700 cursor-pointer rounded ${
                isActive('/resources') || isActive('/scholarships') || isActive('/faq')
                  ? 'text-sky-700 font-semibold underline underline-offset-8 decoration-2 decoration-sky-600'
                  : ''
              }`}
            >
              <span>Resources</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'resources' ? 'rotate-180 text-sky-700' : 'text-slate-400'
                }`}
              />
            </button>

            {openDropdown === 'resources' && (
              <div className="absolute left-0 top-full pt-2 w-64 z-50" role="menu">
                <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-2.5 space-y-1">
                  <Link
                    to="/resources"
                    role="menuitem"
                    className="block px-3.5 py-2.5 rounded-lg hover:bg-sky-50 transition-colors"
                  >
                    <p className="font-display text-sm font-semibold text-slate-900">Study Guides</p>
                    <p className="text-xs text-slate-500">Country, SOP, Visa &amp; Language PDFs</p>
                  </Link>
                  <Link
                    to="/scholarships"
                    role="menuitem"
                    className="block px-3.5 py-2.5 rounded-lg hover:bg-sky-50 transition-colors"
                  >
                    <p className="font-display text-sm font-semibold text-slate-900">Scholarship Desk</p>
                    <p className="text-xs text-slate-500">Merit, need-based &amp; tuition waivers</p>
                  </Link>
                  <Link
                    to="/faq"
                    role="menuitem"
                    className="block px-3.5 py-2.5 rounded-lg hover:bg-sky-50 transition-colors"
                  >
                    <p className="font-display text-sm font-semibold text-slate-900">FAQs</p>
                    <p className="text-xs text-slate-500">Admissions, visas &amp; blocked accounts</p>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 5. About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('about')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'about' ? null : 'about')}
              aria-expanded={openDropdown === 'about'}
              aria-haspopup="true"
              className={`flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 hover:text-sky-700 cursor-pointer rounded ${
                isActive('/about') || isActive('/contact')
                  ? 'text-sky-700 font-semibold underline underline-offset-8 decoration-2 decoration-sky-600'
                  : ''
              }`}
            >
              <span>About</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'about' ? 'rotate-180 text-sky-700' : 'text-slate-400'
                }`}
              />
            </button>

            {openDropdown === 'about' && (
              <div className="absolute right-0 top-full pt-2 w-60 z-50" role="menu">
                <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-2.5 space-y-1">
                  <Link
                    to="/about"
                    role="menuitem"
                    className="block px-3.5 py-2.5 rounded-lg hover:bg-sky-50 transition-colors"
                  >
                    <p className="font-display text-sm font-semibold text-slate-900">
                      About Gradsail Global
                    </p>
                    <p className="text-xs text-slate-500">Mission, values &amp; advisory process</p>
                  </Link>
                  <Link
                    to="/contact"
                    role="menuitem"
                    className="block px-3.5 py-2.5 rounded-lg hover:bg-sky-50 transition-colors"
                  >
                    <p className="font-display text-sm font-semibold text-slate-900">Contact Us</p>
                    <p className="text-xs text-slate-500">Submit an inquiry to our team</p>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right: Quick Search Icon + High-Contrast Book Free Counseling CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setQuickSearchOpen((prev) => !prev)}
            aria-label="Quick search courses and pathways"
            aria-expanded={quickSearchOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:text-sky-700 hover:bg-sky-50 transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              onOpenCounseling({ source: 'Header Slide-Over Trigger' })
            }
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 active:bg-sky-900 rounded-lg shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Free Counseling
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Quick Search Expandable Bar */}
      {quickSearchOpen && (
        <div className="border-t border-slate-200 bg-slate-50 px-4 sm:px-6 lg:px-8 py-3">
          <form
            onSubmit={handleQuickSearchSubmit}
            className="max-w-4xl mx-auto flex items-center gap-3"
          >
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              ref={quickSearchInputRef}
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Search subjects or destinations (e.g., Data Science, Germany, Luxury Management, Law)..."
              aria-label="Quick search study abroad courses"
              className="flex-1 bg-white px-3.5 py-2 text-sm rounded-lg border border-slate-300 outline-none focus:border-sky-600"
            />
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg whitespace-nowrap cursor-pointer"
            >
              Search Courses
            </button>
            <button
              type="button"
              onClick={() => setQuickSearchOpen(false)}
              aria-label="Close quick search"
              className="p-2 text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[82vh] overflow-y-auto px-4 pt-3 pb-6 space-y-2 shadow-lg">
          <Link
            to="/"
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-900 hover:bg-slate-50"
          >
            Home
          </Link>

          <Link
            to="/course-finder"
            className="block px-3 py-2.5 rounded-lg text-base font-semibold text-sky-800 bg-sky-50/70 hover:bg-sky-100"
          >
            Course Finder
          </Link>

          {/* Mobile Destinations Grouped Accordion */}
          <div>
            <button
              type="button"
              onClick={() =>
                setMobileSection(mobileSection === 'destinations' ? null : 'destinations')
              }
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium text-slate-900 hover:bg-slate-50"
            >
              <span>Destinations</span>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 transition-transform ${
                  mobileSection === 'destinations' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileSection === 'destinations' && (
              <div className="pl-4 pr-2 py-2 space-y-3 border-l-2 border-slate-200 ml-3 mt-1">
                {DESTINATION_GROUPS.map((grp) => (
                  <div key={grp.region} className="space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-sky-700 px-3">
                      {grp.region}
                    </p>
                    {grp.slugs.map((slug) => {
                      const dest = DESTINATIONS.find((d) => d.slug === slug);
                      if (!dest) return null;
                      return (
                        <Link
                          key={dest.slug}
                          to={`/destinations/${dest.slug}`}
                          className="block px-3 py-1.5 rounded-md text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700"
                        >
                          {dest.name}
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Services Grouped Accordion */}
          <div>
            <button
              type="button"
              onClick={() =>
                setMobileSection(mobileSection === 'services' ? null : 'services')
              }
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium text-slate-900 hover:bg-slate-50"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 transition-transform ${
                  mobileSection === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileSection === 'services' && (
              <div className="pl-4 pr-2 py-2 space-y-3 border-l-2 border-slate-200 ml-3 mt-1">
                {SERVICE_GROUPS.map((grp) => (
                  <div key={grp.groupLabel} className="space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-sky-700 px-3">
                      {grp.groupLabel}
                    </p>
                    {grp.slugs.map((slug) => {
                      const svc = SERVICES.find((s) => s.slug === slug);
                      if (!svc) return null;
                      return (
                        <Link
                          key={svc.slug}
                          to={`/services/${svc.slug}`}
                          className="block px-3 py-1.5 rounded-md text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700"
                        >
                          {svc.navTitle}
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Resources Accordion */}
          <div>
            <button
              type="button"
              onClick={() =>
                setMobileSection(mobileSection === 'resources' ? null : 'resources')
              }
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium text-slate-900 hover:bg-slate-50"
            >
              <span>Resources</span>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 transition-transform ${
                  mobileSection === 'resources' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileSection === 'resources' && (
              <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-slate-200 ml-3 mt-1">
                <Link
                  to="/resources"
                  className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-sky-50"
                >
                  Study Guides
                </Link>
                <Link
                  to="/scholarships"
                  className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-sky-50"
                >
                  Scholarship Desk
                </Link>
                <Link
                  to="/faq"
                  className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-sky-50"
                >
                  FAQs
                </Link>
              </div>
            )}
          </div>

          {/* Mobile About Accordion */}
          <div>
            <button
              type="button"
              onClick={() => setMobileSection(mobileSection === 'about' ? null : 'about')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium text-slate-900 hover:bg-slate-50"
            >
              <span>About</span>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 transition-transform ${
                  mobileSection === 'about' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileSection === 'about' && (
              <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-slate-200 ml-3 mt-1">
                <Link
                  to="/about"
                  className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-sky-50"
                >
                  About Gradsail Global
                </Link>
                <Link
                  to="/contact"
                  className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-sky-50"
                >
                  Contact Us
                </Link>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCounseling({ source: 'Mobile Navigation Menu' });
              }}
              className="w-full py-3 px-4 text-center text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg shadow-xs"
            >
              Book Free Counseling
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
