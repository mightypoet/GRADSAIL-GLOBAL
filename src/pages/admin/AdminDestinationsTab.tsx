import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Save, X, CheckCircle2 } from 'lucide-react';
import type { DestinationData } from '../../data/siteContent';
import type { CmsData } from '../../context/SiteDataContext';
import { CountryFlag } from '../../components/CountryFlagBadge';

interface AdminDestinationsTabProps {
  cms: CmsData;
  onSaveCms: (nextCms: CmsData) => Promise<{ ok: boolean; error?: string }>;
}

function linesToArray(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function arrayToLines(arr: string[]): string {
  return (arr || []).join('\n');
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function createBlankDestination(): DestinationData {
  return {
    slug: '',
    name: '',
    shortName: '',
    regionLabel: 'Europe · English-Taught',
    tagline: '',
    shortDescription: '',
    overview: '',
    popularCourses: ['Computer Science & AI', 'Business & Management'],
    academicPathways: [
      {
        level: 'Undergraduate',
        duration: '3 to 4 Years',
        overview: 'Direct entry following qualifying secondary school credentials.',
      },
      {
        level: 'Postgraduate Taught',
        duration: '1 to 2 Years',
        overview: 'Specialized Master’s coursework with research or capstone project.',
      },
    ],
    universityCategories: 'Public research universities and accredited specialist colleges',
    universityExamples: [
      {
        name: 'Leading Public Research Institutions',
        category: 'Public Universities',
        focusAreas: 'STEM, Business, Engineering, Humanities',
      },
    ],
    indicativeAdmissionRequirements: [
      'Official academic transcripts and degree certificates',
      'English or local language proficiency score (IELTS / PTE / local test)',
      'Statement of Purpose (SOP) and Letters of Recommendation',
    ],
    languagePreparation: {
      acceptedTests: ['IELTS Academic', 'PTE Academic'],
      localLanguageNote: 'English-taught degrees available alongside local language modules.',
    },
    costGuidance: {
      overview: 'Tuition and living expenses vary by city and institution.',
      tuitionStructureNote: 'Detailed institutional fee sheets are verified during shortlisting.',
      livingCostFactors: ['Student housing', 'Health insurance', 'Local transit & food'],
      lastChecked: 'October 2026',
    },
    scholarshipGuidance: [
      'Merit-based institutional tuition waivers',
      'National and ministry scholarship tracks for international applicants',
    ],
    visaPreparation: {
      visaRouteName: 'National Student Visa',
      keyRequirements: [
        'Official university offer letter',
        'Proof of sufficient tuition and living funds',
        'Valid passport and health insurance coverage',
      ],
      authorityDisclaimer:
        'Visa decisions rest solely with the relevant national embassy or immigration authority.',
    },
    accommodationAndPreDeparture: [
      'University residence and private student housing comparison',
      'Pre-departure orientation and forex setup guidance',
    ],
    studentChecklist: [
      'Shortlist target universities and verify prerequisites',
      'Prepare SOP, CV, and academic references',
      'Submit visa documentation ahead of intake deadlines',
    ],
    faqs: [
      {
        question: 'When should I apply for this destination?',
        answer: 'We recommend beginning 8 to 12 months before your intended intake.',
      },
    ],
    ctaLabel: 'Book Destination Counseling',
  };
}

export const AdminDestinationsTab: React.FC<AdminDestinationsTabProps> = ({ cms, onSaveCms }) => {
  const [editingIndex, setEditingIndex] = useState<number | 'new' | null>(null);
  const [draft, setDraft] = useState<DestinationData | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const openEdit = (index: number) => {
    setEditingIndex(index);
    setDraft(structuredClone(cms.destinations[index]));
    setNotice(null);
  };

  const openCreate = () => {
    setEditingIndex('new');
    setDraft(createBlankDestination());
    setNotice(null);
  };

  const closeEditor = () => {
    setEditingIndex(null);
    setDraft(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;

    const cleanName = draft.name.trim();
    const cleanSlug = slugify(draft.slug || cleanName);
    if (!cleanName || !cleanSlug) {
      setNotice({ type: 'error', text: 'Destination name and URL slug are required.' });
      return;
    }

    const duplicateSlug = cms.destinations.some(
      (d, idx) => d.slug === cleanSlug && idx !== editingIndex
    );
    if (duplicateSlug) {
      setNotice({ type: 'error', text: `Slug "${cleanSlug}" already exists.` });
      return;
    }

    const updatedDest: DestinationData = {
      ...draft,
      name: cleanName,
      slug: cleanSlug,
      shortName: draft.shortName.trim() || cleanName.slice(0, 3).toUpperCase(),
      ctaLabel: draft.ctaLabel.trim() || `Book ${cleanName} Counseling`,
    };

    const nextDestinations = [...cms.destinations];
    if (editingIndex === 'new') {
      nextDestinations.push(updatedDest);
    } else if (typeof editingIndex === 'number') {
      nextDestinations[editingIndex] = updatedDest;
    }

    setSaving(true);
    const res = await onSaveCms({ ...cms, destinations: nextDestinations });
    setSaving(false);

    if (res.ok) {
      setNotice({
        type: 'success',
        text: `Destination "${updatedDest.name}" saved and published to the live site.`,
      });
      closeEditor();
    } else {
      setNotice({ type: 'error', text: res.error || 'Could not save destination.' });
    }
  };

  const handleDelete = async (index: number) => {
    if (cms.destinations.length <= 1) {
      setNotice({ type: 'error', text: 'At least one active destination must remain.' });
      return;
    }
    const removed = cms.destinations[index];
    const nextDestinations = cms.destinations.filter((_, idx) => idx !== index);
    setSaving(true);
    const res = await onSaveCms({ ...cms, destinations: nextDestinations });
    setSaving(false);
    if (res.ok) {
      setNotice({ type: 'success', text: `Removed "${removed.name}" from destinations.` });
    } else {
      setNotice({ type: 'error', text: res.error || 'Could not remove destination.' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#2835D6]">Global Study Hubs</p>
          <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0E1E25] mt-1">
            Study Destinations Manager
          </h1>
        </div>
        {!draft && (
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] rounded-full transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Destination</span>
          </button>
        )}
      </div>

      {notice && (
        <div
          className={`px-4 py-3 rounded-xl text-xs font-semibold flex items-center justify-between border ${
            notice.type === 'success'
              ? 'bg-[#D8F48C]/35 border-[#0E1E25]/15 text-[#0E1E25]'
              : 'bg-red-50 border-red-200 text-[#E31B23]'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            {notice.type === 'success' && <CheckCircle2 className="w-4 h-4 text-[#0E1E25]" />}
            {notice.text}
          </span>
          <button type="button" onClick={() => setNotice(null)} className="p-1 cursor-pointer">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {draft ? (
        <form
          onSubmit={handleSave}
          className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6"
        >
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <h2 className="font-serif-display text-xl font-bold text-[#0E1E25]">
                {editingIndex === 'new' ? 'Add New Study Destination' : `Edit ${draft.name}`}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Changes sync immediately to the homepage, navigation menu, and /destinations/{draft.slug || 'slug'} page.
              </p>
            </div>
            <button
              type="button"
              onClick={closeEditor}
              className="p-2 text-slate-500 hover:text-[#0E1E25] rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Core Identity */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">Country Name *</label>
              <input
                type="text"
                required
                value={draft.name}
                onChange={(e) => {
                  const name = e.target.value;
                  setDraft({
                    ...draft,
                    name,
                    slug: editingIndex === 'new' ? slugify(name) : draft.slug,
                  });
                }}
                placeholder="e.g., Ireland"
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">URL Slug *</label>
              <input
                type="text"
                required
                value={draft.slug}
                onChange={(e) => setDraft({ ...draft, slug: slugify(e.target.value) })}
                placeholder="e.g., ireland"
                className="w-full px-3 py-2 text-sm font-mono rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">Short Code *</label>
              <input
                type="text"
                required
                value={draft.shortName}
                onChange={(e) => setDraft({ ...draft, shortName: e.target.value })}
                placeholder="e.g., IE"
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">Region Label *</label>
              <input
                type="text"
                required
                value={draft.regionLabel}
                onChange={(e) => setDraft({ ...draft, regionLabel: e.target.value })}
                placeholder="Europe · English-Taught"
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">Hero Tagline *</label>
              <textarea
                rows={2}
                required
                value={draft.tagline}
                onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                Short Card Summary *
              </label>
              <textarea
                rows={2}
                required
                value={draft.shortDescription}
                onChange={(e) => setDraft({ ...draft, shortDescription: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0E1E25] mb-1">
              Destination Overview *
            </label>
            <textarea
              rows={4}
              required
              value={draft.overview}
              onChange={(e) => setDraft({ ...draft, overview: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none"
            />
          </div>

          {/* Courses, Requirements, Scholarships */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                Popular Courses (one per line)
              </label>
              <textarea
                rows={4}
                value={arrayToLines(draft.popularCourses)}
                onChange={(e) =>
                  setDraft({ ...draft, popularCourses: linesToArray(e.target.value) })
                }
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                Admission Requirements (one per line)
              </label>
              <textarea
                rows={4}
                value={arrayToLines(draft.indicativeAdmissionRequirements)}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    indicativeAdmissionRequirements: linesToArray(e.target.value),
                  })
                }
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none"
              />
            </div>
          </div>

          {/* Academic Pathways */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-[#0E1E25]">Academic Pathways</p>
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    academicPathways: [
                      ...draft.academicPathways,
                      { level: '', duration: '', overview: '' },
                    ],
                  })
                }
                className="text-xs font-bold text-[#2835D6] hover:underline cursor-pointer"
              >
                + Add Pathway
              </button>
            </div>
            <div className="space-y-3">
              {draft.academicPathways.map((pw, pIdx) => (
                <div
                  key={pIdx}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2.5 p-3 rounded-xl bg-[#F8F8F6] border border-slate-200/80"
                >
                  <input
                    type="text"
                    value={pw.level}
                    onChange={(e) => {
                      const next = [...draft.academicPathways];
                      next[pIdx] = { ...pw, level: e.target.value };
                      setDraft({ ...draft, academicPathways: next });
                    }}
                    placeholder="Degree Level"
                    className="md:col-span-3 px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-white outline-none"
                  />
                  <input
                    type="text"
                    value={pw.duration}
                    onChange={(e) => {
                      const next = [...draft.academicPathways];
                      next[pIdx] = { ...pw, duration: e.target.value };
                      setDraft({ ...draft, academicPathways: next });
                    }}
                    placeholder="Duration"
                    className="md:col-span-3 px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-white outline-none"
                  />
                  <input
                    type="text"
                    value={pw.overview}
                    onChange={(e) => {
                      const next = [...draft.academicPathways];
                      next[pIdx] = { ...pw, overview: e.target.value };
                      setDraft({ ...draft, academicPathways: next });
                    }}
                    placeholder="Pathway summary"
                    className="md:col-span-5 px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-white outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = draft.academicPathways.filter((_, idx) => idx !== pIdx);
                      setDraft({ ...draft, academicPathways: next });
                    }}
                    className="md:col-span-1 text-slate-400 hover:text-[#E31B23] flex items-center justify-center cursor-pointer"
                    aria-label="Remove pathway"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Cost Guidance & Visa Preparation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div className="space-y-3">
              <p className="text-xs font-bold text-[#0E1E25]">Cost &amp; Tuition Guidance</p>
              <textarea
                rows={2}
                value={draft.costGuidance.overview}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    costGuidance: { ...draft.costGuidance, overview: e.target.value },
                  })
                }
                placeholder="Cost overview"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
              />
              <textarea
                rows={2}
                value={draft.costGuidance.tuitionStructureNote}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    costGuidance: {
                      ...draft.costGuidance,
                      tuitionStructureNote: e.target.value,
                    },
                  })
                }
                placeholder="Tuition structure note"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
              />
              <input
                type="text"
                value={draft.universityCategories}
                onChange={(e) => setDraft({ ...draft, universityCategories: e.target.value })}
                placeholder="University categories"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
              />
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold text-[#0E1E25]">Visa Preparation Details</p>
              <input
                type="text"
                value={draft.visaPreparation.visaRouteName}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    visaPreparation: {
                      ...draft.visaPreparation,
                      visaRouteName: e.target.value,
                    },
                  })
                }
                placeholder="Visa route name"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
              />
              <textarea
                rows={3}
                value={arrayToLines(draft.visaPreparation.keyRequirements)}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    visaPreparation: {
                      ...draft.visaPreparation,
                      keyRequirements: linesToArray(e.target.value),
                    },
                  })
                }
                placeholder="Key visa requirements (one per line)"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={closeEditor}
              className="px-5 py-2.5 text-xs font-semibold text-slate-700 bg-[#F8F8F6] hover:bg-slate-200 rounded-full cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 text-xs font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] disabled:opacity-60 rounded-full cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Saving...' : 'Save Destination'}</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {cms.destinations.map((dest, idx) => (
            <div
              key={dest.slug}
              className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <CountryFlag
                      country={dest.slug}
                      className="w-7 h-5 rounded-[3px] ring-1 ring-black/10 shrink-0"
                    />
                    <div>
                      <h2 className="font-serif-display text-lg font-bold text-[#0E1E25]">
                        {dest.name}
                      </h2>
                      <p className="text-[11px] text-slate-500 font-mono">/{dest.slug}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#2835D6]">{dest.shortName}</span>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {dest.shortDescription}
                </p>

                <div className="text-[11px] text-slate-500 flex items-center gap-2">
                  <span>{dest.regionLabel}</span>
                  <span>·</span>
                  <span className="tabular-nums">{dest.academicPathways.length} Pathways</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(idx)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-[#0E1E25] bg-[#D8F48C] hover:bg-[#CBEB78] rounded-full transition-colors cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit Details</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(idx)}
                  disabled={saving}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-[#E31B23] rounded-full hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
