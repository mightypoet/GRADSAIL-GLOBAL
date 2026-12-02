import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Home,
  Globe,
  Compass,
  Award,
  BookOpen,
  Users,
  CalendarCheck,
  HelpCircle,
  Mail,
} from 'lucide-react';
import { DESTINATIONS, SERVICES, SITE_CONFIG } from '../data/siteContent';
import { CountryIcon, ServiceIcon } from './StrokedIcons';

interface NavbarProps {
  onOpenCounseling: (defaultCountry?: string, source?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCounseling }) => {
  const [openDropdown, setOpenDropdown] = useState<'destinations' | 'services' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<'destinations' | 'services' | null>(null);
  const [logoError, setLogoError] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [location.pathname]);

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

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-6 xl:gap-8">
        {/* Zone 1: Brand Logo & Wordmark */}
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

        {/* Zone 2: Primary Desktop Navigation Menubar with Stroked Icons */}
        <nav
          className="hidden lg:flex items-center gap-1 xl:gap-2 text-sm font-medium text-slate-700"
          aria-label="Main Navigation"
        >
          <Link
            to="/"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
              isActive('/')
                ? 'bg-sky-50 text-sky-700 font-semibold ring-1 ring-inset ring-sky-200'
                : 'hover:bg-slate-50 hover:text-sky-700'
            }`}
          >
            <Home
              className={`w-4 h-4 shrink-0 ${isActive('/') ? 'text-sky-700' : 'text-slate-400'}`}
              strokeWidth={isActive('/') ? 2.1 : 1.75}
              aria-hidden="true"
            />
            <span>Home</span>
          </Link>

          {/* Destinations Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('destinations')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'destinations' ? null : 'destinations')}
              aria-expanded={openDropdown === 'destinations'}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                isDestinationsActive || openDropdown === 'destinations'
                  ? 'bg-sky-50 text-sky-700 font-semibold ring-1 ring-inset ring-sky-200'
                  : 'hover:bg-slate-50 hover:text-sky-700'
              }`}
            >
              <Globe
                className={`w-4 h-4 shrink-0 ${
                  isDestinationsActive || openDropdown === 'destinations'
                    ? 'text-sky-700'
                    : 'text-slate-400'
                }`}
                strokeWidth={isDestinationsActive || openDropdown === 'destinations' ? 2.1 : 1.75}
                aria-hidden="true"
              />
              <span>Destinations</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'destinations'
                    ? 'rotate-180 text-sky-700'
                    : isDestinationsActive
                      ? 'text-sky-700'
                      : 'text-slate-400'
                }`}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'destinations' && (
              <div
                className="absolute left-0 top-full pt-2 w-[560px] z-50"
                role="menu"
                aria-label="Study Destinations"
              >
                <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-4 grid grid-cols-2 gap-2">
                  {DESTINATIONS.map((dest) => {
                    const destPath = `/destinations/${dest.slug}`;
                    const active = isActive(destPath);
                    return (
                      <Link
                        key={dest.slug}
                        to={destPath}
                        role="menuitem"
                        className={`group p-3 rounded-lg transition-colors flex items-start gap-3 border ${
                          active
                            ? 'bg-sky-50 border-sky-200 text-sky-900'
                            : 'border-transparent hover:bg-sky-50/70 hover:border-sky-100'
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-lg border shrink-0 transition-colors ${
                            active
                              ? 'bg-sky-700 border-sky-700 text-white'
                              : 'bg-white border-slate-200 text-sky-700 group-hover:border-sky-300 group-hover:bg-sky-50'
                          }`}
                        >
                          <CountryIcon
                            country={dest.slug}
                            className="w-4 h-4"
                            strokeWidth={active ? 2 : 1.75}
                          />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`font-display font-semibold text-sm truncate ${
                                active
                                  ? 'text-sky-800'
                                  : 'text-slate-900 group-hover:text-sky-700'
                              }`}
                            >
                              {dest.name}
                            </span>
                            <ArrowRight
                              className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                                active
                                  ? 'text-sky-700 translate-x-0.5'
                                  : 'text-slate-400 group-hover:text-sky-600 group-hover:translate-x-0.5'
                              }`}
                              strokeWidth={1.75}
                            />
                          </div>
                          <span className="text-xs text-slate-500 mt-0.5 line-clamp-1 block">
                            {dest.universityCategories}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Services Dropdown */}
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
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                isServicesActive || openDropdown === 'services'
                  ? 'bg-sky-50 text-sky-700 font-semibold ring-1 ring-inset ring-sky-200'
                  : 'hover:bg-slate-50 hover:text-sky-700'
              }`}
            >
              <Compass
                className={`w-4 h-4 shrink-0 ${
                  isServicesActive || openDropdown === 'services'
                    ? 'text-sky-700'
                    : 'text-slate-400'
                }`}
                strokeWidth={isServicesActive || openDropdown === 'services' ? 2.1 : 1.75}
                aria-hidden="true"
              />
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'services'
                    ? 'rotate-180 text-sky-700'
                    : isServicesActive
                      ? 'text-sky-700'
                      : 'text-slate-400'
                }`}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'services' && (
              <div
                className="absolute left-0 top-full pt-2 w-[620px] z-50"
                role="menu"
                aria-label="Advisory Services"
              >
                <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-4 grid grid-cols-2 gap-2.5">
                  {SERVICES.map((svc) => {
                    const svcPath = `/services/${svc.slug}`;
                    const active = isActive(svcPath);
                    return (
                      <Link
                        key={svc.slug}
                        to={svcPath}
                        role="menuitem"
                        className={`group p-3 rounded-lg transition-colors flex items-start gap-3 border ${
                          active
                            ? 'bg-sky-50 border-sky-200 text-sky-900'
                            : 'border-transparent hover:bg-sky-50/70 hover:border-sky-100'
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-lg border shrink-0 transition-colors ${
                            active
                              ? 'bg-sky-700 border-sky-700 text-white'
                              : 'bg-white border-slate-200 text-sky-700 group-hover:border-sky-300 group-hover:bg-sky-50'
                          }`}
                        >
                          <ServiceIcon
                            slug={svc.slug}
                            className="w-4 h-4"
                            strokeWidth={active ? 2 : 1.75}
                          />
                        </span>
                        <div className="min-w-0 flex-1">
                          <span
                            className={`font-display font-semibold text-sm block ${
                              active
                                ? 'text-sky-800'
                                : 'text-slate-900 group-hover:text-sky-700'
                            }`}
                          >
                            {svc.number}. {svc.navTitle}
                          </span>
                          <span className="text-xs text-slate-500 mt-0.5 line-clamp-2 block">
                            {svc.blueprintSummary}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/scholarships"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
              isActive('/scholarships')
                ? 'bg-sky-50 text-sky-700 font-semibold ring-1 ring-inset ring-sky-200'
                : 'hover:bg-slate-50 hover:text-sky-700'
            }`}
          >
            <Award
              className={`w-4 h-4 shrink-0 ${
                isActive('/scholarships') ? 'text-sky-700' : 'text-slate-400'
              }`}
              strokeWidth={isActive('/scholarships') ? 2.1 : 1.75}
              aria-hidden="true"
            />
            <span>Scholarships</span>
          </Link>

          <Link
            to="/resources"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
              isActive('/resources')
                ? 'bg-sky-50 text-sky-700 font-semibold ring-1 ring-inset ring-sky-200'
                : 'hover:bg-slate-50 hover:text-sky-700'
            }`}
          >
            <BookOpen
              className={`w-4 h-4 shrink-0 ${
                isActive('/resources') ? 'text-sky-700' : 'text-slate-400'
              }`}
              strokeWidth={isActive('/resources') ? 2.1 : 1.75}
              aria-hidden="true"
            />
            <span>Resources</span>
          </Link>

          <Link
            to="/about"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
              isActive('/about')
                ? 'bg-sky-50 text-sky-700 font-semibold ring-1 ring-inset ring-sky-200'
                : 'hover:bg-slate-50 hover:text-sky-700'
            }`}
          >
            <Users
              className={`w-4 h-4 shrink-0 ${
                isActive('/about') ? 'text-sky-700' : 'text-slate-400'
              }`}
              strokeWidth={isActive('/about') ? 2.1 : 1.75}
              aria-hidden="true"
            />
            <span>About Us</span>
          </Link>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenCounseling(undefined, 'Header Top Navigation CTA')}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 xl:px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 active:bg-sky-900 rounded-lg shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Book Free Counseling</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-sky-600 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" strokeWidth={1.75} />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[82vh] overflow-y-auto px-4 pt-3 pb-6 space-y-1.5 shadow-lg">
          <Link
            to="/"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
              isActive('/')
                ? 'bg-sky-50 text-sky-700 font-semibold'
                : 'text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Home
              className={`w-4 h-4 shrink-0 ${isActive('/') ? 'text-sky-700' : 'text-slate-400'}`}
              strokeWidth={1.75}
            />
            <span>Home</span>
          </Link>

          {/* Mobile Destinations Accordion */}
          <div>
            <button
              type="button"
              onClick={() => setMobileSection(mobileSection === 'destinations' ? null : 'destinations')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                isDestinationsActive || mobileSection === 'destinations'
                  ? 'bg-sky-50 text-sky-700 font-semibold'
                  : 'text-slate-900 hover:bg-slate-50'
              }`}
            >
              <span className="inline-flex items-center gap-3">
                <Globe
                  className={`w-4 h-4 shrink-0 ${
                    isDestinationsActive || mobileSection === 'destinations'
                      ? 'text-sky-700'
                      : 'text-slate-400'
                  }`}
                  strokeWidth={1.75}
                />
                <span>Destinations</span>
              </span>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 transition-transform ${
                  mobileSection === 'destinations' ? 'rotate-180 text-sky-700' : ''
                }`}
                strokeWidth={1.75}
              />
            </button>
            {mobileSection === 'destinations' && (
              <div className="pl-3 pr-2 py-1.5 space-y-1 ml-3 mt-1 border-l border-slate-200">
                {DESTINATIONS.map((dest) => {
                  const active = isActive(`/destinations/${dest.slug}`);
                  return (
                    <Link
                      key={dest.slug}
                      to={`/destinations/${dest.slug}`}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        active
                          ? 'bg-sky-50 text-sky-700 font-semibold'
                          : 'text-slate-700 hover:bg-sky-50 hover:text-sky-700'
                      }`}
                    >
                      <CountryIcon
                        country={dest.slug}
                        className={`w-4 h-4 shrink-0 ${active ? 'text-sky-700' : 'text-sky-600'}`}
                        strokeWidth={active ? 2 : 1.75}
                      />
                      <span>{dest.name}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Mobile Services Accordion */}
          <div>
            <button
              type="button"
              onClick={() => setMobileSection(mobileSection === 'services' ? null : 'services')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                isServicesActive || mobileSection === 'services'
                  ? 'bg-sky-50 text-sky-700 font-semibold'
                  : 'text-slate-900 hover:bg-slate-50'
              }`}
            >
              <span className="inline-flex items-center gap-3">
                <Compass
                  className={`w-4 h-4 shrink-0 ${
                    isServicesActive || mobileSection === 'services'
                      ? 'text-sky-700'
                      : 'text-slate-400'
                  }`}
                  strokeWidth={1.75}
                />
                <span>Services</span>
              </span>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 transition-transform ${
                  mobileSection === 'services' ? 'rotate-180 text-sky-700' : ''
                }`}
                strokeWidth={1.75}
              />
            </button>
            {mobileSection === 'services' && (
              <div className="pl-3 pr-2 py-1.5 space-y-1 ml-3 mt-1 border-l border-slate-200">
                {SERVICES.map((svc) => {
                  const active = isActive(`/services/${svc.slug}`);
                  return (
                    <Link
                      key={svc.slug}
                      to={`/services/${svc.slug}`}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        active
                          ? 'bg-sky-50 text-sky-700 font-semibold'
                          : 'text-slate-700 hover:bg-sky-50 hover:text-sky-700'
                      }`}
                    >
                      <ServiceIcon
                        slug={svc.slug}
                        className={`w-4 h-4 shrink-0 ${active ? 'text-sky-700' : 'text-sky-600'}`}
                        strokeWidth={active ? 2 : 1.75}
                      />
                      <span>
                        {svc.number}. {svc.navTitle}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            to="/scholarships"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
              isActive('/scholarships')
                ? 'bg-sky-50 text-sky-700 font-semibold'
                : 'text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Award
              className={`w-4 h-4 shrink-0 ${
                isActive('/scholarships') ? 'text-sky-700' : 'text-slate-400'
              }`}
              strokeWidth={1.75}
            />
            <span>Scholarships</span>
          </Link>

          <Link
            to="/resources"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
              isActive('/resources')
                ? 'bg-sky-50 text-sky-700 font-semibold'
                : 'text-slate-900 hover:bg-slate-50'
            }`}
          >
            <BookOpen
              className={`w-4 h-4 shrink-0 ${
                isActive('/resources') ? 'text-sky-700' : 'text-slate-400'
              }`}
              strokeWidth={1.75}
            />
            <span>Resources</span>
          </Link>

          <Link
            to="/about"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
              isActive('/about')
                ? 'bg-sky-50 text-sky-700 font-semibold'
                : 'text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Users
              className={`w-4 h-4 shrink-0 ${
                isActive('/about') ? 'text-sky-700' : 'text-slate-400'
              }`}
              strokeWidth={1.75}
            />
            <span>About Us</span>
          </Link>

          <Link
            to="/faq"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
              isActive('/faq')
                ? 'bg-sky-50 text-sky-700 font-semibold'
                : 'text-slate-900 hover:bg-slate-50'
            }`}
          >
            <HelpCircle
              className={`w-4 h-4 shrink-0 ${isActive('/faq') ? 'text-sky-700' : 'text-slate-400'}`}
              strokeWidth={1.75}
            />
            <span>FAQs</span>
          </Link>

          <Link
            to="/contact"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
              isActive('/contact')
                ? 'bg-sky-50 text-sky-700 font-semibold'
                : 'text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Mail
              className={`w-4 h-4 shrink-0 ${
                isActive('/contact') ? 'text-sky-700' : 'text-slate-400'
              }`}
              strokeWidth={1.75}
            />
            <span>Contact Us</span>
          </Link>

          <div className="pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCounseling(undefined, 'Mobile Navigation Menu');
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-center text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg shadow-xs cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Book Free Counseling</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
