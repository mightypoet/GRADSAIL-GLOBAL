import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, RotateCcw, ArrowRight, Bookmark, Check } from 'lucide-react';
import { type CoursePathwayItem } from '../data/siteContent';
import { useSiteData } from '../context/SiteDataContext';
import { DestinationArtwork } from '../components/VisualArtwork';
import { CountryFlag, CountryFlagBadge } from '../components/CountryFlagBadge';
import { PageSEO } from '../components/PageSEO';

interface CourseFinderPageProps {
  onOpenCounseling: (options?: {
    defaultCountry?: string;
    defaultLevel?: string;
    defaultSubject?: string;
    source?: string;
  }) => void;
}

const COUNTRY_FILTERS = [
  'All',
  'United Kingdom',
  'Australia',
  'Germany',
  'Dubai (UAE)',
  'France',
  'South Korea',
];

const LEVEL_FILTERS = [
  'All',
  'Undergraduate',
  'Postgraduate',
  'Doctoral / PhD',
  'Diploma / Foundation',
];

const SUBJECT_FILTERS = [
  'All',
  'STEM',
  'Business & Management',
  'Finance & FinTech',
  'Data Science & AI',
  'IT & Technology',
  'Cybersecurity & Cloud',
  'Engineering',
  'Mechanical Engineering',
  'Robotics & Automation',
  'Renewable Energy & Sustainability',
  'Construction & Infrastructure',
  'Supply Chain & Logistics',
  'Healthcare',
  'Biotechnology',
  'Law',
  'Digital Marketing & Media',
  'Hospitality',
  'Culinary Arts',
  'Luxury Management',
  'Fashion & Arts',
  'Game Design & Cultural Content',
  'K-Beauty / Cosmetic Science',
  'Korean Studies & Arts',
];

export const CourseFinderPage: React.FC<CourseFinderPageProps> = ({ onOpenCounseling }) => {
  const { cms } = useSiteData();
  const courses = cms.courses;

  const countryFilters = [
    'All',
    ...Array.from(
      new Set([
        ...COUNTRY_FILTERS.slice(1),
        ...cms.destinations.map((d) => d.name),
        ...courses.map((c) => c.country),
      ])
    ),
  ];

  const subjectFilters = [
    'All',
    ...Array.from(
      new Set([
        ...SUBJECT_FILTERS.slice(1),
        ...courses.map((c) => c.subjectCategory).filter(Boolean),
      ])
    ),
  ];

  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCountry, setSelectedCountry] = useState(searchParams.get('country') || 'All');
  const [selectedLevel, setSelectedLevel] = useState(searchParams.get('level') || 'All');
  const [selectedSubject, setSelectedSubject] = useState(searchParams.get('subject') || 'All');
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);

  useEffect(() => {
    const qParam = searchParams.get('q');
    const cParam = searchParams.get('country');
    const lParam = searchParams.get('level');
    if (qParam !== null) setQuery(qParam);
    if (cParam && countryFilters.includes(cParam)) setSelectedCountry(cParam);
    if (lParam && LEVEL_FILTERS.includes(lParam)) setSelectedLevel(lParam);
  }, [searchParams]);

  const updateFiltersInUrl = (nextCountry: string, nextLevel: string, nextQuery: string) => {
    const params: Record<string, string> = {};
    if (nextCountry && nextCountry !== 'All') params.country = nextCountry;
    if (nextLevel && nextLevel !== 'All') params.level = nextLevel;
    if (nextQuery.trim()) params.q = nextQuery.trim();
    setSearchParams(params, { replace: true });
  };

  const handleReset = () => {
    setQuery('');
    setSelectedCountry('All');
    setSelectedLevel('All');
    setSelectedSubject('All');
    setSearchParams({}, { replace: true });
  };

  const toggleShortlist = (id: string) => {
    setShortlistedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredCourses = courses.filter((course) => {
    const matchCountry = selectedCountry === 'All' || course.country === selectedCountry;
    const matchLevel = selectedLevel === 'All' || course.degreeLevel === selectedLevel;
    const matchSubject = selectedSubject === 'All' || course.subjectCategory === selectedSubject;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      course.title.toLowerCase().includes(q) ||
      course.subjectCategory.toLowerCase().includes(q) ||
      course.country.toLowerCase().includes(q) ||
      course.universityContext.toLowerCase().includes(q) ||
      course.description.toLowerCase().includes(q) ||
      (course.tuitionFee || '').toLowerCase().includes(q) ||
      (course.eligibilityCriteria || '').toLowerCase().includes(q);
    return matchCountry && matchLevel && matchSubject && matchQuery;
  });

  const handleBookForCourse = (course: CoursePathwayItem) => {
    onOpenCounseling({
      defaultCountry: course.country === 'Dubai (UAE)' ? 'Dubai / UAE' : course.country,
      defaultLevel: course.degreeLevel,
      defaultSubject: course.title,
      source: `Course Finder: ${course.title} (${course.country})`,
    });
  };

  const handleBookShortlist = () => {
    const picked = courses.filter((c) => shortlistedIds.includes(c.id));
    if (picked.length === 0) return;
    const first = picked[0];
    onOpenCounseling({
      defaultCountry: first.country === 'Dubai (UAE)' ? 'Dubai / UAE' : first.country,
      defaultLevel: first.degreeLevel,
      defaultSubject: picked.map((p) => `${p.title} (${p.country})`).join(' | '),
      source: `Course Finder Shortlist (${picked.length} pathways)`,
    });
  };

  return (
    <div>
      <PageSEO
        title="Course & Pathway Finder — Explore Global Degree Categories"
        description="Search and filter popular study abroad course pathways across the UK, Australia, Germany, Dubai (UAE), France, and South Korea with Gradsail Global."
      />

      {/* Header Banner */}
      <section className="bg-white text-[#0E1E25] py-14 lg:py-18 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold text-[#2835D6] tracking-wider">
              GRADSAIL GLOBAL COURSE &amp; PATHWAY FINDER
            </p>
            <h1 className="font-serif-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0E1E25]">
              Find Your Global Degree Pathway
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Filter academic tracks across our six study destinations by degree level, subject area, and university category—then shortlist pathways for 1-on-1 counseling.
            </p>
          </div>
        </div>
      </section>

      {/* Main Search & Filter Workspace */}
      <section className="py-12 lg:py-16 bg-slate-50 min-h-[65vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Controls Panel */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-6">
                <label htmlFor="cf-search" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Search Subject, Course, or University Type
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="cf-search"
                    type="text"
                    value={query}
                    onChange={(e) => {
                      const val = e.target.value;
                      setQuery(val);
                      updateFiltersInUrl(selectedCountry, selectedLevel, val);
                    }}
                    placeholder="e.g., Data Science, Law, Mechanical Engineering, Luxury Management, KAIST..."
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-300 outline-none focus:border-sky-600"
                  />
                </div>
              </div>

              <div className="md:col-span-3">
                <label htmlFor="cf-level" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Study Level
                </label>
                <select
                  id="cf-level"
                  value={selectedLevel}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedLevel(val);
                    updateFiltersInUrl(selectedCountry, val, query);
                  }}
                  className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white outline-none focus:border-sky-600"
                >
                  {LEVEL_FILTERS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl === 'All' ? 'All Study Levels' : lvl}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3">
                <label htmlFor="cf-subject" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Subject Category
                </label>
                <select
                  id="cf-subject"
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white outline-none focus:border-sky-600"
                >
                  {subjectFilters.map((subj) => (
                    <option key={subj} value={subj}>
                      {subj === 'All' ? 'All Subject Areas' : subj}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Destination Filter Tabs */}
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <p className="text-xs font-semibold text-slate-700">Filter by Study Destination</p>
              <div className="flex flex-wrap items-center gap-1.5">
                {countryFilters.map((country) => (
                  <button
                    key={country}
                    type="button"
                    onClick={() => {
                      setSelectedCountry(country);
                      updateFiltersInUrl(country, selectedLevel, query);
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedCountry === country
                        ? 'bg-[#2835D6] text-white shadow-2xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {country !== 'All' && (
                      <CountryFlag
                        country={country}
                        className="w-4 h-3 rounded-[2px] shrink-0 ring-1 ring-black/10"
                      />
                    )}
                    <span>{country === 'All' ? 'All Destinations' : country}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Active Summary Bar */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
              <span className="tabular-nums font-medium">
                Showing {filteredCourses.length} of {courses.length} academic pathways
              </span>
              <div className="flex items-center gap-4">
                {shortlistedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={handleBookShortlist}
                    className="inline-flex items-center gap-1.5 px-4 py-2 font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] rounded-full cursor-pointer"
                  >
                    <span>Book Counseling for {shortlistedIds.length} Shortlisted</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
                {(query || selectedCountry !== 'All' || selectedLevel !== 'All' || selectedSubject !== 'All') && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#2835D6] hover:underline cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Filters</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Results Grid */}
          {filteredCourses.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-4">
              <h2 className="font-serif-display text-2xl font-bold text-[#0E1E25]">
                No Matching Course Pathways Found
              </h2>
              <p className="text-sm text-slate-600 max-w-lg mx-auto">
                We shortlist customized university options beyond the core categories shown here. Reset your filters or speak with an advisor for tailored course matching.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full cursor-pointer"
                >
                  Reset All Filters
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenCounseling({
                      defaultCountry: selectedCountry !== 'All' ? selectedCountry : undefined,
                      defaultLevel: selectedLevel !== 'All' ? selectedLevel : undefined,
                      defaultSubject: query || undefined,
                      source: 'Course Finder Custom Inquiry',
                    })
                  }
                  className="px-5 py-2.5 text-xs font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] rounded-full cursor-pointer"
                >
                  Request Custom Shortlist &gt;
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => {
                const isShortlisted = shortlistedIds.includes(course.id);
                return (
                  <article
                    key={course.id}
                    className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:-translate-y-1 hover:border-[#2835D6]/45 hover:shadow-lg transition-all duration-300"
                  >
                    <div>
                      <div className="relative overflow-hidden">
                        <DestinationArtwork slug={course.countrySlug} className="h-32" />
                        <div className="absolute top-2.5 left-2.5 transition-transform duration-300 group-hover:scale-105">
                          <CountryFlagBadge
                            country={course.countrySlug}
                            label={course.country}
                            size="sm"
                            variant="overlay"
                          />
                        </div>
                      </div>
                      <div className="p-6 space-y-3">
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span className="font-bold text-[#2835D6]">{course.subjectCategory}</span>
                          <span>{course.degreeLevel} · {course.duration}</span>
                        </div>

                        <h2 className="font-serif-display text-lg font-bold text-[#0E1E25] leading-snug">
                          {course.title}
                        </h2>

                        <p className="text-xs text-slate-600 leading-relaxed">
                          {course.description}
                        </p>

                        <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                          <p>
                            <strong className="text-slate-900">University Focus:</strong>{' '}
                            {course.universityContext}
                          </p>
                          <p>
                            <strong className="text-slate-900">Language Prep:</strong>{' '}
                            {course.languageRequirement}
                          </p>
                          <p>
                            <strong className="text-slate-900">Intakes:</strong>{' '}
                            {course.intakeOptions}
                          </p>
                          {course.tuitionFee && (
                            <p>
                              <strong className="text-slate-900">Indicative Tuition:</strong>{' '}
                              {course.tuitionFee}
                            </p>
                          )}
                          {course.eligibilityCriteria && (
                            <p>
                              <strong className="text-slate-900">Eligibility:</strong>{' '}
                              {course.eligibilityCriteria}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-2.5">
                      <button
                        type="button"
                        onClick={() => toggleShortlist(course.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-full border transition-colors cursor-pointer ${
                          isShortlisted
                            ? 'bg-[#D8F48C]/40 border-[#0E1E25]/30 text-[#0E1E25]'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {isShortlisted ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Shortlisted</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-3.5 h-3.5" />
                            <span>Save</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleBookForCourse(course)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] rounded-full transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Shortlist &amp; Book</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Destination Guides Cross-Link */}
          <div className="bg-white text-[#0E1E25] border border-slate-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xs">
            <div className="space-y-1">
              <p className="text-xs font-bold text-[#2835D6] tracking-wider">TRANSPARENT COURSE MATCHING</p>
              <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#0E1E25]">
                Need exact university eligibility and ECTS credit matching?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Our advisors verify course prerequisites against your transcripts at zero hidden cost.
              </p>
            </div>
            <Link
              to="/#eligibility-assessment"
              className="px-6 py-3 text-xs font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] rounded-full whitespace-nowrap shrink-0 transition-colors"
            >
              Check Your Eligibility &gt;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
