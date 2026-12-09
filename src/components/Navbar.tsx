import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronRight, Menu, X, Search, ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { CountryFlag } from './CountryFlagBadge';
import headerLogoImg from '../assets/images/regenerated_image_1796761871917.jpg';
import type { CounselingOpenOptions } from '../App';

interface NavbarProps {
  onOpenCounseling: (arg1?: string | CounselingOpenOptions, arg2?: string) => void;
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

const CORE_ADVISORY_SLUGS = [
  'admissions-university-selection',
  'visa-guidance-preparation',
  'language-coaching-hub',
];

const STUDENT_ESSENTIALS_SLUGS = [
  'forex-blocked-account-assistance',
  'apostille-legal-attestation',
  'pre-departure-accommodation',
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenCounseling }) => {
  const { cms } = useSiteData();
  const destinations = cms.destinations;
  const services = cms.services;

  const destinationGroups = [
    {
      region: 'Europe',
      items: destinations.filter(
        (d) =>
          DESTINATION_GROUPS[0].slugs.includes(d.slug) ||
          (!DESTINATION_GROUPS[1].slugs.includes(d.slug) &&
            !DESTINATION_GROUPS[2].slugs.includes(d.slug) &&
            /europe/i.test(d.regionLabel))
      ),
    },
    {
      region: 'Asia-Pacific',
      items: destinations.filter(
        (d) =>
          DESTINATION_GROUPS[1].slugs.includes(d.slug) ||
          (!DESTINATION_GROUPS[0].slugs.includes(d.slug) &&
            !DESTINATION_GROUPS[2].slugs.includes(d.slug) &&
            /asia|pacific|oceania/i.test(d.regionLabel))
      ),
    },
    {
      region: 'Middle East & Global',
      items: destinations.filter(
        (d) =>
          DESTINATION_GROUPS[2].slugs.includes(d.slug) ||
          (!DESTINATION_GROUPS[0].slugs.includes(d.slug) &&
            !DESTINATION_GROUPS[1].slugs.includes(d.slug) &&
            !/europe|asia|pacific|oceania/i.test(d.regionLabel))
      ),
    },
  ];

  const [openDropdown, setOpenDropdown] = useState<
    'destinations' | 'services' | 'resources' | 'about' | null
  >(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [quickSearchQuery, setQuickSearchQuery] = useState('');
  const [logoError, setLogoError] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setQuickSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (quickSearchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [quickSearchOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setQuickSearchOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setQuickSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isActive = (path: string) => location.pathname === path;
  const isDestinationsActive = location.pathname.startsWith('/destinations');
  const isServicesActive = location.pathname.startsWith('/services');
  const isResourcesActive =
    location.pathname === '/resources' ||
    location.pathname === '/scholarships' ||
    location.pathname === '/faq';
  const isAboutActive = location.pathname === '/about' || location.pathname === '/contact';

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickSearchQuery.trim();
    setQuickSearchOpen(false);
    navigate(q ? `/course-finder?q=${encodeURIComponent(q)}` : '/course-finder');
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-[#D8F48C] border-b border-[#0E1E25]/10 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4 xl:gap-6">
        {/* Left: Gradsail Global Logo Mark */}
        <Link
          to="/"
          className="flex items-center shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2835D6]"
          aria-label="Gradsail Global Home"
        >
          {!logoError ? (
            <img
              src={headerLogoImg}
              alt="Gradsail Global"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-11 md:h-12 w-auto object-contain"
            />
          ) : (
            <span className="font-display text-lg font-extrabold tracking-tight text-[#0E1E25]">
              GRADSAIL GLOBAL
            </span>
          )}
        </Link>

        {/* Center: StudyIn-Style Clean Navigation Mega-Menu */}
        <nav
          className="hidden lg:flex items-center gap-1 xl:gap-2 text-sm font-semibold text-[#0E1E25]"
          aria-label="Main Navigation"
        >
          {/* Destinations Grouped Mega-Dropdown */}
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
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isDestinationsActive || openDropdown === 'destinations'
                  ? 'bg-white text-[#2835D6] shadow-2xs'
                  : 'hover:bg-[#0E1E25]/10'
              }`}
            >
              <span>Destinations</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'destinations' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'destinations' && (
              <div
                className="absolute left-0 top-full pt-2.5 w-[640px] z-50"
                role="menu"
                aria-label="Study Destinations by Region"
              >
                <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-5 grid grid-cols-3 gap-5">
                  {destinationGroups.map((group) => (
                    <div key={group.region} className="space-y-2.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#2835D6] pb-1 border-b border-slate-100">
                        {group.region}
                      </p>
                      <div className="space-y-1.5">
                        {group.items.map((dest) => {
                          const destPath = `/destinations/${dest.slug}`;
                          const active = isActive(destPath);
                          return (
                            <Link
                              key={dest.slug}
                              to={destPath}
                              role="menuitem"
                              className={`flex items-start gap-2.5 p-2.5 rounded-xl transition-colors ${
                                active
                                  ? 'bg-[#D8F48C]/45 text-[#0E1E25]'
                                  : 'hover:bg-[#F8F8F6] text-[#0E1E25]'
                              }`}
                            >
                              <CountryFlag
                                country={dest.slug}
                                className="w-5 h-3.5 rounded-[3px] shrink-0 ring-1 ring-black/10 mt-1"
                              />
                              <div className="min-w-0">
                                <span className="font-bold text-sm block">{dest.name}</span>
                                <span className="text-[11px] text-slate-500 line-clamp-1 block mt-0.5">
                                  {dest.universityCategories}
                                </span>
                              </div>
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

          {/* Course Finder Direct Link */}
          <Link
            to="/course-finder"
            className={`inline-flex items-center px-3 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 ${
              isActive('/course-finder')
                ? 'bg-white text-[#2835D6] shadow-2xs'
                : 'hover:bg-[#0E1E25]/10'
            }`}
          >
            Course Finder
          </Link>

          {/* Services Split Mega-Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'services' ? null : 'services')}
              aria-expanded={openDropdown === 'services'}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isServicesActive || openDropdown === 'services'
                  ? 'bg-white text-[#2835D6] shadow-2xs'
                  : 'hover:bg-[#0E1E25]/10'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'services' && (
              <div
                className="absolute left-0 top-full pt-2.5 w-[640px] z-50"
                role="menu"
                aria-label="Core Advisory and Student Essentials"
              >
                <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-5 grid grid-cols-2 gap-6">
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#2835D6] pb-1 border-b border-slate-100">
                      Core Advisory
                    </p>
                    <div className="space-y-1.5">
                      {CORE_ADVISORY_SLUGS.map((slug) => {
                        const svc = services.find((s) => s.slug === slug);
                        if (!svc) return null;
                        const active = isActive(`/services/${svc.slug}`);
                        return (
                          <Link
                            key={svc.slug}
                            to={`/services/${svc.slug}`}
                            role="menuitem"
                            className={`block p-2.5 rounded-xl transition-colors ${
                              active ? 'bg-[#D8F48C]/45' : 'hover:bg-[#F8F8F6]'
                            }`}
                          >
                            <span className="font-bold text-sm text-[#0E1E25] block">
                              {svc.number}. {svc.navTitle}
                            </span>
                            <span className="text-xs text-slate-500 line-clamp-1 block mt-0.5">
                              {svc.blueprintSummary}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#2835D6] pb-1 border-b border-slate-100">
                      Student Essentials
                    </p>
                    <div className="space-y-1.5">
                      {STUDENT_ESSENTIALS_SLUGS.map((slug) => {
                        const svc = services.find((s) => s.slug === slug);
                        if (!svc) return null;
                        const active = isActive(`/services/${svc.slug}`);
                        return (
                          <Link
                            key={svc.slug}
                            to={`/services/${svc.slug}`}
                            role="menuitem"
                            className={`block p-2.5 rounded-xl transition-colors ${
                              active ? 'bg-[#D8F48C]/45' : 'hover:bg-[#F8F8F6]'
                            }`}
                          >
                            <span className="font-bold text-sm text-[#0E1E25] block">
                              {svc.number}. {svc.navTitle}
                            </span>
                            <span className="text-xs text-slate-500 line-clamp-1 block mt-0.5">
                              {svc.blueprintSummary}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Resources Dropdown */}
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
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isResourcesActive || openDropdown === 'resources'
                  ? 'bg-white text-[#2835D6] shadow-2xs'
                  : 'hover:bg-[#0E1E25]/10'
              }`}
            >
              <span>Resources</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'resources' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'resources' && (
              <div className="absolute left-0 top-full pt-2.5 w-64 z-50" role="menu">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-2.5 space-y-1">
                  <Link
                    to="/resources"
                    role="menuitem"
                    className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                      isActive('/resources')
                        ? 'bg-[#D8F48C]/45 text-[#0E1E25]'
                        : 'text-[#0E1E25] hover:bg-[#F8F8F6]'
                    }`}
                  >
                    Study Guides &amp; Blueprint
                  </Link>
                  <Link
                    to="/scholarships"
                    role="menuitem"
                    className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                      isActive('/scholarships')
                        ? 'bg-[#D8F48C]/45 text-[#0E1E25]'
                        : 'text-[#0E1E25] hover:bg-[#F8F8F6]'
                    }`}
                  >
                    Scholarship Desk
                  </Link>
                  <Link
                    to="/faq"
                    role="menuitem"
                    className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                      isActive('/faq')
                        ? 'bg-[#D8F48C]/45 text-[#0E1E25]'
                        : 'text-[#0E1E25] hover:bg-[#F8F8F6]'
                    }`}
                  >
                    Frequently Asked Questions
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* About Dropdown */}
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
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isAboutActive || openDropdown === 'about'
                  ? 'bg-white text-[#2835D6] shadow-2xs'
                  : 'hover:bg-[#0E1E25]/10'
              }`}
            >
              <span>About</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'about' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'about' && (
              <div className="absolute left-0 top-full pt-2.5 w-60 z-50" role="menu">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-2.5 space-y-1">
                  <Link
                    to="/about"
                    role="menuitem"
                    className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                      isActive('/about')
                        ? 'bg-[#D8F48C]/45 text-[#0E1E25]'
                        : 'text-[#0E1E25] hover:bg-[#F8F8F6]'
                    }`}
                  >
                    About Gradsail Global
                  </Link>
                  <Link
                    to="/contact"
                    role="menuitem"
                    className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                      isActive('/contact')
                        ? 'bg-[#D8F48C]/45 text-[#0E1E25]'
                        : 'text-[#0E1E25] hover:bg-[#F8F8F6]'
                    }`}
                  >
                    Contact &amp; Counseling Desk
                  </Link>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right: Quick Search Icon + Vibrant Red Pill CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setQuickSearchOpen(!quickSearchOpen)}
            aria-label="Search courses and destinations"
            aria-expanded={quickSearchOpen}
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#0E1E25] border border-[#0E1E25]/15 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() =>
              onOpenCounseling({ source: 'Header Navigation Book Free Consultation' })
            }
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] rounded-full shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Book Free Consultation</span>
            <ChevronRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/80 text-[#0E1E25] hover:bg-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Expandable Header Quick Search Bar */}
      {quickSearchOpen && (
        <div className="border-t border-[#0E1E25]/10 bg-white px-4 py-3 shadow-md">
          <form
            onSubmit={handleQuickSearchSubmit}
            className="max-w-3xl mx-auto flex items-center gap-2"
          >
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              ref={searchInputRef}
              type="text"
              value={quickSearchQuery}
              onChange={(e) => setQuickSearchQuery(e.target.value)}
              placeholder="Search courses or destinations (e.g., Data Science, Germany, Law, Korea)..."
              className="flex-1 text-sm py-2 px-2 outline-none text-[#0E1E25]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 px-4 py-2 text-xs font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] rounded-full whitespace-nowrap cursor-pointer"
            >
              <span>Search Pathways</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#0E1E25]/10 bg-white max-h-[82vh] overflow-y-auto px-4 pt-3 pb-6 space-y-1.5 shadow-xl">
          <Link
            to="/course-finder"
            className="flex items-center justify-between px-3 py-2.5 rounded-xl text-base font-bold text-[#0E1E25] hover:bg-[#F8F8F6]"
          >
            <span>Course Finder</span>
            <ChevronRight className="w-4 h-4 text-[#2835D6]" />
          </Link>

          <div>
            <button
              type="button"
              onClick={() =>
                setMobileSection(mobileSection === 'destinations' ? null : 'destinations')
              }
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-base font-bold text-[#0E1E25] hover:bg-[#F8F8F6]"
            >
              <span>Destinations</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  mobileSection === 'destinations' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileSection === 'destinations' && (
              <div className="pl-3 pr-2 py-1 space-y-1 ml-2 mt-1">
                {destinations.map((dest) => (
                  <Link
                    key={dest.slug}
                    to={`/destinations/${dest.slug}`}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#D8F48C]/35 hover:text-[#0E1E25]"
                  >
                    <CountryFlag
                      country={dest.slug}
                      className="w-4 h-3 rounded-[2px] shrink-0 ring-1 ring-black/10"
                    />
                    <span>{dest.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div>
            <button
              type="button"
              onClick={() => setMobileSection(mobileSection === 'services' ? null : 'services')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-base font-bold text-[#0E1E25] hover:bg-[#F8F8F6]"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  mobileSection === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileSection === 'services' && (
              <div className="pl-3 pr-2 py-1 space-y-1 ml-2 mt-1">
                {services.map((svc) => (
                  <Link
                    key={svc.slug}
                    to={`/services/${svc.slug}`}
                    className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#D8F48C]/35 hover:text-[#0E1E25]"
                  >
                    {svc.number}. {svc.navTitle}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/scholarships"
            className="block px-3 py-2.5 rounded-xl text-base font-bold text-[#0E1E25] hover:bg-[#F8F8F6]"
          >
            Scholarship Desk
          </Link>
          <Link
            to="/resources"
            className="block px-3 py-2.5 rounded-xl text-base font-bold text-[#0E1E25] hover:bg-[#F8F8F6]"
          >
            Study Guides &amp; Resources
          </Link>
          <Link
            to="/faq"
            className="block px-3 py-2.5 rounded-xl text-base font-bold text-[#0E1E25] hover:bg-[#F8F8F6]"
          >
            FAQs
          </Link>
          <Link
            to="/about"
            className="block px-3 py-2.5 rounded-xl text-base font-bold text-[#0E1E25] hover:bg-[#F8F8F6]"
          >
            About Gradsail Global
          </Link>
          <Link
            to="/contact"
            className="block px-3 py-2.5 rounded-xl text-base font-bold text-[#0E1E25] hover:bg-[#F8F8F6]"
          >
            Contact Us
          </Link>

          <div className="pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCounseling({ source: 'Mobile Navigation Menu' });
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 text-sm font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] rounded-full cursor-pointer"
            >
              <span>Book Free Consultation</span>
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
