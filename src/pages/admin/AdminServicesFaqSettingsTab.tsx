import React, { useState, useEffect } from 'react';
import { Save, Plus, Trash2, Pencil, X, CheckCircle2, RotateCcw } from 'lucide-react';
import type { ServiceData } from '../../data/siteContent';
import {
  isSafeExternalOrRelativeUrl,
  type CmsData,
  type FaqGroup,
  type SiteSettingsData,
} from '../../context/SiteDataContext';

interface AdminServicesFaqSettingsTabProps {
  cms: CmsData;
  onSaveCms: (nextCms: CmsData) => Promise<{ ok: boolean; error?: string }>;
  onResetCms: () => Promise<{ ok: boolean; error?: string }>;
}

function linesToArray(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export const AdminServicesFaqSettingsTab: React.FC<AdminServicesFaqSettingsTabProps> = ({
  cms,
  onSaveCms,
  onResetCms,
}) => {
  const [subTab, setSubTab] = useState<'settings' | 'services' | 'faqs'>('settings');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Settings form state
  const [settingsDraft, setSettingsDraft] = useState<SiteSettingsData>(() =>
    structuredClone(cms.siteSettings)
  );

  // Service editing state
  const [editServiceIdx, setEditServiceIdx] = useState<number | null>(null);
  const [serviceDraft, setServiceDraft] = useState<ServiceData | null>(null);

  // FAQs editing state
  const [faqsDraft, setFaqsDraft] = useState<FaqGroup[]>(() => structuredClone(cms.faqs));
  const [newCategoryName, setNewCategoryName] = useState('');

  useEffect(() => {
    setSettingsDraft(structuredClone(cms.siteSettings));
    setFaqsDraft(structuredClone(cms.faqs));
  }, [cms.siteSettings, cms.faqs]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSafeExternalOrRelativeUrl(settingsDraft.partnerGermany.url)) {
      setNotice({
        type: 'error',
        text: 'Partner URL must start with https://, http://, or /.',
      });
      return;
    }

    setSaving(true);
    const res = await onSaveCms({ ...cms, siteSettings: settingsDraft });
    setSaving(false);
    if (res.ok) {
      setNotice({
        type: 'success',
        text: 'Site settings, contact desk details, and Germany partner banner updated live.',
      });
    } else {
      setNotice({ type: 'error', text: res.error || 'Failed to save site settings.' });
    }
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editServiceIdx === null || !serviceDraft) return;
    const nextServices = [...cms.services];
    nextServices[editServiceIdx] = serviceDraft;

    setSaving(true);
    const res = await onSaveCms({ ...cms, services: nextServices });
    setSaving(false);
    if (res.ok) {
      setNotice({ type: 'success', text: `Updated service "${serviceDraft.title}".` });
      setEditServiceIdx(null);
      setServiceDraft(null);
    } else {
      setNotice({ type: 'error', text: res.error || 'Could not update service.' });
    }
  };

  const handleSaveFaqs = async () => {
    const cleaned = faqsDraft
      .map((g) => ({
        category: g.category.trim(),
        items: g.items
          .map((it) => ({ question: it.question.trim(), answer: it.answer.trim() }))
          .filter((it) => it.question && it.answer),
      }))
      .filter((g) => g.category);

    setSaving(true);
    const res = await onSaveCms({ ...cms, faqs: cleaned });
    setSaving(false);
    if (res.ok) {
      setNotice({ type: 'success', text: 'FAQs saved and synced to the public FAQ page.' });
    } else {
      setNotice({ type: 'error', text: res.error || 'Could not save FAQs.' });
    }
  };

  const handleAddFaqCategory = () => {
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;
    setFaqsDraft([
      ...faqsDraft,
      {
        category: trimmed,
        items: [{ question: '', answer: '' }],
      },
    ]);
    setNewCategoryName('');
  };

  const handleResetAll = async () => {
    setSaving(true);
    const res = await onResetCms();
    setSaving(false);
    if (res.ok) {
      setNotice({
        type: 'success',
        text: 'All CMS content has been restored to Gradsail Global blueprint defaults.',
      });
    } else {
      setNotice({ type: 'error', text: res.error || 'Reset failed.' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#2835D6]">Global Configuration</p>
          <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0E1E25] mt-1">
            Services, FAQs &amp; Site Settings
          </h1>
        </div>

        <div className="inline-flex items-center p-1 bg-white border border-slate-200 rounded-xl">
          <button
            type="button"
            onClick={() => setSubTab('settings')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'settings'
                ? 'bg-[#0E1E25] text-white'
                : 'text-slate-600 hover:text-[#0E1E25]'
            }`}
          >
            Site Settings &amp; Partner
          </button>
          <button
            type="button"
            onClick={() => setSubTab('services')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'services'
                ? 'bg-[#0E1E25] text-white'
                : 'text-slate-600 hover:text-[#0E1E25]'
            }`}
          >
            6 Core Services
          </button>
          <button
            type="button"
            onClick={() => setSubTab('faqs')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'faqs'
                ? 'bg-[#0E1E25] text-white'
                : 'text-slate-600 hover:text-[#0E1E25]'
            }`}
          >
            FAQs ({faqsDraft.reduce((acc, g) => acc + g.items.length, 0)})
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

      {/* SUBTAB 1: SITE SETTINGS & GERMANY PARTNER */}
      {subTab === 'settings' && (
        <form onSubmit={handleSaveSettings} className="space-y-6">
          {/* Germany Partner Highlight Banner Config */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <h2 className="font-serif-display text-xl font-bold text-[#0E1E25]">
                  Partner in Germany Section (Above Footer)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Controls the highlighted partner banner rendered directly above the site footer.
                </p>
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-bold text-[#0E1E25] cursor-pointer">
                <input
                  type="checkbox"
                  checked={settingsDraft.partnerGermany.enabled}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      partnerGermany: {
                        ...settingsDraft.partnerGermany,
                        enabled: e.target.checked,
                      },
                    })
                  }
                  className="w-4 h-4 accent-[#2835D6]"
                />
                <span>Show Banner Above Footer</span>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                  Section Heading
                </label>
                <input
                  type="text"
                  value={settingsDraft.partnerGermany.heading}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      partnerGermany: {
                        ...settingsDraft.partnerGermany,
                        heading: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                  Partner Website URL
                </label>
                <input
                  type="url"
                  value={settingsDraft.partnerGermany.url}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      partnerGermany: {
                        ...settingsDraft.partnerGermany,
                        url: e.target.value,
                      },
                    })
                  }
                  placeholder="https://juristradehub.de/"
                  className="w-full px-3 py-2 text-sm font-mono rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">Badge Label</label>
                <input
                  type="text"
                  value={settingsDraft.partnerGermany.badgeLabel}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      partnerGermany: {
                        ...settingsDraft.partnerGermany,
                        badgeLabel: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                  Action Button Label
                </label>
                <input
                  type="text"
                  value={settingsDraft.partnerGermany.ctaLabel}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      partnerGermany: {
                        ...settingsDraft.partnerGermany,
                        ctaLabel: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>
            </div>
          </div>

          {/* Contact Info & Advisory Hours */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="pb-4 border-b border-slate-100">
              <h2 className="font-serif-display text-xl font-bold text-[#0E1E25]">
                Advisory Hours &amp; Official Contact Information
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Published on the Contact Desk page and site Footer. Leave fields blank to keep transparent pending-launch notices.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                  Advisory Hours
                </label>
                <input
                  type="text"
                  value={settingsDraft.contact.counselingHours}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      contact: { ...settingsDraft.contact, counselingHours: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                  Official Admissions Email
                </label>
                <input
                  type="email"
                  value={settingsDraft.contact.email}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      contact: { ...settingsDraft.contact, email: e.target.value },
                    })
                  }
                  placeholder="admissions@gradsailglobal.com"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                  Counseling Desk Phone
                </label>
                <input
                  type="text"
                  value={settingsDraft.contact.phone}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      contact: { ...settingsDraft.contact, phone: e.target.value },
                    })
                  }
                  placeholder="+91 98765 43210"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                  WhatsApp Business Line
                </label>
                <input
                  type="text"
                  value={settingsDraft.contact.whatsapp}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      contact: { ...settingsDraft.contact, whatsapp: e.target.value },
                    })
                  }
                  placeholder="+91 98765 43210"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                Office Address
              </label>
              <textarea
                rows={2}
                value={settingsDraft.contact.officeAddress}
                onChange={(e) =>
                  setSettingsDraft({
                    ...settingsDraft,
                    contact: { ...settingsDraft.contact, officeAddress: e.target.value },
                  })
                }
                placeholder="Enter office street address, city, and appointment note..."
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">Brand Tagline</label>
                <input
                  type="text"
                  value={settingsDraft.tagline}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, tagline: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">Brand Promise</label>
                <input
                  type="text"
                  value={settingsDraft.brandPromise}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, brandPromise: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={handleResetAll}
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-600 hover:text-[#E31B23] bg-[#F8F8F6] hover:bg-red-50 rounded-full transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Blueprint Defaults</span>
              </button>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 text-xs font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] disabled:opacity-60 rounded-full cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{saving ? 'Saving...' : 'Save Site Settings'}</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* SUBTAB 2: 6 CORE SERVICES */}
      {subTab === 'services' && (
        <div className="space-y-4">
          {serviceDraft && editServiceIdx !== null ? (
            <form
              onSubmit={handleSaveService}
              className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <h2 className="font-serif-display text-xl font-bold text-[#0E1E25]">
                  Edit {serviceDraft.number}. {serviceDraft.title}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setEditServiceIdx(null);
                    setServiceDraft(null);
                  }}
                  className="p-2 text-slate-500 hover:text-[#0E1E25] rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                    Full Service Title
                  </label>
                  <input
                    type="text"
                    required
                    value={serviceDraft.title}
                    onChange={(e) => setServiceDraft({ ...serviceDraft, title: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                    Navigation Short Label
                  </label>
                  <input
                    type="text"
                    required
                    value={serviceDraft.navTitle}
                    onChange={(e) => setServiceDraft({ ...serviceDraft, navTitle: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                  Primary Service Summary
                </label>
                <textarea
                  rows={2}
                  value={serviceDraft.blueprintSummary}
                  onChange={(e) =>
                    setServiceDraft({ ...serviceDraft, blueprintSummary: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                  Detailed Overview
                </label>
                <textarea
                  rows={3}
                  value={serviceDraft.overview}
                  onChange={(e) => setServiceDraft({ ...serviceDraft, overview: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                    Student Requirements (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={serviceDraft.studentRequirements.join('\n')}
                    onChange={(e) =>
                      setServiceDraft({
                        ...serviceDraft,
                        studentRequirements: linesToArray(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                    Preparation Checklist (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={serviceDraft.preparationChecklist.join('\n')}
                    onChange={(e) =>
                      setServiceDraft({
                        ...serviceDraft,
                        preparationChecklist: linesToArray(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                  Optional Regulatory / Compliance Disclaimer
                </label>
                <textarea
                  rows={2}
                  value={serviceDraft.regulatoryDisclaimer || ''}
                  onChange={(e) =>
                    setServiceDraft({
                      ...serviceDraft,
                      regulatoryDisclaimer: e.target.value || undefined,
                    })
                  }
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setEditServiceIdx(null);
                    setServiceDraft(null);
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
                  <span>{saving ? 'Saving...' : 'Save Service'}</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cms.services.map((svc, idx) => (
                <div
                  key={svc.slug}
                  className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-[#2835D6]">{svc.number}</span>
                      <span className="font-mono text-[11px] text-slate-400">/{svc.slug}</span>
                    </div>
                    <h2 className="font-serif-display text-lg font-bold text-[#0E1E25]">
                      {svc.title}
                    </h2>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {svc.blueprintSummary}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setEditServiceIdx(idx);
                        setServiceDraft(structuredClone(svc));
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-[#0E1E25] bg-[#D8F48C] hover:bg-[#CBEB78] rounded-full cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit Service</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 3: FAQS MANAGER */}
      {subTab === 'faqs' && (
        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="New FAQ category name (e.g., German APS & Blocked Accounts)"
                className="flex-1 px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
              />
              <button
                type="button"
                onClick={handleAddFaqCategory}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#0E1E25] bg-[#D8F48C] hover:bg-[#CBEB78] rounded-xl whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Category</span>
              </button>
            </div>
            <button
              type="button"
              onClick={handleSaveFaqs}
              disabled={saving}
              className="inline-flex items-center justify-center gap-1.5 px-6 py-2 text-xs font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] rounded-full whitespace-nowrap cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Saving...' : 'Save All FAQs'}</span>
            </button>
          </div>

          {faqsDraft.map((group, gIdx) => (
            <div
              key={`${group.category}-${gIdx}`}
              className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <input
                  type="text"
                  value={group.category}
                  onChange={(e) => {
                    const next = [...faqsDraft];
                    next[gIdx] = { ...group, category: e.target.value };
                    setFaqsDraft(next);
                  }}
                  className="font-serif-display text-lg font-bold text-[#0E1E25] bg-transparent outline-none flex-1"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...faqsDraft];
                      next[gIdx] = {
                        ...group,
                        items: [...group.items, { question: '', answer: '' }],
                      };
                      setFaqsDraft(next);
                    }}
                    className="text-xs font-bold text-[#2835D6] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    + Add Question
                  </button>
                  <button
                    type="button"
                    onClick={() => setFaqsDraft(faqsDraft.filter((_, idx) => idx !== gIdx))}
                    className="p-1.5 text-slate-400 hover:text-[#E31B23] rounded-lg hover:bg-red-50 cursor-pointer"
                    title="Delete category"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {group.items.map((item, iIdx) => (
                  <div
                    key={iIdx}
                    className="p-4 rounded-xl bg-[#F8F8F6] border border-slate-200/80 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={item.question}
                        onChange={(e) => {
                          const next = [...faqsDraft];
                          const items = [...group.items];
                          items[iIdx] = { ...item, question: e.target.value };
                          next[gIdx] = { ...group, items };
                          setFaqsDraft(next);
                        }}
                        placeholder="Question"
                        className="flex-1 px-3 py-1.5 text-xs font-bold text-[#0E1E25] rounded-lg border border-slate-200 bg-white outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...faqsDraft];
                          next[gIdx] = {
                            ...group,
                            items: group.items.filter((_, idx) => idx !== iIdx),
                          };
                          setFaqsDraft(next);
                        }}
                        className="p-1.5 text-slate-400 hover:text-[#E31B23] cursor-pointer"
                        title="Remove question"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={item.answer}
                      onChange={(e) => {
                        const next = [...faqsDraft];
                        const items = [...group.items];
                        items[iIdx] = { ...item, answer: e.target.value };
                        next[gIdx] = { ...group, items };
                        setFaqsDraft(next);
                      }}
                      placeholder="Answer"
                      className="w-full px-3 py-2 text-xs text-slate-700 rounded-lg border border-slate-200 bg-white outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
