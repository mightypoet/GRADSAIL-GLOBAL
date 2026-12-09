import React from 'react';
import {
  Users,
  Clock,
  Globe2,
  BookOpen,
  Award,
  FileText,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import type { CmsData, LeadRecord, LeadStatus } from '../../context/SiteDataContext';

export type AdminTabId =
  | 'overview'
  | 'leads'
  | 'destinations'
  | 'courses'
  | 'scholarships'
  | 'settings';

interface AdminOverviewTabProps {
  cms: CmsData;
  leads: LeadRecord[];
  leadsLoading: boolean;
  onRefreshLeads: () => void;
  onNavigateTab: (tab: AdminTabId) => void;
  onSelectLead: (leadId: string) => void;
}

export function getLeadDisplayName(lead: LeadRecord): string {
  const p = lead.payload || {};
  if (typeof p.fullName === 'string' && p.fullName.trim()) return p.fullName.trim();
  const joined = [p.firstName, p.lastName]
    .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
    .join(' ');
  return joined || 'Unnamed Student';
}

export function getLeadDestination(lead: LeadRecord): string {
  const p = lead.payload || {};
  const val = p.targetCountry || p.preferredCountry;
  return typeof val === 'string' && val.trim() ? val.trim() : 'Undecided';
}

export function getLeadTypeLabel(type: LeadRecord['type']): string {
  switch (type) {
    case 'counseling':
      return 'Counseling Booking';
    case 'eligibility':
      return 'Eligibility Assessment';
    case 'language-inquiry':
      return 'Language Coaching';
    case 'contact':
      return 'Contact Desk';
    default:
      return type;
  }
}

export function getStatusTextClass(status: LeadStatus): string {
  switch (status) {
    case 'New':
      return 'text-[#2835D6] bg-[#EFF6FF] border-[#2835D6]/20';
    case 'Contacted':
      return 'text-amber-800 bg-amber-50 border-amber-200';
    case 'Scheduled':
      return 'text-[#0E1E25] bg-[#D8F48C]/60 border-[#0E1E25]/15';
    case 'Enrolled':
      return 'text-emerald-800 bg-emerald-50 border-emerald-200';
    case 'Closed':
      return 'text-slate-600 bg-slate-100 border-slate-200';
  }
}

export const AdminOverviewTab: React.FC<AdminOverviewTabProps> = ({
  cms,
  leads,
  leadsLoading,
  onRefreshLeads,
  onNavigateTab,
  onSelectLead,
}) => {
  const pendingConsultations = leads.filter(
    (l) => l.status === 'New' || l.status === 'Contacted' || l.status === 'Scheduled'
  ).length;

  const metrics: {
    label: string;
    value: number;
    subtext: string;
    icon: React.FC<{ className?: string }>;
    targetTab: AdminTabId;
  }[] = [
    {
      label: 'Total Student Inquiries',
      value: leads.length,
      subtext: 'Across all site forms',
      icon: Users,
      targetTab: 'leads',
    },
    {
      label: 'Pending Consultations',
      value: pendingConsultations,
      subtext: 'New, contacted & scheduled',
      icon: Clock,
      targetTab: 'leads',
    },
    {
      label: 'Active Destinations',
      value: cms.destinations.length,
      subtext: 'Published country guides',
      icon: Globe2,
      targetTab: 'destinations',
    },
    {
      label: 'Course Pathways',
      value: cms.courses.length,
      subtext: 'Searchable degree listings',
      icon: BookOpen,
      targetTab: 'courses',
    },
    {
      label: 'Scholarships',
      value: cms.scholarships.length,
      subtext: 'Scholarship Desk entries',
      icon: Award,
      targetTab: 'scholarships',
    },
    {
      label: 'Resource Guides',
      value: cms.resources.length,
      subtext: 'Checklists & hub articles',
      icon: FileText,
      targetTab: 'scholarships',
    },
  ];

  const recentLeads = leads.slice(0, 8);

  const statusBreakdown: { status: LeadStatus; count: number }[] = (
    ['New', 'Contacted', 'Scheduled', 'Enrolled', 'Closed'] as LeadStatus[]
  ).map((status) => ({
    status,
    count: leads.filter((l) => l.status === status).length,
  }));

  return (
    <div className="space-y-8">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#2835D6]">Operations Dashboard</p>
          <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0E1E25] mt-1">
            Gradsail Global Overview
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onRefreshLeads}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0E1E25] bg-white border border-slate-200 hover:border-[#0E1E25]/30 rounded-full transition-colors whitespace-nowrap cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${leadsLoading ? 'animate-spin' : ''}`} />
            <span>Sync Leads</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('leads')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] rounded-full transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Open Student CRM</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 6 Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <button
              key={metric.label}
              type="button"
              onClick={() => onNavigateTab(metric.targetTab)}
              className="group text-left bg-white border border-slate-200 hover:border-[#2835D6]/40 rounded-2xl p-5 transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-slate-600">{metric.label}</p>
                  <p className="font-mono text-3xl font-bold text-[#0E1E25] tabular-nums">
                    {metric.value}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#F8F8F6] group-hover:bg-[#D8F48C] text-[#0E1E25] flex items-center justify-center transition-colors shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>{metric.subtext}</span>
                <span className="font-semibold text-[#2835D6] group-hover:translate-x-0.5 transition-transform">
                  Manage →
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Pipeline Summary + Recent Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Inquiries Feed */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-serif-display text-lg font-bold text-[#0E1E25]">
                Recent Student Inquiries
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Live submissions from counseling, eligibility, contact, and language forms
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('leads')}
              className="text-xs font-bold text-[#2835D6] hover:underline whitespace-nowrap cursor-pointer"
            >
              View All ({leads.length})
            </button>
          </div>

          {leadsLoading && leads.length === 0 ? (
            <div className="p-6 space-y-3">
              {[0, 1, 2, 3].map((row) => (
                <div key={row} className="h-11 rounded-lg bg-[#F8F8F6] animate-pulse" />
              ))}
            </div>
          ) : recentLeads.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="font-serif-display text-lg font-bold text-[#0E1E25]">
                No Student Inquiries Yet
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                When students submit the Book Free Consultation modal, Eligibility Assessment, Language Coaching form, or Contact form, their profiles will appear here immediately.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F8F8F6] text-[11px] font-bold text-slate-600">
                    <th className="py-2.5 px-5">Student</th>
                    <th className="py-2.5 px-4">Source</th>
                    <th className="py-2.5 px-4">Destination</th>
                    <th className="py-2.5 px-4">Status</th>
                    <th className="py-2.5 px-5 text-right">Submitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {recentLeads.map((lead) => {
                    const email = typeof lead.payload?.email === 'string' ? lead.payload.email : '';
                    return (
                      <tr
                        key={lead.id}
                        onClick={() => {
                          onSelectLead(lead.id);
                          onNavigateTab('leads');
                        }}
                        className="hover:bg-[#F8F8F6] transition-colors cursor-pointer"
                      >
                        <td className="py-3 px-5">
                          <p className="font-semibold text-[#0E1E25]">{getLeadDisplayName(lead)}</p>
                          <p className="text-[11px] text-slate-500">{email || lead.id}</p>
                        </td>
                        <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                          {getLeadTypeLabel(lead.type)}
                        </td>
                        <td className="py-3 px-4 text-[#0E1E25] font-medium whitespace-nowrap">
                          {getLeadDestination(lead)}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span
                            className={`inline-block px-2.5 py-0.5 text-[11px] font-bold rounded-md border ${getStatusTextClass(
                              lead.status
                            )}`}
                          >
                            {lead.status}
                          </span>
                        </td>
                        <td className="py-3 px-5 text-right font-mono text-[11px] text-slate-500 tabular-nums whitespace-nowrap">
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

        {/* Right Column: Lead Pipeline & Quick Publish Summary */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="font-serif-display text-lg font-bold text-[#0E1E25]">
              CRM Pipeline Status
            </h2>
            <div className="divide-y divide-slate-100">
              {statusBreakdown.map((item) => (
                <div
                  key={item.status}
                  className="py-2.5 flex items-center justify-between text-sm"
                >
                  <span className="text-slate-700 font-medium">{item.status}</span>
                  <span className="font-mono font-bold text-[#0E1E25] tabular-nums">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#F8F8F6] border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="font-serif-display text-lg font-bold text-[#0E1E25]">
              Live Content Modules
            </h2>
            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="flex items-center justify-between">
                <span>Core Services</span>
                <span className="font-mono font-bold text-[#0E1E25] tabular-nums">
                  {cms.services.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>FAQ Categories</span>
                <span className="font-mono font-bold text-[#0E1E25] tabular-nums">
                  {cms.faqs.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Germany Partner Banner</span>
                <span className="font-semibold text-[#0E1E25]">
                  {cms.siteSettings.partnerGermany.enabled ? 'Visible' : 'Hidden'}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('settings')}
              className="w-full py-2.5 px-4 text-xs font-bold text-[#0E1E25] bg-[#D8F48C] hover:bg-[#CBEB78] rounded-full transition-colors cursor-pointer"
            >
              Edit Site Settings &amp; Partner Banner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
