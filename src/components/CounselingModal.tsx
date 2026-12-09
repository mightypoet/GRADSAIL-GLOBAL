import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, CheckCircle2, AlertCircle, ChevronRight } from 'lucide-react';
import { SITE_CONFIG, COUNTRY_DIAL_CODES } from '../data/siteContent';
import { useSiteData } from '../context/SiteDataContext';
import { CountryFlag } from './CountryFlagBadge';

interface CounselingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCountry?: string;
  defaultLevel?: string;
  defaultSubject?: string;
  sourcePage?: string;
}

export const CounselingModal: React.FC<CounselingModalProps> = ({
  isOpen,
  onClose,
  defaultCountry = '',
  defaultLevel = '',
  defaultSubject = '',
  sourcePage = 'Site-Wide Counseling Drawer',
}) => {
  const { cms } = useSiteData();
  const countriesList = Array.from(
    new Set([
      ...cms.destinations.map((d) => (d.name === 'Dubai (UAE)' ? 'Dubai / UAE' : d.name)),
      ...SITE_CONFIG.countriesList,
    ])
  );
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [targetCountry, setTargetCountry] = useState(defaultCountry);
  const [additionalCountries, setAdditionalCountries] = useState<string[]>([]);
  const [preferredIntake, setPreferredIntake] = useState('');
  const [studyLevel, setStudyLevel] = useState(defaultLevel);
  const [preferredSubject, setPreferredSubject] = useState(defaultSubject);
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<{
    referenceId: string;
    submittedAt: string;
    fullName: string;
    targetCountry: string;
  } | null>(null);

  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (defaultCountry) setTargetCountry(defaultCountry);
  }, [defaultCountry]);

  useEffect(() => {
    if (defaultLevel) setStudyLevel(defaultLevel);
  }, [defaultLevel]);

  useEffect(() => {
    if (defaultSubject) setPreferredSubject(defaultSubject);
  }, [defaultSubject]);

  useEffect(() => {
    if (isOpen) {
      setErrorMessage(null);
      setTimeout(() => {
        firstInputRef.current?.focus();
      }, 60);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleAdditionalCountry = (country: string) => {
    setAdditionalCountries((prev) =>
      prev.includes(country) ? prev.filter((c) => c !== country) : [...prev, country]
    );
  };

  const validateAndSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (firstName.trim().length < 2) {
      setErrorMessage('Please enter your first name.');
      return;
    }
    if (!/^[\d\s\-()]{6,18}$/.test(phone.trim())) {
      setErrorMessage('Please enter a valid mobile or WhatsApp number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!targetCountry) {
      setErrorMessage('Please select your primary study destination.');
      return;
    }
    if (!privacyConsent) {
      setErrorMessage('Please accept the privacy consent to schedule your free consultation.');
      return;
    }

    const fullNameCombined = [firstName.trim(), lastName.trim()].filter(Boolean).join(' ');

    setSubmitting(true);
    try {
      const response = await fetch('/api/counseling', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          fullName: fullNameCombined,
          countryCode,
          phone: phone.trim(),
          email: email.trim(),
          targetCountry,
          additionalCountries,
          preferredIntake: preferredIntake || 'Flexible / Next Available',
          studyLevel: studyLevel || 'Undecided',
          preferredSubject: preferredSubject.trim(),
          privacyConsent,
          sourcePage,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to submit your request at this time.');
      }

      setSubmissionResult({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt,
        fullName: fullNameCombined,
        targetCountry,
      });
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetDrawer = () => {
    setSubmissionResult(null);
    setFirstName('');
    setLastName('');
    setPhone('');
    setEmail('');
    setAdditionalCountries([]);
    setPreferredIntake('');
    setPrivacyConsent(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0E1E25]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="counseling-drawer-title"
    >
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-xl bg-white h-full overflow-y-auto shadow-2xl flex flex-col justify-between">
        <div>
          {/* Top White Light-Theme Header with Lime Accent */}
          <div className="bg-white border-b border-slate-200 px-6 py-6 flex items-start justify-between gap-4 text-[#0E1E25] sticky top-0 z-20">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#D8F48C] text-[#0E1E25] tracking-wide uppercase">
                Free 1-on-1 Counseling Desk
              </span>
              <h2
                id="counseling-drawer-title"
                className="font-serif-display text-2xl font-bold mt-2 text-[#0E1E25]"
              >
                Book Your Free Consultation
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                Zero hidden charges · Honest destination, shortlist &amp; visa preparation guidance.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close counseling drawer"
              className="p-2 rounded-full text-slate-500 hover:text-[#0E1E25] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 md:p-8">
            {submissionResult ? (
              <div className="space-y-5 py-2">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#D8F48C]/35 border border-[#0E1E25]/15 text-[#0E1E25]">
                  <CheckCircle2 className="w-6 h-6 text-[#2835D6] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif-display font-bold text-lg">
                      Consultation Request Confirmed
                    </h3>
                    <p className="text-sm text-slate-700 mt-1">
                      Thank you, <span className="font-bold">{submissionResult.fullName}</span>. Your session inquiry for{' '}
                      <span className="font-bold">{submissionResult.targetCountry}</span> has been recorded.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F8F8F6] border border-slate-200 text-xs text-slate-600 space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium text-slate-500">Booking Reference:</span>
                    <span className="font-mono font-bold text-[#0E1E25]">
                      {submissionResult.referenceId}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-slate-500">Primary Destination:</span>
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#2835D6]">
                      <CountryFlag country={submissionResult.targetCountry} className="w-4 h-3 rounded-[2px] shrink-0 ring-1 ring-black/10" />
                      <span>{submissionResult.targetCountry}</span>
                    </span>
                  </div>
                </div>

                <div className="text-xs text-slate-600 space-y-1.5 leading-relaxed">
                  <p className="font-bold text-[#0E1E25] text-sm">What Happens Next:</p>
                  <p>1. A Gradsail Global advisor reviews your target country, intake, and preferred subject.</p>
                  <p>2. We contact you via phone/WhatsApp or email to confirm your 1-on-1 counseling slot.</p>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={resetDrawer}
                    className="px-6 py-2.5 text-sm font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] rounded-full transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={validateAndSubmit} className="space-y-4" noValidate>
                {errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs font-medium"
                  >
                    <AlertCircle className="w-4 h-4 text-[#E31B23] shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="drawer-firstName" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
                      First Name <span className="text-[#E31B23]">*</span>
                    </label>
                    <input
                      ref={firstInputRef}
                      id="drawer-firstName"
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="drawer-lastName" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
                      Last Name
                    </label>
                    <input
                      id="drawer-lastName"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="drawer-phone" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
                    Phone / WhatsApp Number <span className="text-[#E31B23]">*</span>
                  </label>
                  <div className="flex gap-2">
                    <select
                      aria-label="Country dial code"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="w-32 px-2.5 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 bg-[#F8F8F6] focus:border-[#2835D6] outline-none"
                    >
                      {COUNTRY_DIAL_CODES.map((dial) => (
                        <option key={dial.code} value={dial.code}>
                          {dial.label}
                        </option>
                      ))}
                    </select>
                    <input
                      id="drawer-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98765 43210"
                      className="flex-1 px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="drawer-email" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
                    Email Address <span className="text-[#E31B23]">*</span>
                  </label>
                  <input
                    id="drawer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="drawer-intake" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
                      Preferred Intake
                    </label>
                    <select
                      id="drawer-intake"
                      value={preferredIntake}
                      onChange={(e) => setPreferredIntake(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-[#2835D6] outline-none"
                    >
                      <option value="">Select Intake</option>
                      {SITE_CONFIG.intakes.map((intake) => (
                        <option key={intake} value={intake}>
                          {intake}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="drawer-level" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
                      Intended Study Level
                    </label>
                    <select
                      id="drawer-level"
                      value={studyLevel}
                      onChange={(e) => setStudyLevel(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-[#2835D6] outline-none"
                    >
                      <option value="">Select Degree Level</option>
                      {SITE_CONFIG.degreeLevels.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="drawer-subject" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
                    Preferred Course or Subject Area
                  </label>
                  <input
                    id="drawer-subject"
                    type="text"
                    value={preferredSubject}
                    onChange={(e) => setPreferredSubject(e.target.value)}
                    placeholder="e.g., MSc Data Science, Law, Mechanical Engineering..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-[#2835D6] focus:ring-2 focus:ring-[#2835D6]/20 outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <span className="block text-xs font-bold text-[#0E1E25]">
                    Primary Target Destination <span className="text-[#E31B23]">*</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {countriesList.map((country) => {
                      const active = targetCountry === country;
                      return (
                        <button
                          key={country}
                          type="button"
                          onClick={() => setTargetCountry(country)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#2835D6] text-white border-[#2835D6]'
                              : 'bg-[#F8F8F6] text-slate-700 border-slate-200 hover:border-[#2835D6]'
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

                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-slate-600">
                    Also Considering (Optional)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {countriesList
                      .filter((c) => c !== targetCountry && c !== 'Other')
                      .map((country) => {
                        const checked = additionalCountries.includes(country);
                        return (
                          <button
                            key={country}
                            type="button"
                            onClick={() => toggleAdditionalCountry(country)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold rounded-full border transition-colors cursor-pointer ${
                              checked
                                ? 'bg-[#87CEEB]/35 border-[#2835D6] text-[#0E1E25]'
                                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'
                            }`}
                          >
                            <CountryFlag
                              country={country}
                              className="w-3.5 h-2.5 rounded-[2px] shrink-0 ring-1 ring-black/10"
                            />
                            <span>+ {country}</span>
                          </button>
                        );
                      })}
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-2">
                  <input
                    id="drawer-consent"
                    type="checkbox"
                    checked={privacyConsent}
                    onChange={(e) => setPrivacyConsent(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-slate-300 text-[#2835D6] focus:ring-[#2835D6]"
                  />
                  <label htmlFor="drawer-consent" className="text-xs text-slate-600 leading-relaxed">
                    I agree to Gradsail Global contacting me regarding my study abroad inquiry in accordance with the{' '}
                    <Link
                      to="/privacy-policy"
                      onClick={onClose}
                      className="text-[#2835D6] font-semibold underline"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-3.5 px-6 text-sm font-bold text-white bg-[#E31B23] hover:bg-[#C8141B] disabled:opacity-60 rounded-full shadow-sm transition-colors cursor-pointer"
                >
                  <span>{submitting ? 'Scheduling Consultation...' : 'Book Free Consultation'}</span>
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
