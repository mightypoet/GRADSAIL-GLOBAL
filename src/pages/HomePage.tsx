import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  ChevronLeft,
  Search,
  Calendar,
  MapPin,
  Download,
  BookOpen,
  Star,
  Check,
  RotateCcw,
} from 'lucide-react';
import {
  JOURNEY_STEPS,
  WHY_CHOOSE_ITEMS,
  STUDENT_ESSENTIALS,
  COUNSELING_SESSIONS,
  UNIVERSITY_CATEGORY_MARQUEE,
  ADVISORY_UPDATES,
} from '../data/siteContent';
import { useSiteData, isSafeExternalOrRelativeUrl } from '../context/SiteDataContext';
import {
  HeroCampusIllustration,
  CounselingSessionIllustration,
  DestinationArtwork,
  GraduationCapVectorIcon,
  UniversityBuildingVectorIcon,
  StudentEssentialVectorIcon,
  ResourceGuideVectorBadge,
} from '../components/VisualArtwork';
import { EligibilityForm } from '../components/EligibilityForm';
import { CountryFlag, CountryFlagBadge, CountryFlagCover } from '../components/CountryFlagBadge';
import { PageSEO } from '../components/PageSEO';
import type { CounselingOpenOptions } from '../App';

interface HomePageProps {
  onOpenCounseling: (arg1?: string | CounselingOpenOptions, arg2?: string) => void;
}

const REGION_TABS = [
  { id: 'all', label: 'All 6 Destinations' },
  { id: 'Europe', label: 'Europe (UK, Germany, France)' },
  { id: 'Asia-Pacific', label: 'Asia-Pacific (Australia, South Korea)' },
  { id: 'Middle East', label: 'Middle East (Dubai / UAE)' },
] as const;

const DESTINATION_REGION_MAP: Record<string, string> = {
  'united-kingdom': 'Europe',
  germany: 'Europe',
  france: 'Europe',
  australia: 'Asia-Pacific',
  'south-korea': 'Asia-Pacific',
  'dubai-uae': 'Middle East',
};

const ADVISORY_PILLARS = [
  {
    badge: 'TRANSPARENT ADMISSIONS',
    title: 'Profile-First University Shortlisting Across 6 Global Study Hubs',
    description:
      'Every shortlist is mapped carefully to your academic grades, course prerequisites, and realistic tuition budget—never pushed toward generic options or hidden partner quotas.',
    highlight: 'UK · Australia · Germany · Dubai (UAE) · France · South Korea',
  },
  {
    badge: 'EDITORIAL SOP & ESSAY SUPPORT',
    title: 'Authentic Statement of Purpose & Letter of Motivation Workshops',
    description:
      'Our advisors brainstorm academic narratives with you and provide iterative editorial feedback so your SOP, CV, and scholarship essays reflect your genuine career goals.',
    highlight: 'Tailored to Russell Group, TU9, Grandes Écoles & Go8 standards',
  },
  {
    badge: 'DOCUMENTATION & VISA PREP',
    title: 'Embassy-Aligned File Audits, Financial Checks & Mock Interviews',
    description:
      'From APS, Campus France, and MEA Apostille sequencing to German Blocked Accounts and one-on-one visa mock interviews, we help you prepare complete, accurate files.',
    highlight: 'Honest visa readiness guidance with full procedural clarity',
  },
  {
    badge: 'LANGUAGE & ARRIVAL CARE',
    title: 'IELTS, PTE & German A1–B2 Coaching Plus Verified Housing Support',
    description:
      'Prepare your test scores inside our Language Coaching Hub and transition smoothly abroad with accommodation comparisons, forex cards, and pre-departure orientation.',
    highlight: 'End-to-end support from first consultation to campus arrival',
  },
];

const SCHOLARSHIP_COUNTRIES = [
  'All',
  'United Kingdom',
  'Australia',
  'Germany',
  'Dubai (UAE)',
  'France',
  'South Korea',
] as const;

export const HomePage: React.FC<HomePageProps> = ({ onOpenCounseling }) => {
  const navigate = useNavigate();
  const { cms } = useSiteData();
  const { destinations, services, scholarships, resources, siteSettings } = cms;

  // Hero Course Finder bar state
  const [heroQuery, setHeroQuery] = useState('');
  const [heroLevel, setHeroLevel] = useState('All');
  const [heroCountry, setHeroCountry] = useState('All');

  // Events / Webinars filter state
  const [eventMonth, setEventMonth] = useState('All');
  const [eventType, setEventType] = useState('All');
  const [eventDest, setEventDest] = useState('All');

  // Region destination tabs
  const [activeRegionTab, setActiveRegionTab] = useState<string>('all');

  // Advisory experience slider
  const [pillarIndex, setPillarIndex] = useState(0);

  // Scholarship filter state
  const [scholarshipCategory, setScholarshipCategory] = useState<string>('All');
  const [scholarshipCountry, setScholarshipCountry] = useState<string>('All');
  const [scholarshipDegree, setScholarshipDegree] = useState<string>('All');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (heroQuery.trim()) params.set('q', heroQuery.trim());
    if (heroLevel !== 'All') params.set('level', heroLevel);
    if (heroCountry !== 'All') params.set('country', heroCountry);
    const qs = params.toString();
    navigate(qs ? `/course-finder?${qs}` : '/course-finder');
  };

  const filteredEvents = COUNSELING_SESSIONS.filter((evt) => {
    const matchMonth = eventMonth === 'All' || evt.month === eventMonth;
    const matchType = eventType === 'All' || evt.eventType === eventType;
    const matchDest = eventDest === 'All' || evt.destinationFocus === eventDest;
    return matchMonth && matchType && matchDest;
  });

  const visibleDestinations =
    activeRegionTab === 'all'
      ? destinations
      : destinations.filter((d) => {
          const mapped = DESTINATION_REGION_MAP[d.slug];
          if (mapped) return mapped === activeRegionTab;
          if (activeRegionTab === 'Europe') return /europe/i.test(d.regionLabel);
          if (activeRegionTab === 'Asia-Pacific')
            return /asia|pacific|oceania/i.test(d.regionLabel);
          if (activeRegionTab === 'Middle East') return /middle east|gulf|uae/i.test(d.regionLabel);
          return true;
        });

  const scholarshipCountries = [
    'All',
    ...Array.from(
      new Set([
        ...SCHOLARSHIP_COUNTRIES.slice(1),
        ...destinations.map((d) => d.name),
      ])
    ),
  ];

  const filteredScholarships = scholarships.filter((item) => {
    const matchCategory =
      scholarshipCategory === 'All' || item.fundingCategory === scholarshipCategory;
    const matchCountry =
      scholarshipCountry === 'All' ||
      item.country === scholarshipCountry ||
      item.country === 'Multi-Country';
    const matchDegree =
      scholarshipDegree === 'All' ||
      item.degreeLevel === scholarshipDegree ||
      item.degreeLevel === 'All Degrees';
    return matchCategory && matchCountry && matchDegree;
  });

  const activePillar = ADVISORY_PILLARS[pillarIndex];

  return (
    <div>
      <PageSEO
        title="Sail Towards Your Global Degree — Study Abroad Consultancy"
        description="Gradsail Global helps ambitious students pursue degrees in the UK, Australia, Germany, Dubai (UAE), France, and South Korea with transparent guidance, language coaching, and end-to-end visa preparation."
      />

      {/* 1. LIGHT WHITE HERO SECTION WITH DAYLIGHT VECTOR ILLUSTRATION, 6 DESTINATION QUICK-CARDS & COURSE SEARCH BAR */}
      <section className="relative bg-white text-[#0E1E25] pt-12 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-[#D8F48C] text-[#0E1E25] tracking-wide uppercase">
                {siteSettings.brandPromise}
              </span>

              <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-[#0E1E25]">
                {siteSettings.tagline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Transparent, student-first overseas education guidance across the United Kingdom, Australia, Germany, Dubai (UAE), France, and South Korea—covering admissions, scholarships, visa preparation, language coaching, and arrival support.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenCounseling({ source: 'Hero Primary Book Free Consultation' })
                  }
                  className="inline-flex items-center gap-1.5 px-6 py-3.5 text-sm font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] rounded-full shadow-md transition-colors cursor-pointer"
                >
                  <span>Book Free Consultation</span>
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                </button>

                <a
                  href="#eligibility-assessment"
                  className="inline-flex items-center gap-1.5 px-6 py-3.5 text-sm font-bold text-[#0E1E25] bg-[#D8F48C] hover:bg-[#CBEB78] rounded-full transition-colors"
                >
                  <span>Check Eligibility</span>
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroCampusIllustration />
            </div>
          </div>

          {/* Floating Destination Quick-Access Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
            {destinations.map((dest) => (
              <Link
                key={dest.slug}
                to={`/destinations/${dest.slug}`}
                aria-label={`Explore ${dest.name}`}
                className="group relative overflow-hidden min-h-[144px] bg-[#FAFAF8] hover:bg-[#F5F9E8] border border-slate-200 hover:border-[#0E1E25]/25 hover:shadow-md rounded-2xl p-4 transition-all flex flex-col items-center justify-between gap-3.5"
              >
                <div className="flex-1 flex items-center justify-center w-full">
                  <CountryFlagCover country={dest.slug} />
                </div>
                <span className="relative z-10 inline-flex items-center gap-1 px-4 py-1.5 text-xs font-bold text-white bg-[#E31B23] group-hover:bg-[#C8141B] rounded-full shadow-xs transition-colors">
                  <span>Explore</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>

          {/* Interactive Course & Destination Search Bar */}
          <form
            onSubmit={handleHeroSearch}
            className="bg-white rounded-2xl md:rounded-full p-3 md:p-2.5 shadow-2xl border border-slate-200 text-[#0E1E25] grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center"
          >
            <div className="md:col-span-5 flex items-center gap-2.5 px-3">
              <Search className="w-4 h-4 text-[#2835D6] shrink-0" />
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder="Search subject or course (e.g., Data Science, Law, Engineering)"
                aria-label="Search course or subject"
                className="w-full py-2 text-sm outline-none bg-transparent placeholder:text-slate-400"
              />
            </div>

            <div className="md:col-span-3 md:border-l md:border-slate-200 px-3">
              <select
                aria-label="Filter by study level"
                value={heroLevel}
                onChange={(e) => setHeroLevel(e.target.value)}
                className="w-full py-2 text-sm font-medium bg-transparent outline-none text-[#0E1E25]"
              >
                <option value="All">All Study Levels</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Postgraduate">Postgraduate</option>
                <option value="Doctoral / PhD">Doctoral / PhD</option>
                <option value="Diploma / Foundation">Diploma / Foundation</option>
              </select>
            </div>

            <div className="md:col-span-2 md:border-l md:border-slate-200 px-3">
              <select
                aria-label="Filter by destination"
                value={heroCountry}
                onChange={(e) => setHeroCountry(e.target.value)}
                className="w-full py-2 text-sm font-medium bg-transparent outline-none text-[#0E1E25]"
              >
                <option value="All">All Destinations</option>
                {destinations.map((dest) => (
                  <option key={dest.slug} value={dest.name}>
                    {dest.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 px-5 py-3 text-xs sm:text-sm font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Find Courses</span>
                <ChevronRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 2. EVENTS & COUNSELING SESSIONS FILTER SECTION */}
      <section className="py-16 lg:py-20 bg-[#F8F8F6] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold text-[#2835D6] tracking-wider uppercase">
                Live Webinars &amp; Advisory Clinics
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0E1E25]">
                Upcoming Counseling Sessions &amp; Workshops
              </h2>
            </div>
            {(eventMonth !== 'All' || eventType !== 'All' || eventDest !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setEventMonth('All');
                  setEventType('All');
                  setEventDest('All');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2835D6] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Session Filters</span>
              </button>
            )}
          </div>

          {/* White Card Dropdown Filter Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-4 shadow-2xs">
            <div>
              <label htmlFor="evt-month" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
                Schedule Window
              </label>
              <select
                id="evt-month"
                value={eventMonth}
                onChange={(e) => setEventMonth(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-[#F8F8F6] outline-none focus:border-[#2835D6]"
              >
                <option value="All">All Upcoming Months</option>
                <option value="May">May Sessions</option>
                <option value="June">June Sessions</option>
                <option value="July">July Sessions</option>
              </select>
            </div>

            <div>
              <label htmlFor="evt-type" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
                Event Type
              </label>
              <select
                id="evt-type"
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-[#F8F8F6] outline-none focus:border-[#2835D6]"
              >
                <option value="All">All Session Formats</option>
                <option value="Live Webinar">Live Webinar</option>
                <option value="Document Clinic">Document Clinic</option>
                <option value="One-on-One Desk">One-on-One Desk</option>
              </select>
            </div>

            <div>
              <label htmlFor="evt-dest" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
                Destination Focus
              </label>
              <select
                id="evt-dest"
                value={eventDest}
                onChange={(e) => setEventDest(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-[#F8F8F6] outline-none focus:border-[#2835D6]"
              >
                <option value="All">All Study Hubs</option>
                <option value="Germany">Germany</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Multi-Country">France, Korea &amp; Dubai</option>
              </select>
            </div>
          </div>

          {/* Filtered Event Cards */}
          {filteredEvents.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-3">
              <p className="font-serif-display text-xl font-bold text-[#0E1E25]">
                No scheduled workshops match that combination
              </p>
              <p className="text-sm text-slate-600">
                Reset the session filters or book a private 1-on-1 consultation at your convenience.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredEvents.map((evt) => (
                <article
                  key={evt.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-5 hover:border-[#2835D6]/50 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wide ${
                          evt.format === 'ONLINE'
                            ? 'bg-[#D8F48C] text-[#0E1E25]'
                            : 'bg-[#87CEEB]/50 text-[#0E1E25]'
                        }`}
                      >
                        {evt.format}
                      </span>
                      <span className="text-xs font-bold text-[#2835D6]">{evt.eventType}</span>
                    </div>

                    <h3 className="font-serif-display text-xl font-bold text-[#0E1E25] leading-snug">
                      {evt.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">{evt.summary}</p>
                  </div>

                  <div className="space-y-4 pt-3 border-t border-slate-100">
                    <div className="space-y-1.5 text-xs text-slate-600">
                      <p className="flex items-center gap-2 font-semibold text-[#0E1E25]">
                        <Calendar className="w-3.5 h-3.5 text-[#2835D6]" />
                        <span>{evt.dateLabel}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#2835D6]" />
                        <span>{evt.timeLabel}</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenCounseling({
                          defaultCountry: evt.targetCountry,
                          source: `Session Booking: ${evt.title}`,
                        })
                      }
                      className="w-full inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] rounded-full transition-colors cursor-pointer"
                    >
                      <span>Reserve Free Slot</span>
                      <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. TWO-COLUMN FEATURE SPLIT: FOR STUDENTS (#87CEEB) & FOR UNIVERSITIES (#F8F8F6) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="group bg-[#87CEEB] rounded-3xl p-8 md:p-10 text-[#0E1E25] flex flex-col justify-between space-y-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
            <div className="space-y-4">
              <GraduationCapVectorIcon className="w-16 h-16" />
              <p className="text-xs font-bold uppercase tracking-wider text-[#0E1E25]/80">
                For Ambitious Students
              </p>
              <h2 className="font-serif-display text-3xl font-bold">
                Personalized Course Matching &amp; Offer Support
              </h2>
              <p className="text-sm sm:text-base text-[#0E1E25]/90 leading-relaxed">
                Explore undergraduate, postgraduate, doctoral, and diploma options across six premier destinations. Receive honest cost breakdowns, SOP feedback, scholarship checks, and complete visa readiness preparation.
              </p>
            </div>
            <div>
              <Link
                to="/course-finder"
                className="inline-flex items-center gap-1.5 px-6 py-3 text-sm font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] rounded-full transition-colors"
              >
                <span>Explore Course Finder</span>
                <ChevronRight className="w-4 h-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="group bg-[#F8F8F6] border border-slate-200 hover:border-[#2835D6]/40 rounded-3xl p-8 md:p-10 text-[#0E1E25] flex flex-col justify-between space-y-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
            <div className="space-y-4">
              <UniversityBuildingVectorIcon className="w-16 h-16" />
              <p className="text-xs font-bold uppercase tracking-wider text-[#2835D6]">
                For University Partners
              </p>
              <h2 className="font-serif-display text-3xl font-bold">
                Ethical Recruitment &amp; Prepared Applicants
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Gradsail Global collaborates with accredited institutions through rigorous pre-screening, document verification, apostille compliance, and language readiness—connecting prepared students with the right academic departments.
              </p>
            </div>
            <div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-6 py-3 text-sm font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] rounded-full transition-colors"
              >
                <span>Connect With Our Team</span>
                <ChevronRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TABBED DESTINATION EXPLORER BY REGION (ALL 6 BLUEPRINT DESTINATIONS) */}
      <section className="py-16 lg:py-22 bg-[#F8F8F6] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold text-[#2835D6] tracking-wider uppercase">
                Where Will You Study?
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0E1E25]">
                Explore Our {destinations.length} Global Study Destinations
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {REGION_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveRegionTab(tab.id)}
                  className={`px-4 py-2 text-xs font-bold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                    activeRegionTab === tab.id
                      ? 'bg-[#2835D6] text-white shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-[#2835D6]'
                  }`}
                >
                  {tab.id === 'all' ? `All ${destinations.length} Destinations` : tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleDestinations.map((dest) => (
              <article
                key={dest.slug}
                className="group bg-white rounded-3xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#2835D6]/45 hover:shadow-xl transition-all duration-300 shadow-2xs"
              >
                <div>
                  <div className="relative overflow-hidden">
                    <DestinationArtwork slug={dest.slug} className="h-44" />
                    <div className="absolute top-3 left-3 transition-transform duration-300 group-hover:scale-105">
                      <CountryFlagBadge
                        country={dest.slug}
                        label={dest.name}
                        size="md"
                        variant="overlay"
                      />
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#2835D6] uppercase tracking-wider">
                        {dest.regionLabel}
                      </span>
                      <span className="text-slate-500">{dest.shortName}</span>
                    </div>
                    <h3 className="font-serif-display text-2xl font-bold text-[#0E1E25] group-hover:text-[#2835D6] transition-colors duration-300">
                      Study in {dest.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{dest.shortDescription}</p>
                    <p className="text-xs text-slate-500 pt-1">
                      <strong className="text-[#0E1E25]">Key Sectors:</strong>{' '}
                      {dest.popularCourses.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    to={`/destinations/${dest.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#2835D6] hover:underline"
                  >
                    <span>Destination Guide</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCounseling({
                        defaultCountry: dest.name === 'Dubai (UAE)' ? 'Dubai / UAE' : dest.name,
                        source: `Destination Explorer: ${dest.name}`,
                      })
                    }
                    className="px-4 py-2 text-xs font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] rounded-full shadow-xs group-hover:shadow-sm transition-all cursor-pointer"
                  >
                    Apply Now &gt;
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SIX CORE SERVICES + DARK #0E1E25 STUDENT ESSENTIALS STRIP */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold text-[#2835D6] tracking-wider uppercase">
              End-to-End Student Support
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0E1E25]">
              Our 6 Core Study Abroad Services
            </h2>
            <p className="text-base text-slate-600">
              Every stage of your degree journey—from profile evaluation and admissions to blocked accounts, apostille verification, language coaching, and arrival housing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="group bg-[#F8F8F6] hover:bg-white rounded-2xl border border-slate-200 hover:border-[#2835D6] p-6 flex flex-col justify-between space-y-4 transition-all"
              >
                <div className="space-y-3">
                  <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-[#D8F48C] text-[#0E1E25]">
                    SERVICE {svc.number}
                  </span>
                  <h3 className="font-serif-display text-xl font-bold text-[#0E1E25] group-hover:text-[#2835D6] transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{svc.blueprintSummary}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2835D6]">
                  <span>View Service Details</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>

          {/* Student Essentials Strip (Light Theme) */}
          <div className="bg-[#F8F8F6] text-[#0E1E25] border border-slate-200 rounded-3xl p-8 lg:p-10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="inline-block text-xs font-bold text-[#2835D6] uppercase tracking-wider">
                  Student Essentials &amp; Pre-Departure Readiness
                </span>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0E1E25]">
                  Financial, Legal, Language &amp; Housing Essentials Under One Roof
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenCounseling({ source: 'Student Essentials Strip CTA' })}
                className="px-5 py-2.5 text-xs font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] rounded-full whitespace-nowrap self-start md:self-auto cursor-pointer"
              >
                Request Essentials Support &gt;
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {STUDENT_ESSENTIALS.map((item) => (
                <Link
                  key={item.id}
                  to={`/services/${item.serviceSlug}`}
                  className="group bg-white hover:border-[#2835D6] border border-slate-200 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 shadow-2xs"
                >
                  <div className="space-y-3">
                    <StudentEssentialVectorIcon id={item.id} className="w-11 h-11" />
                    <h4 className="text-base font-bold text-[#0E1E25] group-hover:text-[#2835D6] transition-colors">{item.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2835D6]">
                    <span>{item.ctaLabel}</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. 4-STEP STUDENT JOURNEY + ABOUT SPLIT WITH COUNSELING ILLUSTRATION */}
      <section className="py-16 lg:py-22 bg-[#F8F8F6] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold text-[#2835D6] uppercase tracking-wider">
                Structured Roadmap
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0E1E25]">
                Your 4-Step Study Abroad Journey
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {JOURNEY_STEPS.map((step) => (
                <div
                  key={step.step}
                  className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-[#D8F48C] text-[#0E1E25]">
                      STEP {step.step}
                    </span>
                    <h3 className="font-serif-display text-xl font-bold text-[#0E1E25]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                  </div>
                  <p className="text-xs font-semibold text-[#2835D6] pt-3 border-t border-slate-100">
                    {step.deliverable}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6">
              <CounselingSessionIllustration />
            </div>
            <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-8 md:p-10 flex flex-col justify-center space-y-5">
              <span className="text-xs font-bold text-[#2835D6] uppercase tracking-wider">
                About Gradsail Global
              </span>
              <h2 className="font-serif-display text-3xl font-bold text-[#0E1E25]">
                Honest Guidance Without Hidden Costs
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                At Gradsail Global, our mission is to simplify study abroad journeys by providing verified university partnerships, transparent fee structures, and expert guidance without hidden costs.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2835D6] shrink-0 mt-1" />
                  <span>Zero hidden advisory fees—all statutory and university charges explained upfront.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2835D6] shrink-0 mt-1" />
                  <span>Direct preparation for IELTS Academic, PTE Academic, and German A1–B2 modules.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2835D6] shrink-0 mt-1" />
                  <span>Realistic admission and visa readiness guidance built on official embassy checklists.</span>
                </li>
              </ul>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 px-6 py-3 text-xs font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] rounded-full transition-colors"
                >
                  <span>Read Our Philosophy</span>
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                </Link>
                <button
                  type="button"
                  onClick={() => onOpenCounseling({ source: 'About Section CTA' })}
                  className="inline-flex items-center gap-1.5 px-6 py-3 text-xs font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] rounded-full transition-colors cursor-pointer"
                >
                  <span>Book Free Consultation</span>
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ADVISOR SPOTLIGHT (WHITE LIGHT CARD) + INTERACTIVE ADVISORY EXPERIENCE SLIDER */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-white border border-slate-200 shadow-sm text-[#0E1E25] rounded-3xl p-8 md:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#D8F48C] text-[#0E1E25] uppercase tracking-wider">
                Advisor Spotlight
              </span>
              <h2 className="font-serif-display text-3xl font-bold leading-snug text-[#0E1E25]">
                Talk Directly With a Dedicated Destination Counselor
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Whether you are evaluating German public tuition-free programs, UK 1-year Master’s tracks, Australian Go8 degrees, French Grandes Écoles, South Korea STEM tracks, or Dubai branch campuses, get straightforward 1-on-1 clarity.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenCounseling({ source: 'Advisor Spotlight CTA' })}
                className="inline-flex items-center gap-1.5 px-6 py-3.5 text-sm font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] rounded-full transition-colors cursor-pointer"
              >
                <span>Speak With an Advisor</span>
                <ChevronRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F8F8F6] border border-slate-200 rounded-3xl p-8 md:p-10 flex flex-col justify-between space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-1" aria-label="Five-star advisory commitment">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="w-4 h-4 text-[#E31B23] fill-[#E31B23]"
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-2 text-xs font-bold text-[#0E1E25]">
                  Student-First Advisory Standard
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous advisory standard"
                  onClick={() =>
                    setPillarIndex((prev) =>
                      prev === 0 ? ADVISORY_PILLARS.length - 1 : prev - 1
                    )
                  }
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:border-[#2835D6] flex items-center justify-center text-[#0E1E25] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next advisory standard"
                  onClick={() =>
                    setPillarIndex((prev) => (prev + 1) % ADVISORY_PILLARS.length)
                  }
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:border-[#2835D6] flex items-center justify-center text-[#0E1E25] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-bold text-[#2835D6] tracking-wider uppercase">
                {activePillar.badge}
              </span>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0E1E25]">
                {activePillar.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activePillar.description}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-bold text-[#0E1E25]">{activePillar.highlight}</span>
              <div className="flex items-center gap-1.5">
                {ADVISORY_PILLARS.map((pillar, idx) => (
                  <button
                    key={pillar.badge}
                    type="button"
                    aria-label={`View advisory pillar ${idx + 1}`}
                    onClick={() => setPillarIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      pillarIndex === idx ? 'w-6 bg-[#2835D6]' : 'w-2 bg-slate-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. REPRESENTATIVE UNIVERSITY CATEGORIES MARQUEE (LIGHT WHITE) */}
      <section className="py-10 bg-white text-[#0E1E25] overflow-hidden border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 flex items-center justify-between">
          <p className="text-xs font-bold text-[#2835D6] tracking-wider uppercase">
            Global Academic Institutions &amp; University Categories
          </p>
          <span className="text-xs text-slate-500">Verified Pathway Guidance</span>
        </div>

        <div className="relative overflow-hidden">
          <div className="animate-gs-marquee gap-4 py-1">
            {[...UNIVERSITY_CATEGORY_MARQUEE, ...UNIVERSITY_CATEGORY_MARQUEE].map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className="shrink-0 bg-[#F8F8F6] border border-slate-200 rounded-full px-5 py-2.5 flex items-center gap-2.5"
              >
                <CountryFlag
                  country={item.region}
                  className="w-5 h-3.5 rounded-[3px] shrink-0 ring-1 ring-black/10"
                />
                <span className="text-sm font-bold text-[#0E1E25] whitespace-nowrap">{item.label}</span>
                <span className="text-xs font-semibold text-[#2835D6] whitespace-nowrap">· {item.region}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. INTERACTIVE SCHOLARSHIP DESK FILTER */}
      <section className="py-16 lg:py-22 bg-[#F8F8F6] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold text-[#2835D6] tracking-wider uppercase">
                Scholarship Discovery Desk
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0E1E25]">
                Explore Merit, Need-Based &amp; Fee Waiver Pathways
              </h2>
            </div>
            <Link
              to="/scholarships"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2835D6] hover:underline"
            >
              <span>Open Full Scholarship Desk</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="sch-cat" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
                  Funding Type
                </label>
                <select
                  id="sch-cat"
                  value={scholarshipCategory}
                  onChange={(e) => setScholarshipCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-[#F8F8F6] outline-none"
                >
                  <option value="All">All Funding Types</option>
                  <option value="Merit-Based">Merit-Based</option>
                  <option value="Need-Based">Need-Based</option>
                  <option value="Institutional Fee Waiver">Institutional Fee Waiver</option>
                  <option value="Public / Government">Public / Government</option>
                </select>
              </div>

              <div>
                <label htmlFor="sch-deg" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
                  Degree Level
                </label>
                <select
                  id="sch-deg"
                  value={scholarshipDegree}
                  onChange={(e) => setScholarshipDegree(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-[#F8F8F6] outline-none"
                >
                  <option value="All">All Degree Levels</option>
                  <option value="Bachelor's">Bachelor&apos;s</option>
                  <option value="Master's">Master&apos;s</option>
                  <option value="Doctoral / PhD">Doctoral / PhD</option>
                </select>
              </div>

              <div>
                <label htmlFor="sch-cnt" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
                  Country
                </label>
                <select
                  id="sch-cnt"
                  value={scholarshipCountry}
                  onChange={(e) => setScholarshipCountry(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-[#F8F8F6] outline-none"
                >
                  {scholarshipCountries.map((c) => (
                    <option key={c} value={c}>
                      {c === 'All' ? `All ${destinations.length} Countries` : c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredScholarships.slice(0, 6).map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full font-bold bg-[#D8F48C] text-[#0E1E25]">
                      {item.fundingCategory}
                    </span>
                    <CountryFlagBadge
                      country={item.country}
                      label={item.country}
                      size="sm"
                      variant="light"
                    />
                  </div>
                  <h3 className="font-serif-display text-lg font-bold text-[#0E1E25]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.fundingTypeSummary}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-500">
                    {item.degreeLevel}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCounseling({
                        defaultCountry:
                          item.country === 'Multi-Country'
                            ? ''
                            : item.country === 'Dubai (UAE)'
                              ? 'Dubai / UAE'
                              : item.country,
                        source: `Scholarship Card: ${item.title}`,
                      })
                    }
                    className="text-xs font-bold text-[#E31B23] hover:underline cursor-pointer"
                  >
                    Check Eligibility &gt;
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. STUDY GUIDES GRID & ADVISORY BRIEFINGS */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Study Guides Grid */}
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#2835D6] tracking-wider uppercase">
                  Resource Hub
                </p>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0E1E25]">
                  Essential Study Guides &amp; Checklists
                </h2>
              </div>
              <Link
                to="/resources"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2835D6] hover:underline"
              >
                <span>Browse All Study Guides</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {resources.slice(0, 4).map((res) => (
                <article
                  key={res.id}
                  className="group bg-[#F8F8F6] hover:bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between space-y-4 hover:-translate-y-1 hover:border-[#2835D6]/50 hover:shadow-lg transition-all duration-300"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <ResourceGuideVectorBadge category={res.category} className="w-9 h-9" />
                      <span className="text-[11px] font-semibold text-slate-500">
                        {res.readTime}
                      </span>
                    </div>
                    <p className="text-[11px] font-bold text-[#2835D6] uppercase tracking-wider">
                      {res.category}
                    </p>
                    <h3 className="font-serif-display text-base font-bold text-[#0E1E25] leading-snug">
                      {res.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {res.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                    <Link
                      to={`/resources?guide=${res.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0E1E25] hover:text-[#2835D6]"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read Guide</span>
                    </Link>
                    {res.downloadUrl && isSafeExternalOrRelativeUrl(res.downloadUrl) && (
                      <a
                        href={res.downloadUrl}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#2835D6] hover:underline"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Advisory Briefings Grid */}
          <div className="space-y-6 pt-6 border-t border-slate-200">
            <div className="space-y-1">
              <p className="text-xs font-bold text-[#2835D6] tracking-wider uppercase">
                Advisory Briefings
              </p>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0E1E25]">
                Key Planning Notes for 2027 Intakes
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ADVISORY_UPDATES.map((upd) => (
                <article
                  key={upd.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#87CEEB]/35 text-[#0E1E25]">
                      {upd.tag}
                    </span>
                    <h3 className="font-serif-display text-lg font-bold text-[#0E1E25]">
                      {upd.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {upd.excerpt}
                    </p>
                  </div>
                  <Link
                    to={upd.link}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#2835D6] hover:underline"
                  >
                    <span>{upd.ctaLabel}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. FREE ELIGIBILITY ASSESSMENT (LIGHT SURFACE) + 8-PILLAR WHY CHOOSE GRADSAIL */}
      <section
        id="eligibility-assessment"
        className="py-16 lg:py-24 bg-[#F8F8F6] text-[#0E1E25] border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#D8F48C] text-[#0E1E25] uppercase tracking-wider">
              Free Eligibility Assessment
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0E1E25]">
              Evaluate Your Study Abroad Profile Today
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Share your current qualification, target destination, intended subject, and intake preference to receive a tailored shortlist and next-step checklist from Gradsail Global.
            </p>
          </div>

          <EligibilityForm />

          {/* 8-Pillar Why Choose Gradsail Global */}
          <div className="pt-8 border-t border-slate-200 space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#2835D6] tracking-wider uppercase">
                Why Choose Gradsail Global
              </p>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0E1E25]">
                Eight Pillars of Student-Centric Overseas Advisory
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.number}
                  className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2.5 shadow-2xs"
                >
                  <span className="font-mono text-xs font-bold text-[#2835D6]">
                    {item.number}
                  </span>
                  <h4 className="text-base font-bold text-[#0E1E25]">{item.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. SIGNATURE #D8F48C LIME CTA BANNER */}
      <section className="py-16 bg-[#D8F48C] text-[#0E1E25]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0E1E25]/80">
            Ready to Sail Towards Your Global Degree?
          </p>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-bold tracking-tight">
            Start Your Global University Journey With Honest Guidance
          </h2>
          <p className="text-sm sm:text-base text-[#0E1E25]/85 max-w-2xl mx-auto">
            Book a free 1-on-1 counseling consultation or browse pathways across the UK, Australia, Germany, Dubai (UAE), France, and South Korea.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onOpenCounseling({ source: 'Bottom Lime Banner CTA' })}
              className="inline-flex items-center gap-1.5 px-7 py-3.5 text-sm font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] rounded-full shadow-md transition-colors cursor-pointer"
            >
              <span>Book Free Consultation</span>
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>
            <Link
              to="/course-finder"
              className="inline-flex items-center gap-1.5 px-7 py-3.5 text-sm font-bold text-[#0E1E25] bg-white hover:bg-[#F8F8F6] rounded-full border border-[#0E1E25]/15 transition-colors"
            >
              <span>Open Course Finder</span>
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
