import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle, RotateCcw, ChevronRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';
import { useSiteData } from '../context/SiteDataContext';
import { CountryFlag } from './CountryFlagBadge';

export const EligibilityForm: React.FC = () => {
  const { cms } = useSiteData();
  const countriesList = Array.from(
    new Set([
      ...cms.destinations.map((d) => (d.name === 'Dubai (UAE)' ? 'Dubai / UAE' : d.name)),
      ...SITE_CONFIG.countriesList,
    ])
  );
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [preferredCountry, setPreferredCountry] = useState('');
  const [currentQualification, setCurrentQualification] = useState('');
  const [intendedDegreeLevel, setIntendedDegreeLevel] = useState('');
  const [preferredIntake, setPreferredIntake] = useState('');
  const [intendedCourse, setIntendedCourse] = useState('');
  const [approximateBudget, setApproximateBudget] = useState('');
  const [englishTestStatus, setEnglishTestStatus] = useState('');
  const [additionalQuestions, setAdditionalQuestions] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    submittedAt: string;
    summary: {
      studentName: string;
      preferredCountry: string;
      intendedDegreeLevel: string;
      preferredIntake: string;
      intendedCourse: string;
    };
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[+\d][\d\s\-()]{6,20}$/.test(phone.trim())) {
      setError('Please enter a valid phone number (e.g., +91 98765 43210).');
      return;
    }
    if (whatsapp.trim() && !/^[+\d][\d\s\-()]{6,20}$/.test(whatsapp.trim())) {
      setError('Please enter a valid WhatsApp number or leave the optional field blank.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!preferredCountry) {
      setError('Please select your preferred study country.');
      return;
    }
    if (!currentQualification) {
      setError('Please select your current qualification.');
      return;
    }
    if (!intendedDegreeLevel) {
      setError('Please select your intended degree level.');
      return;
    }
    if (!preferredIntake) {
      setError('Please select your preferred intake.');
      return;
    }
    if (intendedCourse.trim().length < 2) {
      setError('Please specify your intended course or subject area.');
      return;
    }
    if (!privacyConsent) {
      setError('Please accept the privacy consent before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/eligibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          whatsapp: whatsapp.trim(),
          email: email.trim(),
          preferredCountry,
          currentQualification,
          intendedDegreeLevel,
          preferredIntake,
          intendedCourse: intendedCourse.trim(),
          approximateBudget,
          englishTestStatus,
          additionalQuestions: additionalQuestions.trim(),
          privacyConsent,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Submission failed. Please check your inputs.');
      }
      setConfirmation(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit your assessment right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setConfirmation(null);
    setFullName('');
    setPhone('');
    setWhatsapp('');
    setEmail('');
    setPreferredCountry('');
    setCurrentQualification('');
    setIntendedDegreeLevel('');
    setPreferredIntake('');
    setIntendedCourse('');
    setApproximateBudget('');
    setEnglishTestStatus('');
    setAdditionalQuestions('');
    setPrivacyConsent(false);
    setError(null);
  };

  if (confirmation) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 md:p-10 space-y-6 text-[#0E1E25]">
        <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#D8F48C]/35 border border-[#0E1E25]/15">
          <CheckCircle2 className="w-7 h-7 text-[#2835D6] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-xs font-bold text-[#2835D6] tracking-wider uppercase">
              Eligibility Assessment Recorded
            </p>
            <h3 className="font-serif-display text-2xl font-bold text-[#0E1E25]">
              Thank You, {confirmation.summary.studentName}
            </h3>
            <p className="text-sm text-slate-700">
              Your study abroad profile for <span className="font-bold">{confirmation.summary.preferredCountry}</span> ({confirmation.summary.intendedDegreeLevel} in {confirmation.summary.intendedCourse}) has been registered with our advisory desk.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#F8F8F6] border border-slate-200 text-xs">
          <div>
            <span className="text-slate-500 block">Reference ID</span>
            <span className="font-mono font-bold text-[#0E1E25] mt-0.5 block">
              {confirmation.referenceId}
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Preferred Destination</span>
            <span className="inline-flex items-center gap-1.5 font-bold text-[#2835D6] mt-0.5">
              <CountryFlag country={confirmation.summary.preferredCountry} className="w-4 h-3 rounded-[2px] shrink-0 ring-1 ring-black/10" />
              <span>{confirmation.summary.preferredCountry}</span>
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Target Degree &amp; Subject</span>
            <span className="font-bold text-[#0E1E25] mt-0.5 block">
              {confirmation.summary.intendedDegreeLevel} · {confirmation.summary.intendedCourse}
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Target Intake</span>
            <span className="font-bold text-[#0E1E25] mt-0.5 block">
              {confirmation.summary.preferredIntake}
            </span>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-[#0E1E25] bg-[#F8F8F6] hover:bg-slate-200 rounded-full border border-slate-300 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Submit Another Assessment</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 md:p-10 space-y-6 text-[#0E1E25]"
    >
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-sm font-medium"
        >
          <AlertCircle className="w-5 h-5 text-[#E31B23] shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Row 1: Contact Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div>
          <label htmlFor="elig-fullName" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
            Full Name <span className="text-[#E31B23]">*</span>
          </label>
          <input
            id="elig-fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
          />
        </div>

        <div>
          <label htmlFor="elig-phone" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
            Phone Number <span className="text-[#E31B23]">*</span>
          </label>
          <input
            id="elig-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
          />
        </div>

        <div>
          <label htmlFor="elig-whatsapp" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
            WhatsApp Number <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <input
            id="elig-whatsapp"
            type="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
          />
        </div>

        <div>
          <label htmlFor="elig-email" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
            Email Address <span className="text-[#E31B23]">*</span>
          </label>
          <input
            id="elig-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
          />
        </div>
      </div>

      {/* Row 2: Preferred Country Interactive Selector */}
      <div className="space-y-2">
        <span className="block text-xs font-bold text-[#0E1E25]">
          Preferred Study Destination <span className="text-[#E31B23]">*</span>
        </span>
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Select your preferred study destination country"
        >
          {countriesList.map((country) => {
            const active = preferredCountry === country;
            return (
              <button
                key={country}
                type="button"
                onClick={() => setPreferredCountry(country)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold rounded-full border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#2835D6] text-white border-[#2835D6] shadow-xs'
                    : 'bg-[#F8F8F6] text-slate-700 border-slate-200 hover:border-[#2835D6] hover:text-[#2835D6]'
                }`}
              >
                <CountryFlag
                  country={country}
                  className="w-4 h-3 rounded-[2px] shrink-0 ring-1 ring-black/10"
                />
                <span>{country}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 3: Academic & Intake Preferences */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label htmlFor="elig-qualification" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
            Current Qualification <span className="text-[#E31B23]">*</span>
          </label>
          <select
            id="elig-qualification"
            required
            value={currentQualification}
            onChange={(e) => setCurrentQualification(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
          >
            <option value="">High School / Bachelor&apos;s / Master&apos;s</option>
            {SITE_CONFIG.qualifications.map((q) => (
              <option key={q} value={q}>
                {q}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="elig-degree" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
            Intended Degree Level <span className="text-[#E31B23]">*</span>
          </label>
          <select
            id="elig-degree"
            required
            value={intendedDegreeLevel}
            onChange={(e) => setIntendedDegreeLevel(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
          >
            <option value="">Select Target Degree</option>
            {SITE_CONFIG.degreeLevels.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="elig-intake" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
            Preferred Intake <span className="text-[#E31B23]">*</span>
          </label>
          <select
            id="elig-intake"
            required
            value={preferredIntake}
            onChange={(e) => setPreferredIntake(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
          >
            <option value="">Spring 2027 / Fall 2027</option>
            {SITE_CONFIG.intakes.map((intake) => (
              <option key={intake} value={intake}>
                {intake}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 4: Course, Budget, English Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label htmlFor="elig-course" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
            Intended Course or Subject <span className="text-[#E31B23]">*</span>
          </label>
          <input
            id="elig-course"
            type="text"
            required
            value={intendedCourse}
            onChange={(e) => setIntendedCourse(e.target.value)}
            placeholder="e.g., Data Science, Mechanical Eng, Law"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
          />
        </div>

        <div>
          <label htmlFor="elig-budget" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
            Approximate Annual Budget <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <select
            id="elig-budget"
            value={approximateBudget}
            onChange={(e) => setApproximateBudget(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
          >
            <option value="">Select Approximate Range</option>
            <option value="Public / State-Subsidized Track (Plus Blocked Account)">
              Public / State-Subsidized Track (Plus Living Costs)
            </option>
            <option value="Up to USD 15,000 / year">Up to USD 15,000 / year</option>
            <option value="USD 15,000 – USD 30,000 / year">USD 15,000 – USD 30,000 / year</option>
            <option value="USD 30,000+ / year">USD 30,000+ / year</option>
            <option value="Need Guidance / Education Loan">Need Guidance / Planning Education Loan</option>
          </select>
        </div>

        <div>
          <label htmlFor="elig-english" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
            Language / Test Status <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <select
            id="elig-english"
            value={englishTestStatus}
            onChange={(e) => setEnglishTestStatus(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
          >
            <option value="">Select Test Status</option>
            <option value="IELTS / PTE Completed">IELTS / PTE Score Available</option>
            <option value="Preparing for IELTS / PTE">Currently Preparing for IELTS / PTE</option>
            <option value="Need IELTS / PTE / German Coaching">Need IELTS / PTE / German Coaching</option>
            <option value="Not Started Yet">Not Started Yet</option>
          </select>
        </div>
      </div>

      {/* Row 5: Additional Questions */}
      <div>
        <label htmlFor="elig-questions" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
          Additional Questions or Specific Goals <span className="text-slate-400 font-normal">(Optional)</span>
        </label>
        <textarea
          id="elig-questions"
          rows={2}
          value={additionalQuestions}
          onChange={(e) => setAdditionalQuestions(e.target.value)}
          placeholder="Tell us about your academic scores, preferred universities, scholarship questions, or German language interest..."
          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
        />
      </div>

      {/* Row 6: Privacy Consent & Vibrant Red Pill Submit CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-slate-100">
        <div className="flex items-start gap-2.5 max-w-xl">
          <input
            id="elig-consent"
            type="checkbox"
            checked={privacyConsent}
            onChange={(e) => setPrivacyConsent(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-slate-300 text-[#2835D6] focus:ring-[#2835D6]"
          />
          <label htmlFor="elig-consent" className="text-xs text-slate-600 leading-relaxed">
            I agree to share my academic and contact details with Gradsail Global for study abroad eligibility evaluation in accordance with the{' '}
            <Link to="/privacy-policy" className="text-[#2835D6] font-semibold underline">
              Privacy Policy
            </Link>
            .
          </label>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-1.5 px-7 py-3.5 text-sm font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] disabled:opacity-60 rounded-full shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{submitting ? 'Evaluating Profile...' : 'Capture My Eligibility'}</span>
          <ChevronRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
};
