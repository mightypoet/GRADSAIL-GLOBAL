import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Save, X, CheckCircle2 } from 'lucide-react';
import type { ScholarshipItem, ResourceItem } from '../../data/siteContent';
import { isSafeExternalOrRelativeUrl, type CmsData } from '../../context/SiteDataContext';

interface AdminScholarshipsResourcesTabProps {
  cms: CmsData;
  onSaveCms: (nextCms: CmsData) => Promise<{ ok: boolean; error?: string }>;
}

const FUNDING_CATEGORIES: ScholarshipItem['fundingCategory'][] = [
  'Merit-Based',
  'Need-Based',
  'Institutional Fee Waiver',
  'Public / Government',
];

const SCHOLARSHIP_COUNTRIES: ScholarshipItem['country'][] = [
  'United Kingdom',
  'Australia',
  'Germany',
  'Dubai (UAE)',
  'France',
  'South Korea',
  'Multi-Country',
];

const SCHOLARSHIP_DEGREES: ScholarshipItem['degreeLevel'][] = [
  "Bachelor's",
  "Master's",
  'Doctoral / PhD',
  'All Degrees',
];

const RESOURCE_CATEGORIES: ResourceItem['category'][] = [
  'Country Guides',
  'Visa Interview Checklists',
  'Cost-of-Living Breakdowns',
  'Application & SOP Guides',
  'IELTS and PTE Preparation',
  'German Language Learning',
  'Pre-Departure Checklists',
];

const PUBLICATION_STATUSES: ResourceItem['publicationStatus'][] = [
  'Available Online & Printable',
  'Official PDF Available',
  'Awaiting PDF Publication',
];

function linesToArray(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const AdminScholarshipsResourcesTab: React.FC<AdminScholarshipsResourcesTabProps> = ({
  cms,
  onSaveCms,
}) => {
  const [subTab, setSubTab] = useState<'scholarships' | 'resources'>('scholarships');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Scholarship editor state
  const [editScholarshipIdx, setEditScholarshipIdx] = useState<number | 'new' | null>(null);
  const [schDraft, setSchDraft] = useState<ScholarshipItem | null>(null);

  // Resource editor state
  const [editResourceIdx, setEditResourceIdx] = useState<number | 'new' | null>(null);
  const [resDraft, setResDraft] = useState<ResourceItem | null>(null);

  const openNewScholarship = () => {
    setEditScholarshipIdx('new');
    setSchDraft({
      id: `sch-${Date.now()}`,
      title: '',
      fundingCategory: 'Merit-Based',
      country: 'United Kingdom',
      degreeLevel: "Master's",
      fundingTypeSummary: '',
      indicativeEligibility: ['Strong academic transcripts', 'Valid university admission offer'],
      applicationWindowNote: 'Verify exact institutional deadline during shortlisting.',
      verificationLabel: 'Verified Institutional Track',
    });
    setNotice(null);
  };

  const openEditScholarship = (idx: number) => {
    setEditScholarshipIdx(idx);
    setSchDraft(structuredClone(cms.scholarships[idx]));
    setNotice(null);
  };

  const saveScholarship = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!schDraft || !schDraft.title.trim()) {
      setNotice({ type: 'error', text: 'Scholarship title is required.' });
      return;
    }
    const nextList = [...cms.scholarships];
    const clean: ScholarshipItem = { ...schDraft, title: schDraft.title.trim() };
    if (editScholarshipIdx === 'new') {
      nextList.unshift(clean);
    } else if (typeof editScholarshipIdx === 'number') {
      nextList[editScholarshipIdx] = clean;
    }

    setSaving(true);
    const res = await onSaveCms({ ...cms, scholarships: nextList });
    setSaving(false);
    if (res.ok) {
      setNotice({ type: 'success', text: `Saved scholarship "${clean.title}".` });
      setEditScholarshipIdx(null);
      setSchDraft(null);
    } else {
      setNotice({ type: 'error', text: res.error || 'Could not save scholarship.' });
    }
  };

  const deleteScholarship = async (idx: number) => {
    const removed = cms.scholarships[idx];
    const nextList = cms.scholarships.filter((_, i) => i !== idx);
    setSaving(true);
    const res = await onSaveCms({ ...cms, scholarships: nextList });
    setSaving(false);
    if (res.ok) {
      setNotice({ type: 'success', text: `Deleted scholarship "${removed.title}".` });
    } else {
      setNotice({ type: 'error', text: res.error || 'Could not delete scholarship.' });
    }
  };

  const openNewResource = () => {
    setEditResourceIdx('new');
    setResDraft({
      id: `res-${Date.now()}`,
      slug: '',
      title: '',
      category: 'Country Guides',
      targetCountry: 'All 6 Destinations',
      readTime: '6 min read',
      publicationStatus: 'Available Online & Printable',
      downloadUrl: '',
      shortDescription: '',
      keyTakeaways: ['Step-by-step admissions timeline', 'Verified documentation checklist'],
      sections: [
        {
          heading: 'Overview & Key Preparation Steps',
          body: '',
        },
      ],
    });
    setNotice(null);
  };

  const openEditResource = (idx: number) => {
    setEditResourceIdx(idx);
    setResDraft(structuredClone(cms.resources[idx]));
    setNotice(null);
  };

  const saveResource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resDraft || !resDraft.title.trim()) {
      setNotice({ type: 'error', text: 'Resource title is required.' });
      return;
    }
    if (resDraft.downloadUrl && !isSafeExternalOrRelativeUrl(resDraft.downloadUrl)) {
      setNotice({
        type: 'error',
        text: 'Download URL must begin with https://, http://, or /.',
      });
      return;
    }

    const cleanSlug = slugify(resDraft.slug || resDraft.title);
    const clean: ResourceItem = {
      ...resDraft,
      title: resDraft.title.trim(),
      slug: cleanSlug || `guide-${Date.now()}`,
      downloadUrl: resDraft.downloadUrl?.trim() || undefined,
    };

    const nextList = [...cms.resources];
    if (editResourceIdx === 'new') {
      nextList.unshift(clean);
    } else if (typeof editResourceIdx === 'number') {
      nextList[editResourceIdx] = clean;
    }

    setSaving(true);
    const res = await onSaveCms({ ...cms, resources: nextList });
    setSaving(false);
    if (res.ok) {
      setNotice({ type: 'success', text: `Saved resource guide "${clean.title}".` });
      setEditResourceIdx(null);
      setResDraft(null);
    } else {
      setNotice({ type: 'error', text: res.error || 'Could not save resource guide.' });
    }
  };

  const deleteResource = async (idx: number) => {
    const removed = cms.resources[idx];
    const nextList = cms.resources.filter((_, i) => i !== idx);
    setSaving(true);
    const res = await onSaveCms({ ...cms, resources: nextList });
    setSaving(false);
    if (res.ok) {
      setNotice({ type: 'success', text: `Deleted resource "${removed.title}".` });
    } else {
      setNotice({ type: 'error', text: res.error || 'Could not delete resource.' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#2835D6]">Funding &amp; Knowledge Base</p>
          <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0E1E25] mt-1">
            Scholarships &amp; Resource Hub
          </h1>
        </div>

        {/* Segmented Mode Switch */}
        <div className="inline-flex items-center p-1 bg-white border border-slate-200 rounded-xl">
          <button
            type="button"
            onClick={() => {
              setSubTab('scholarships');
              setEditResourceIdx(null);
              setResDraft(null);
            }}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'scholarships'
                ? 'bg-[#0E1E25] text-white'
                : 'text-slate-600 hover:text-[#0E1E25]'
            }`}
          >
            Scholarship Desk ({cms.scholarships.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setSubTab('resources');
              setEditScholarshipIdx(null);
              setSchDraft(null);
            }}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'resources'
                ? 'bg-[#0E1E25] text-white'
                : 'text-slate-600 hover:text-[#0E1E25]'
            }`}
          >
            Resource Hub ({cms.resources.length})
          </button>
        </div>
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

      {/* SCHOLARSHIPS VIEW */}
      {subTab === 'scholarships' && (
        <div className="space-y-4">
          {!schDraft && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={openNewScholarship}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] rounded-full cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Scholarship</span>
              </button>
            </div>
          )}

          {schDraft ? (
            <form
              onSubmit={saveScholarship}
              className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <h2 className="font-serif-display text-xl font-bold text-[#0E1E25]">
                  {editScholarshipIdx === 'new' ? 'Add Scholarship Entry' : `Edit ${schDraft.title}`}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setEditScholarshipIdx(null);
                    setSchDraft(null);
                  }}
                  className="p-2 text-slate-500 hover:text-[#0E1E25] rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                    Scholarship Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={schDraft.title}
                    onChange={(e) => setSchDraft({ ...schDraft, title: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                    Verification Label
                  </label>
                  <input
                    type="text"
                    value={schDraft.verificationLabel}
                    onChange={(e) =>
                      setSchDraft({ ...schDraft, verificationLabel: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                    Funding Category
                  </label>
                  <select
                    value={schDraft.fundingCategory}
                    onChange={(e) =>
                      setSchDraft({
                        ...schDraft,
                        fundingCategory: e.target.value as ScholarshipItem['fundingCategory'],
                      })
                    }
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] outline-none"
                  >
                    {FUNDING_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">Country</label>
                  <select
                    value={schDraft.country}
                    onChange={(e) =>
                      setSchDraft({
                        ...schDraft,
                        country: e.target.value as ScholarshipItem['country'],
                      })
                    }
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] outline-none"
                  >
                    {SCHOLARSHIP_COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">Degree Level</label>
                  <select
                    value={schDraft.degreeLevel}
                    onChange={(e) =>
                      setSchDraft({
                        ...schDraft,
                        degreeLevel: e.target.value as ScholarshipItem['degreeLevel'],
                      })
                    }
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] outline-none"
                  >
                    {SCHOLARSHIP_DEGREES.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                  Funding Type Summary *
                </label>
                <textarea
                  rows={2}
                  required
                  value={schDraft.fundingTypeSummary}
                  onChange={(e) =>
                    setSchDraft({ ...schDraft, fundingTypeSummary: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                    Indicative Eligibility (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={schDraft.indicativeEligibility.join('\n')}
                    onChange={(e) =>
                      setSchDraft({
                        ...schDraft,
                        indicativeEligibility: linesToArray(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                    Application Window Note
                  </label>
                  <textarea
                    rows={4}
                    value={schDraft.applicationWindowNote}
                    onChange={(e) =>
                      setSchDraft({ ...schDraft, applicationWindowNote: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setEditScholarshipIdx(null);
                    setSchDraft(null);
                  }}
                  className="px-5 py-2.5 text-xs font-semibold text-slate-700 bg-[#F8F8F6] hover:bg-slate-200 rounded-full cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 text-xs font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] rounded-full cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{saving ? 'Saving...' : 'Save Scholarship'}</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-[#F8F8F6] text-[11px] font-bold text-slate-600">
                      <th className="py-3 px-4">Scholarship</th>
                      <th className="py-3 px-3">Country</th>
                      <th className="py-3 px-3">Category</th>
                      <th className="py-3 px-3">Degree Level</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {cms.scholarships.map((item, idx) => (
                      <tr key={item.id} className="hover:bg-[#F8F8F6]">
                        <td className="py-3 px-4">
                          <p className="font-bold text-[#0E1E25]">{item.title}</p>
                          <p className="text-[11px] text-slate-500 line-clamp-1">
                            {item.fundingTypeSummary}
                          </p>
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap font-medium text-[#0E1E25]">
                          {item.country}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap text-slate-600">
                          {item.fundingCategory}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap text-slate-600">
                          {item.degreeLevel}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => openEditScholarship(idx)}
                              className="p-1.5 text-slate-600 hover:text-[#2835D6] rounded-lg hover:bg-white cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteScholarship(idx)}
                              disabled={saving}
                              className="p-1.5 text-slate-500 hover:text-[#E31B23] rounded-lg hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* RESOURCES VIEW */}
      {subTab === 'resources' && (
        <div className="space-y-4">
          {!resDraft && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={openNewResource}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] rounded-full cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Resource Guide</span>
              </button>
            </div>
          )}

          {resDraft ? (
            <form
              onSubmit={saveResource}
              className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <h2 className="font-serif-display text-xl font-bold text-[#0E1E25]">
                  {editResourceIdx === 'new' ? 'Add Resource Guide' : `Edit ${resDraft.title}`}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setEditResourceIdx(null);
                    setResDraft(null);
                  }}
                  className="p-2 text-slate-500 hover:text-[#0E1E25] rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">Guide Title *</label>
                  <input
                    type="text"
                    required
                    value={resDraft.title}
                    onChange={(e) =>
                      setResDraft({
                        ...resDraft,
                        title: e.target.value,
                        slug: editResourceIdx === 'new' ? slugify(e.target.value) : resDraft.slug,
                      })
                    }
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">URL Slug</label>
                  <input
                    type="text"
                    value={resDraft.slug}
                    onChange={(e) => setResDraft({ ...resDraft, slug: slugify(e.target.value) })}
                    className="w-full px-3 py-2 text-sm font-mono rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">Category</label>
                  <select
                    value={resDraft.category}
                    onChange={(e) =>
                      setResDraft({
                        ...resDraft,
                        category: e.target.value as ResourceItem['category'],
                      })
                    }
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] outline-none"
                  >
                    {RESOURCE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                    Target Country
                  </label>
                  <input
                    type="text"
                    value={resDraft.targetCountry}
                    onChange={(e) => setResDraft({ ...resDraft, targetCountry: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">Read Time</label>
                  <input
                    type="text"
                    value={resDraft.readTime}
                    onChange={(e) => setResDraft({ ...resDraft, readTime: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                    Publication Status
                  </label>
                  <select
                    value={resDraft.publicationStatus}
                    onChange={(e) =>
                      setResDraft({
                        ...resDraft,
                        publicationStatus: e.target.value as ResourceItem['publicationStatus'],
                      })
                    }
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] outline-none"
                  >
                    {PUBLICATION_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                    Optional PDF Download URL
                  </label>
                  <input
                    type="text"
                    value={resDraft.downloadUrl || ''}
                    onChange={(e) => setResDraft({ ...resDraft, downloadUrl: e.target.value })}
                    placeholder="https://... or /assets/..."
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                  Short Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={resDraft.shortDescription}
                  onChange={(e) => setResDraft({ ...resDraft, shortDescription: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                  Key Takeaways (one per line)
                </label>
                <textarea
                  rows={3}
                  value={resDraft.keyTakeaways.join('\n')}
                  onChange={(e) =>
                    setResDraft({ ...resDraft, keyTakeaways: linesToArray(e.target.value) })
                  }
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>

              {/* Guide Sections */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-[#0E1E25]">Guide Article Sections</p>
                  <button
                    type="button"
                    onClick={() =>
                      setResDraft({
                        ...resDraft,
                        sections: [...resDraft.sections, { heading: '', body: '' }],
                      })
                    }
                    className="text-xs font-bold text-[#2835D6] hover:underline cursor-pointer"
                  >
                    + Add Section
                  </button>
                </div>
                {resDraft.sections.map((sec, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-4 rounded-xl bg-[#F8F8F6] border border-slate-200/80 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={sec.heading}
                        onChange={(e) => {
                          const next = [...resDraft.sections];
                          next[sIdx] = { ...sec, heading: e.target.value };
                          setResDraft({ ...resDraft, sections: next });
                        }}
                        placeholder="Section heading"
                        className="flex-1 px-3 py-1.5 text-xs font-bold rounded-lg border border-slate-200 bg-white outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = resDraft.sections.filter((_, idx) => idx !== sIdx);
                          setResDraft({ ...resDraft, sections: next });
                        }}
                        className="p-1 text-slate-400 hover:text-[#E31B23] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <textarea
                      rows={3}
                      value={sec.body}
                      onChange={(e) => {
                        const next = [...resDraft.sections];
                        next[sIdx] = { ...sec, body: e.target.value };
                        setResDraft({ ...resDraft, sections: next });
                      }}
                      placeholder="Section content..."
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white outline-none"
                    />
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setEditResourceIdx(null);
                    setResDraft(null);
                  }}
                  className="px-5 py-2.5 text-xs font-semibold text-slate-700 bg-[#F8F8F6] hover:bg-slate-200 rounded-full cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 text-xs font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] rounded-full cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{saving ? 'Saving...' : 'Save Resource Guide'}</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-[#F8F8F6] text-[11px] font-bold text-slate-600">
                      <th className="py-3 px-4">Resource Guide</th>
                      <th className="py-3 px-3">Category</th>
                      <th className="py-3 px-3">Target Country</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {cms.resources.map((item, idx) => (
                      <tr key={item.id} className="hover:bg-[#F8F8F6]">
                        <td className="py-3 px-4">
                          <p className="font-bold text-[#0E1E25]">{item.title}</p>
                          <p className="text-[11px] text-slate-500">
                            {item.readTime} · {item.sections.length} sections
                          </p>
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap text-slate-700">
                          {item.category}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap text-slate-600">
                          {item.targetCountry}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap text-slate-600">
                          {item.publicationStatus}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => openEditResource(idx)}
                              className="p-1.5 text-slate-600 hover:text-[#2835D6] rounded-lg hover:bg-white cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteResource(idx)}
                              disabled={saving}
                              className="p-1.5 text-slate-500 hover:text-[#E31B23] rounded-lg hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
