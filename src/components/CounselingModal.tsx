import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, CheckCircle2, AlertCircle, Compass } from 'lucide-react';
import { SITE_CONFIG, COUNTRY_DIAL_CODES } from '../data/siteContent';

interface CounselingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCountry?: string;
  defaultLevel?: string;
  defaultSubject?: string;
  sourcePage?: string;
}

export const CounselingModal: React.FC<CounselingDrawerProps> = ({
  isOpen,
  onClose,
  defaultCountry = '',
  defaultLevel = '',
  defaultSubject = '',
  sourcePage = 'Site-Wide Counseling Drawer',
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredIntake, setPreferredIntake] = useState('');
  const [studyLevel, setStudyLevel] = useState(defaultLevel);
  const [preferredSubject, setPreferredSubject] = useState(defaultSubject);
  const [targetCountry, setTargetCountry] = useState(defaultCountry);
  const [additionalCountries, setAdditionalCountries] = useState<string[]>([]);
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<{
    referenceId: string;
    submittedAt: string;
    fullName: string;
    targetCountry: string;
    additionalCountries: string[];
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
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        firstInputRef.current?.focus();
      }, 80);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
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
    if (lastName.trim().length < 1) {
      setErrorMessage('Please enter your last name.');
      return;
    }
    if (!/^[\d\s\-()]{6,15}$/.test(phone.trim()) && !/^[+\d][\d\s\-()]{6,20}$/.test(phone.trim())) {
      setErrorMessage('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!targetCountry) {
      setErrorMessage('Please select your primary target destination.');
      return;
    }
    if (!privacyConsent) {
      setErrorMessage('Please agree to the Privacy Policy before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/counseling', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          fullName: `${firstName.trim()} ${lastName.trim()}`.trim(),
          countryCode,
          phone: phone.trim(),
          email: email.trim(),
          targetCountry,
          additionalCountries: additionalCountries.filter((c) => c !== targetCountry),
          preferredIntake: preferredIntake || 'Flexible / Next Available',
          studyLevel: studyLevel || 'Not specified',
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
        fullName: `${firstName.trim()} ${lastName.trim()}`.trim(),
        targetCountry,
        additionalCountries: additionalCountries.filter((c) => c !== targetCountry),
      });
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmissionResult(null);
    setFirstName('');
    setLastName('');
    setPhone('');
    setEmail('');
    setPreferredIntake('');
    setAdditionalCountries([]);
    setPrivacyConsent(false);
    onClose();
  };

  const extraOptions = SITE_CONFIG.countriesList.filter(
    (c) => c !== 'Other' && c !== targetCountry
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="counseling-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Right-Side Slide-Over Drawer */}
      <aside className="relative w-full max-w-xl bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col overflow-hidden">
        {/* Drawer Header */}
        <div className="bg-slate-950 px-6 py-5 flex items-start justify-between gap-4 text-white shrink-0 border-b border-slate-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
              <Compass className="w-4 h-4" />
              <span>GRADSAIL GLOBAL COUNSELING DESK</span>
            </div>
            <h2 id="counseling-drawer-title" className="font-display text-xl sm:text-2xl font-bold">
              Take the first step toward studying abroad!
            </h2>
            <p className="text-xs text-slate-300">
              Book Your Free Counseling Session — transparent course shortlisting &amp; visa guidance.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close counseling drawer"
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-7">
          {submissionResult ? (
            <div className="space-y-5 py-2">
              <div className="flex items-start gap-3.5 p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold text-base">
                    Free Counseling Slot Requested
                  </h3>
                  <p className="text-sm text-emerald-800 mt-1">
                    Thank you, <span className="font-semibold">{submissionResult.fullName}</span>. Your counseling inquiry has been registered with our advisory desk.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Booking Reference:</span>
                  <span className="font-mono font-semibold text-slate-900">
                    {submissionResult.referenceId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Primary Destination:</span>
                  <span className="font-semibold text-slate-900">
                    {submissionResult.targetCountry}
                  </span>
                </div>
                {submissionResult.additionalCountries.length > 0 && (
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500 shrink-0">Also Considering:</span>
                    <span className="font-semibold text-slate-900 text-right">
                      {submissionResult.additionalCountries.join(', ')}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-2 text-xs text-slate-600 bg-sky-50/60 border border-sky-200/80 p-4 rounded-xl">
                <p className="font-semibold text-slate-900">What Happens Next:</p>
                <p>1. A dedicated destination advisor reviews your intake, study level, and subject preference.</p>
                <p>2. We connect with you via your phone/WhatsApp or email to confirm your 1-on-1 counseling slot.</p>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-6 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer"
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
                  className="flex items-start gap-2.5 p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 text-xs font-medium"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* First Name & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="drawer-firstName" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    First Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    ref={firstInputRef}
                    id="drawer-firstName"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="drawer-lastName" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Last Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="drawer-lastName"
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 outline-none"
                  />
                </div>
              </div>

              {/* Phone with Country Code Selector (+91 default) */}
              <div>
                <label htmlFor="drawer-phone" className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Phone / WhatsApp Number <span className="text-rose-600">*</span>
                </label>
                <div className="flex gap-2">
                  <select
                    aria-label="Country dial code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-36 px-2.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-slate-50 focus:border-sky-600 outline-none shrink-0"
                  >
                    {COUNTRY_DIAL_CODES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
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
                    className="flex-1 min-w-0 px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 outline-none"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="drawer-email" className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Email Address <span className="text-rose-600">*</span>
                </label>
                <input
                  id="drawer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 outline-none"
                />
              </div>

              {/* Preferred Intake & Study Level */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="drawer-intake" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Preferred Intake
                  </label>
                  <select
                    id="drawer-intake"
                    value={preferredIntake}
                    onChange={(e) => setPreferredIntake(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-sky-600 outline-none"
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
                  <label htmlFor="drawer-level" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Study Level
                  </label>
                  <select
                    id="drawer-level"
                    value={studyLevel}
                    onChange={(e) => setStudyLevel(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-sky-600 outline-none"
                  >
                    <option value="">Select Level</option>
                    <option value="Undergraduate">Undergraduate (Bachelor&apos;s)</option>
                    <option value="Postgraduate">Postgraduate (Master&apos;s)</option>
                    <option value="Doctoral / PhD">Doctoral / PhD</option>
                    <option value="Diploma / Foundation">Diploma / Foundation</option>
                  </select>
                </div>
              </div>

              {/* Preferred Subject & Primary Target Destination */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="drawer-subject" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Preferred Subject
                  </label>
                  <input
                    id="drawer-subject"
                    type="text"
                    value={preferredSubject}
                    onChange={(e) => setPreferredSubject(e.target.value)}
                    placeholder="e.g., Data Science, MBA, Law"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="drawer-country" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Primary Target Destination <span className="text-rose-600">*</span>
                  </label>
                  <select
                    id="drawer-country"
                    required
                    value={targetCountry}
                    onChange={(e) => setTargetCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-sky-600 outline-none"
                  >
                    <option value="">Select Country</option>
                    {SITE_CONFIG.countriesList.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Multi-Select Additional Countries */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                <p className="text-xs font-semibold text-slate-800">
                  Also Interested In? <span className="text-slate-400 font-normal">(Optional multi-select)</span>
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {extraOptions.map((c) => {
                    const checked = additionalCountries.includes(c);
                    return (
                      <label
                        key={c}
                        className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                          checked
                            ? 'bg-sky-50 border-sky-300 text-sky-900 font-medium'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAdditionalCountry(c)}
                          className="w-3.5 h-3.5 rounded border-slate-300 text-sky-700"
                        />
                        <span className="truncate">{c}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Privacy Consent */}
              <div className="flex items-start gap-2.5 pt-1">
                <input
                  id="drawer-consent"
                  type="checkbox"
                  checked={privacyConsent}
                  onChange={(e) => setPrivacyConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-slate-300 text-sky-700 focus:ring-sky-600"
                />
                <label htmlFor="drawer-consent" className="text-xs text-slate-600 leading-relaxed">
                  I agree to Gradsail Global contacting me regarding my study abroad inquiry in accordance with the{' '}
                  <Link
                    to="/privacy-policy"
                    onClick={onClose}
                    className="text-sky-700 underline hover:text-sky-800"
                  >
                    Privacy Policy
                  </Link>
                  .
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:opacity-60 rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                {submitting ? 'Submitting Request...' : 'Submit & Get Started'}
              </button>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
};
