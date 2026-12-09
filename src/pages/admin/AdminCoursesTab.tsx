import React, { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, Save, X, Search, CheckCircle2 } from 'lucide-react';
import type { CoursePathwayItem } from '../../data/siteContent';
import type { CmsData } from '../../context/SiteDataContext';

interface AdminCoursesTabProps {
  cms: CmsData;
  onSaveCms: (nextCms: CmsData) => Promise<{ ok: boolean; error?: string }>;
}

const DEGREE_LEVELS: CoursePathwayItem['degreeLevel'][] = [
  'Undergraduate',
  'Postgraduate',
  'Doctoral / PhD',
  'Diploma / Foundation',
];

function createBlankCourse(defaultCountry: string, defaultSlug: string): CoursePathwayItem {
  return {
    id: `course-${Date.now()}`,
    title: '',
    country: defaultCountry,
    countrySlug: defaultSlug,
    degreeLevel: 'Postgraduate',
    subjectCategory: 'STEM',
    duration: '1 to 2 Years Full-Time',
    tuitionFee: '',
    eligibilityCriteria: '',
    universityContext: '',
    languageRequirement: 'IELTS Academic 6.5 / PTE Equivalent',
    intakeOptions: 'September / January',
    description: '',
  };
}

export const AdminCoursesTab: React.FC<AdminCoursesTabProps> = ({ cms, onSaveCms }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('All');
  const [editingIndex, setEditingIndex] = useState<number | 'new' | null>(null);
  const [draft, setDraft] = useState<CoursePathwayItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const countryOptions = useMemo(() => {
    const names = new Set<string>(cms.destinations.map((d) => d.name));
    cms.courses.forEach((c) => names.add(c.country));
    return ['All', ...Array.from(names)];
  }, [cms.destinations, cms.courses]);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cms.courses
      .map((course, index) => ({ course, index }))
      .filter(({ course }) => {
        const matchCountry = countryFilter === 'All' || course.country === countryFilter;
        const matchQuery =
          !q ||
          course.title.toLowerCase().includes(q) ||
          course.subjectCategory.toLowerCase().includes(q) ||
          course.country.toLowerCase().includes(q) ||
          (course.tuitionFee || '').toLowerCase().includes(q);
        return matchCountry && matchQuery;
      });
  }, [cms.courses, searchQuery, countryFilter]);

  const openCreate = () => {
    const firstDest = cms.destinations[0];
    setEditingIndex('new');
    setDraft(
      createBlankCourse(firstDest?.name || 'United Kingdom', firstDest?.slug || 'united-kingdom')
    );
    setNotice(null);
  };

  const openEdit = (index: number) => {
    setEditingIndex(index);
    setDraft(structuredClone(cms.courses[index]));
    setNotice(null);
  };

  const handleCountrySelect = (countryName: string) => {
    if (!draft) return;
    const matched = cms.destinations.find((d) => d.name === countryName);
    setDraft({
      ...draft,
      country: countryName,
      countrySlug:
        matched?.slug ||
        countryName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, ''),
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    if (!draft.title.trim()) {
      setNotice({ type: 'error', text: 'Course title is required.' });
      return;
    }

    const cleanItem: CoursePathwayItem = {
      ...draft,
      id: draft.id || `course-${Date.now()}`,
      title: draft.title.trim(),
      subjectCategory: draft.subjectCategory.trim() || 'General Studies',
      duration: draft.duration.trim() || 'Full-Time',
      tuitionFee: draft.tuitionFee?.trim() || '',
      eligibilityCriteria: draft.eligibilityCriteria?.trim() || '',
      universityContext: draft.universityContext.trim(),
      languageRequirement: draft.languageRequirement.trim(),
      intakeOptions: draft.intakeOptions.trim(),
      description: draft.description.trim(),
    };

    const nextCourses = [...cms.courses];
    if (editingIndex === 'new') {
      nextCourses.unshift(cleanItem);
    } else if (typeof editingIndex === 'number') {
      nextCourses[editingIndex] = cleanItem;
    }

    setSaving(true);
    const res = await onSaveCms({ ...cms, courses: nextCourses });
    setSaving(false);

    if (res.ok) {
      setNotice({
        type: 'success',
        text: `Course "${cleanItem.title}" saved to the Course & Pathway Finder.`,
      });
      setEditingIndex(null);
      setDraft(null);
    } else {
      setNotice({ type: 'error', text: res.error || 'Could not save course.' });
    }
  };

  const handleDelete = async (index: number) => {
    const removed = cms.courses[index];
    const nextCourses = cms.courses.filter((_, idx) => idx !== index);
    setSaving(true);
    const res = await onSaveCms({ ...cms, courses: nextCourses });
    setSaving(false);
    if (res.ok) {
      setNotice({ type: 'success', text: `Deleted course "${removed.title}".` });
    } else {
      setNotice({ type: 'error', text: res.error || 'Could not delete course.' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#2835D6]">Academic Catalog</p>
          <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0E1E25] mt-1">
            Course &amp; Pathway Finder Manager
          </h1>
        </div>
        {!draft && (
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] rounded-full transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Course Pathway</span>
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
          className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <h2 className="font-serif-display text-xl font-bold text-[#0E1E25]">
              {editingIndex === 'new' ? 'Add Course Pathway' : `Edit ${draft.title}`}
            </h2>
            <button
              type="button"
              onClick={() => {
                setEditingIndex(null);
                setDraft(null);
              }}
              className="p-2 text-slate-500 hover:text-[#0E1E25] rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">Course Title *</label>
              <input
                type="text"
                required
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                placeholder="e.g., MSc Artificial Intelligence & Robotics"
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">Country *</label>
              <select
                value={draft.country}
                onChange={(e) => handleCountrySelect(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none"
              >
                {cms.destinations.map((d) => (
                  <option key={d.slug} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">Degree Level *</label>
              <select
                value={draft.degreeLevel}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    degreeLevel: e.target.value as CoursePathwayItem['degreeLevel'],
                  })
                }
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
              >
                {DEGREE_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                Subject Category *
              </label>
              <input
                type="text"
                required
                list="admin-subject-categories"
                value={draft.subjectCategory}
                onChange={(e) => setDraft({ ...draft, subjectCategory: e.target.value })}
                placeholder="e.g., Data Science & AI"
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
              />
              <datalist id="admin-subject-categories">
                {Array.from(new Set(cms.courses.map((c) => c.subjectCategory).filter(Boolean))).map(
                  (cat) => (
                    <option key={cat} value={cat} />
                  )
                )}
              </datalist>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">Duration *</label>
              <input
                type="text"
                required
                value={draft.duration}
                onChange={(e) => setDraft({ ...draft, duration: e.target.value })}
                placeholder="e.g., 1 Year Full-Time"
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                Indicative Tuition Fee
              </label>
              <input
                type="text"
                value={draft.tuitionFee || ''}
                onChange={(e) => setDraft({ ...draft, tuitionFee: e.target.value })}
                placeholder="e.g., £24,000 – £32,000 / year or Public Tuition-Free"
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                Eligibility Criteria
              </label>
              <input
                type="text"
                value={draft.eligibilityCriteria || ''}
                onChange={(e) => setDraft({ ...draft, eligibilityCriteria: e.target.value })}
                placeholder="e.g., Bachelor's degree (60%+ / 2:1) + IELTS 6.5"
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                University Context
              </label>
              <input
                type="text"
                value={draft.universityContext}
                onChange={(e) => setDraft({ ...draft, universityContext: e.target.value })}
                placeholder="e.g., Russell Group & TU9"
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">
                Language Requirement
              </label>
              <input
                type="text"
                value={draft.languageRequirement}
                onChange={(e) => setDraft({ ...draft, languageRequirement: e.target.value })}
                placeholder="e.g., IELTS Academic / PTE"
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0E1E25] mb-1">Intakes</label>
              <input
                type="text"
                value={draft.intakeOptions}
                onChange={(e) => setDraft({ ...draft, intakeOptions: e.target.value })}
                placeholder="e.g., September / January"
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0E1E25] mb-1">
              Program Description *
            </label>
            <textarea
              rows={3}
              required
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={() => {
                setEditingIndex(null);
                setDraft(null);
              }}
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
              <span>{saving ? 'Saving...' : 'Save Course'}</span>
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses by title, subject, country, or tuition..."
                className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none"
              />
            </div>
            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-[#F8F8F6] text-[#0E1E25] outline-none"
            >
              {countryOptions.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Countries' : c}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F8F8F6] text-[11px] font-bold text-slate-600">
                    <th className="py-3 px-4">Course Title</th>
                    <th className="py-3 px-3">Country</th>
                    <th className="py-3 px-3">Degree &amp; Duration</th>
                    <th className="py-3 px-3">Tuition / Eligibility</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredCourses.map(({ course, index }) => (
                    <tr key={course.id} className="hover:bg-[#F8F8F6] transition-colors">
                      <td className="py-3 px-4">
                        <p className="font-bold text-[#0E1E25]">{course.title}</p>
                        <p className="text-[11px] text-slate-500">{course.subjectCategory}</p>
                      </td>
                      <td className="py-3 px-3 font-medium text-[#0E1E25] whitespace-nowrap">
                        {course.country}
                      </td>
                      <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                        {course.degreeLevel} · {course.duration}
                      </td>
                      <td className="py-3 px-3 text-slate-600 max-w-xs">
                        <p className="truncate font-medium text-[#0E1E25]">
                          {course.tuitionFee || 'Verified during shortlisting'}
                        </p>
                        <p className="truncate text-[11px] text-slate-500">
                          {course.eligibilityCriteria || course.languageRequirement}
                        </p>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(index)}
                            className="p-1.5 text-slate-600 hover:text-[#2835D6] rounded-lg hover:bg-white cursor-pointer"
                            title="Edit course"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(index)}
                            disabled={saving}
                            className="p-1.5 text-slate-500 hover:text-[#E31B23] rounded-lg hover:bg-red-50 cursor-pointer"
                            title="Delete course"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredCourses.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-slate-500">
                        No courses match your search filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
