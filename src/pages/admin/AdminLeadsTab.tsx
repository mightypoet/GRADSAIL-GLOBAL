import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Download,
  RefreshCw,
  MessageSquarePlus,
  Trash2,
  X,
  Phone,
  Mail,
  Globe2,
  Calendar,
} from 'lucide-react';
import type { LeadRecord, LeadStatus } from '../../context/SiteDataContext';
import {
  getLeadDisplayName,
  getLeadDestination,
  getLeadTypeLabel,
  getStatusTextClass,
} from './AdminOverviewTab';

interface AdminLeadsTabProps {
  leads: LeadRecord[];
  leadsLoading: boolean;
  initialSelectedId: string | null;
  onRefreshLeads: () => Promise<void>;
  onUpdateLead: (
    id: string,
    patch: { status?: LeadStatus; noteText?: string }
  ) => Promise<{ ok: boolean; error?: string }>;
  onDeleteLead: (id: string) => Promise<{ ok: boolean; error?: string }>;
}

const ALL_STATUSES: ('All' | LeadStatus)[] = [
  'All',
  'New',
  'Contacted',
  'Scheduled',
  'Enrolled',
  'Closed',
];

function escapeCsvCell(value: unknown): string {
  const raw = value === null || value === undefined ? '' : String(value);
  // Mitigate spreadsheet formula injection (=, +, -, @, tab, CR)
  const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export const AdminLeadsTab: React.FC<AdminLeadsTabProps> = ({
  leads,
  leadsLoading,
  initialSelectedId,
  onRefreshLeads,
  onUpdateLead,
  onDeleteLead,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | LeadStatus>('All');
  const [destinationFilter, setDestinationFilter] = useState('All');
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(initialSelectedId);
  const [noteInput, setNoteInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (initialSelectedId) {
      setSelectedLeadId(initialSelectedId);
    }
  }, [initialSelectedId]);

  const destinationOptions = useMemo(() => {
    const set = new Set<string>();
    leads.forEach((l) => set.add(getLeadDestination(l)));
    return ['All', ...Array.from(set).sort()];
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchStatus = statusFilter === 'All' || lead.status === statusFilter;
      const dest = getLeadDestination(lead);
      const matchDest = destinationFilter === 'All' || dest === destinationFilter;
      if (!matchStatus || !matchDest) return false;
      if (!q) return true;
      const name = getLeadDisplayName(lead).toLowerCase();
      const email = String(lead.payload?.email || '').toLowerCase();
      const phone = String(lead.payload?.phone || '').toLowerCase();
      const course = String(
        lead.payload?.intendedCourse ||
          lead.payload?.preferredSubject ||
          lead.payload?.programTrack ||
          lead.payload?.inquiryTopic ||
          ''
      ).toLowerCase();
      return (
        lead.id.toLowerCase().includes(q) ||
        name.includes(q) ||
        email.includes(q) ||
        phone.includes(q) ||
        dest.toLowerCase().includes(q) ||
        course.includes(q)
      );
    });
  }, [leads, searchQuery, statusFilter, destinationFilter]);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) || null,
    [leads, selectedLeadId]
  );

  const handleStatusChange = async (id: string, nextStatus: LeadStatus) => {
    setSaving(true);
    setFeedback(null);
    const res = await onUpdateLead(id, { status: nextStatus });
    setSaving(false);
    if (res.ok) {
      setFeedback({ type: 'success', text: `Lead status updated to ${nextStatus}.` });
    } else {
      setFeedback({ type: 'error', text: res.error || 'Could not update lead status.' });
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || noteInput.trim().length < 2) return;
    setSaving(true);
    setFeedback(null);
    const res = await onUpdateLead(selectedLead.id, { noteText: noteInput.trim() });
    setSaving(false);
    if (res.ok) {
      setNoteInput('');
      setFeedback({ type: 'success', text: 'Counselor note saved.' });
    } else {
      setFeedback({ type: 'error', text: res.error || 'Could not save counselor note.' });
    }
  };

  const handleDelete = async (id: string) => {
    setSaving(true);
    setFeedback(null);
    const res = await onDeleteLead(id);
    setSaving(false);
    if (res.ok) {
      if (selectedLeadId === id) setSelectedLeadId(null);
      setFeedback({ type: 'success', text: `Lead ${id} deleted.` });
    } else {
      setFeedback({ type: 'error', text: res.error || 'Could not delete lead.' });
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Reference ID',
      'Submitted At',
      'Form Type',
      'Status',
      'Student Name',
      'Email',
      'Phone',
      'Destination',
      'Study Level / Track',
      'Intake',
      'Course / Message',
      'Counselor Notes Count',
    ];
    const rows = filteredLeads.map((lead) => {
      const p = lead.payload || {};
      const detail =
        p.intendedCourse || p.preferredSubject || p.programTrack || p.message || p.notes || '';
      const level = p.intendedDegreeLevel || p.studyLevel || p.currentProficiency || '';
      const intake = p.preferredIntake || p.studyIntake || '';
      return [
        lead.id,
        lead.createdAt,
        getLeadTypeLabel(lead.type),
        lead.status,
        getLeadDisplayName(lead),
        p.email || '',
        p.phone || '',
        getLeadDestination(lead),
        level,
        intake,
        detail,
        lead.counselorNotes.length,
      ]
        .map(escapeCsvCell)
        .join(',');
    });
    const csvContent = [headers.map(escapeCsvCell).join(','), ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `gradsail-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#2835D6]">Counseling Desk CRM</p>
          <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0E1E25] mt-1">
            Student Leads &amp; Inquiries
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onRefreshLeads()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0E1E25] bg-white border border-slate-200 hover:border-[#0E1E25]/30 rounded-full transition-colors whitespace-nowrap cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${leadsLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredLeads.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#0E1E25] bg-[#D8F48C] hover:bg-[#CBEB78] disabled:opacity-50 rounded-full transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV ({filteredLeads.length})</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`px-4 py-3 rounded-xl text-xs font-semibold flex items-center justify-between border ${
            feedback.type === 'success'
              ? 'bg-[#D8F48C]/35 border-[#0E1E25]/15 text-[#0E1E25]'
              : 'bg-red-50 border-red-200 text-[#E31B23]'
          }`}
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="p-1 hover:opacity-70 cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by student name, email, phone, destination, course, or ID..."
              aria-label="Search student leads"
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none"
            />
          </div>

          <select
            value={destinationFilter}
            onChange={(e) => setDestinationFilter(e.target.value)}
            aria-label="Filter leads by destination"
            className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-[#F8F8F6] text-[#0E1E25] outline-none focus:border-[#2835D6]"
          >
            {destinationOptions.map((dest) => (
              <option key={dest} value={dest}>
                {dest === 'All' ? 'All Destinations' : dest}
              </option>
            ))}
          </select>
        </div>

        {/* Status Segmented Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          {ALL_STATUSES.map((status) => {
            const count =
              status === 'All'
                ? leads.length
                : leads.filter((l) => l.status === status).length;
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#0E1E25] text-white'
                    : 'bg-[#F8F8F6] text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                {status}{' '}
                <span className={`font-mono tabular-nums ml-1 ${active ? 'text-[#D8F48C]' : 'text-slate-500'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Leads Table + Detail Drawer */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div
          className={`${
            selectedLead ? 'xl:col-span-7' : 'xl:col-span-12'
          } bg-white border border-slate-200 rounded-2xl overflow-hidden`}
        >
          {filteredLeads.length === 0 ? (
            <div className="p-12 text-center space-y-2">
              <p className="font-serif-display text-lg font-bold text-[#0E1E25]">
                No matching student leads
              </p>
              <p className="text-xs text-slate-500">
                Try clearing your filters or submit a counseling booking on the public site to test live capture.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F8F8F6] text-[11px] font-bold text-slate-600">
                    <th className="py-3 px-4">Student &amp; Contact</th>
                    <th className="py-3 px-3">Destination</th>
                    <th className="py-3 px-3">Source</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-4 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredLeads.map((lead) => {
                    const isSelected = selectedLead?.id === lead.id;
                    const email = String(lead.payload?.email || '');
                    const phone = String(lead.payload?.phone || '');
                    return (
                      <tr
                        key={lead.id}
                        onClick={() => setSelectedLeadId(lead.id)}
                        className={`transition-colors cursor-pointer ${
                          isSelected ? 'bg-[#D8F48C]/25' : 'hover:bg-[#F8F8F6]'
                        }`}
                      >
                        <td className="py-3 px-4">
                          <p className="font-bold text-[#0E1E25]">{getLeadDisplayName(lead)}</p>
                          <p className="text-[11px] text-slate-500">
                            {email} {phone ? `· ${phone}` : ''}
                          </p>
                        </td>
                        <td className="py-3 px-3 font-medium text-[#0E1E25] whitespace-nowrap">
                          {getLeadDestination(lead)}
                        </td>
                        <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                          {getLeadTypeLabel(lead.type)}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                          <select
                            aria-label={`Change status for ${getLeadDisplayName(lead)}`}
                            value={lead.status}
                            disabled={saving}
                            onChange={(e) =>
                              handleStatusChange(lead.id, e.target.value as LeadStatus)
                            }
                            className={`px-2 py-1 text-[11px] font-bold rounded-md border outline-none cursor-pointer ${getStatusTextClass(
                              lead.status
                            )}`}
                          >
                            {(['New', 'Contacted', 'Scheduled', 'Enrolled', 'Closed'] as LeadStatus[]).map(
                              (st) => (
                                <option key={st} value={st} className="bg-white text-[#0E1E25]">
                                  {st}
                                </option>
                              )
                            )}
                          </select>
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-[11px] text-slate-500 tabular-nums whitespace-nowrap">
                          {new Date(lead.createdAt).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Selected Lead Inspector */}
        {selectedLead && (
          <div className="xl:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <p className="font-mono text-[11px] text-slate-500">{selectedLead.id}</p>
                <h2 className="font-serif-display text-xl font-bold text-[#0E1E25] mt-0.5">
                  {getLeadDisplayName(selectedLead)}
                </h2>
                <p className="text-xs text-[#2835D6] font-semibold mt-1">
                  {getLeadTypeLabel(selectedLead.type)}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleDelete(selectedLead.id)}
                  disabled={saving}
                  title="Delete lead"
                  className="p-2 text-slate-400 hover:text-[#E31B23] rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedLeadId(null)}
                  title="Close panel"
                  className="p-2 text-slate-400 hover:text-[#0E1E25] rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#F8F8F6] space-y-1">
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <Mail className="w-3.5 h-3.5 text-[#2835D6]" /> Email
                </span>
                <p className="font-semibold text-[#0E1E25] break-all">
                  {String(selectedLead.payload?.email || 'Not provided')}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F8F6] space-y-1">
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <Phone className="w-3.5 h-3.5 text-[#2835D6]" /> Phone / WhatsApp
                </span>
                <p className="font-semibold text-[#0E1E25]">
                  {String(selectedLead.payload?.phone || 'Not provided')}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F8F6] space-y-1">
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <Globe2 className="w-3.5 h-3.5 text-[#2835D6]" /> Destination
                </span>
                <p className="font-semibold text-[#0E1E25]">{getLeadDestination(selectedLead)}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F8F6] space-y-1">
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <Calendar className="w-3.5 h-3.5 text-[#2835D6]" /> Submitted
                </span>
                <p className="font-mono text-[11px] font-semibold text-[#0E1E25]">
                  {new Date(selectedLead.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Status Switcher */}
            <div className="space-y-2">
              <label
                htmlFor="crm-detail-status"
                className="block text-xs font-bold text-[#0E1E25]"
              >
                Pipeline Status
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(['New', 'Contacted', 'Scheduled', 'Enrolled', 'Closed'] as LeadStatus[]).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      disabled={saving}
                      onClick={() => handleStatusChange(selectedLead.id, st)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                        selectedLead.status === st
                          ? 'bg-[#2835D6] text-white border-[#2835D6]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-[#2835D6]/50'
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Submission Details */}
            <div className="space-y-2 pt-3 border-t border-slate-100">
              <p className="text-xs font-bold text-[#0E1E25]">Submitted Application Details</p>
              <div className="bg-[#F8F8F6] rounded-xl p-4 space-y-2 text-xs">
                {Object.entries(selectedLead.payload || {})
                  .filter(
                    ([k, v]) =>
                      ![
                        'fullName',
                        'firstName',
                        'lastName',
                        'email',
                        'phone',
                        'privacyConsent',
                      ].includes(k) &&
                      v !== '' &&
                      v !== null &&
                      v !== undefined &&
                      (!Array.isArray(v) || v.length > 0)
                  )
                  .map(([key, val]) => (
                    <div key={key} className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span className="text-slate-500 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <span className="font-semibold text-[#0E1E25] sm:text-right break-words max-w-[65%]">
                        {Array.isArray(val) ? val.join(', ') : String(val)}
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Counselor Notes */}
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <p className="text-xs font-bold text-[#0E1E25]">
                Internal Counselor Notes ({selectedLead.counselorNotes.length})
              </p>

              <form onSubmit={handleAddNote} className="space-y-2">
                <textarea
                  rows={2}
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Log call summary, shortlisted universities, or follow-up reminder..."
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none resize-none"
                />
                <button
                  type="submit"
                  disabled={saving || noteInput.trim().length < 2}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] disabled:opacity-50 rounded-full transition-colors cursor-pointer"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  <span>Add Counselor Note</span>
                </button>
              </form>

              {selectedLead.counselorNotes.length === 0 ? (
                <p className="text-xs text-slate-500 italic">No counselor notes recorded yet.</p>
              ) : (
                <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                  {selectedLead.counselorNotes.map((note) => (
                    <div
                      key={note.id}
                      className="p-3 rounded-xl bg-[#F8F8F6] border border-slate-200/80 space-y-1"
                    >
                      <p className="text-xs text-[#0E1E25] leading-relaxed">{note.text}</p>
                      <p className="text-[10px] font-mono text-slate-500">
                        {note.author} · {new Date(note.createdAt).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
