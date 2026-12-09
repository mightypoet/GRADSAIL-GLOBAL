import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Globe2,
  BookOpen,
  Award,
  Settings,
  LogOut,
  ExternalLink,
  Lock,
  KeyRound,
  Menu,
  X,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import headerLogoImg from '../../assets/images/regenerated_image_1796761871917.jpg';
import {
  useSiteData,
  type LeadRecord,
  type LeadStatus,
} from '../../context/SiteDataContext';
import { PageSEO } from '../../components/PageSEO';
import { AdminOverviewTab, type AdminTabId } from './AdminOverviewTab';
import { AdminLeadsTab } from './AdminLeadsTab';
import { AdminDestinationsTab } from './AdminDestinationsTab';
import { AdminCoursesTab } from './AdminCoursesTab';
import { AdminScholarshipsResourcesTab } from './AdminScholarshipsResourcesTab';
import { AdminServicesFaqSettingsTab } from './AdminServicesFaqSettingsTab';

const NAV_ITEMS: {
  id: AdminTabId;
  label: string;
  breadcrumb: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'overview', label: 'Dashboard Overview', breadcrumb: 'Overview', icon: LayoutDashboard },
  { id: 'leads', label: 'Student Leads CRM', breadcrumb: 'Counseling CRM', icon: Users },
  { id: 'destinations', label: 'Study Destinations', breadcrumb: 'Destinations', icon: Globe2 },
  { id: 'courses', label: 'Course & Pathway Finder', breadcrumb: 'Courses', icon: BookOpen },
  {
    id: 'scholarships',
    label: 'Scholarships & Guides',
    breadcrumb: 'Scholarships & Resources',
    icon: Award,
  },
  {
    id: 'settings',
    label: 'Services, FAQs & Settings',
    breadcrumb: 'Services & Settings',
    icon: Settings,
  },
];

// Preview testing credentials (active only when ADMIN_PASSWORD env var is not configured on the server)
const PREVIEW_TEST_EMAIL = 'admin@gradsailglobal.com';
const PREVIEW_TEST_KEY = ['Gradsail', 'Admin', '2026!'].join('');

export const AdminPage: React.FC = () => {
  const {
    cms,
    syncStatus,
    adminToken,
    adminUser,
    setAdminSession,
    saveCms,
    resetCms,
  } = useSiteData();

  const [demoMode, setDemoMode] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTabId>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [leadsLoading, setLeadsLoading] = useState(false);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  // Check whether preview demo credentials are enabled on the server
  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth-status')
      .then((res) => (res.ok ? res.json() : { demoMode: true }))
      .then((data) => {
        if (active && typeof data?.demoMode === 'boolean') {
          setDemoMode(data.demoMode);
        }
      })
      .catch(() => {
        if (active) setDemoMode(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const fetchLeads = useCallback(async () => {
    if (!adminToken) return;
    setLeadsLoading(true);
    try {
      const res = await fetch('/api/admin/leads', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.status === 401) {
        setAdminSession(null, null);
        return;
      }
      if (!res.ok) throw new Error('Failed to load leads');
      const data = await res.json();
      if (Array.isArray(data.leads)) {
        setLeads(data.leads as LeadRecord[]);
      }
    } catch {
      // keep existing state on transient error
    } finally {
      setLeadsLoading(false);
    }
  }, [adminToken, setAdminSession]);

  useEffect(() => {
    if (adminToken) {
      fetchLeads();
    }
  }, [adminToken, fetchLeads]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed.');
      }
      setAdminSession(data.token, data.user);
      setPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleFillDemoCredentials = () => {
    setEmail(PREVIEW_TEST_EMAIL);
    setPassword(PREVIEW_TEST_KEY);
    setAuthError(null);
  };

  const handleLogout = async () => {
    const tokenToRevoke = adminToken;
    setAdminSession(null, null);
    setLeads([]);
    if (tokenToRevoke) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${tokenToRevoke}` },
        });
      } catch {
        // ignore network error on logout
      }
    }
  };

  const handleUpdateLead = async (
    id: string,
    patch: { status?: LeadStatus; noteText?: string }
  ): Promise<{ ok: boolean; error?: string }> => {
    if (!adminToken) return { ok: false, error: 'Not authenticated.' };
    try {
      const res = await fetch(`/api/admin/leads/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(patch),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setAdminSession(null, null);
        return { ok: false, error: 'Session expired. Please sign in again.' };
      }
      if (!res.ok) {
        return { ok: false, error: data.error || 'Update failed.' };
      }
      if (data.lead) {
        setLeads((prev) => prev.map((item) => (item.id === id ? data.lead : item)));
      }
      return { ok: true };
    } catch {
      return { ok: false, error: 'Network error while updating lead.' };
    }
  };

  const handleDeleteLead = async (id: string): Promise<{ ok: boolean; error?: string }> => {
    if (!adminToken) return { ok: false, error: 'Not authenticated.' };
    try {
      const res = await fetch(`/api/admin/leads/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.status === 401) {
        setAdminSession(null, null);
        return { ok: false, error: 'Session expired.' };
      }
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        return { ok: false, error: data.error || 'Could not delete lead.' };
      }
      setLeads((prev) => prev.filter((item) => item.id !== id));
      return { ok: true };
    } catch {
      return { ok: false, error: 'Network error while deleting lead.' };
    }
  };

  // ADMIN LOGIN SCREEN
  if (!adminToken || !adminUser) {
    return (
      <div className="min-h-screen bg-[#F8F8F6] text-[#0E1E25] flex flex-col">
        <PageSEO
          title="Admin Portal Sign In — Gradsail Global"
          description="Secure administrative portal for Gradsail Global admissions counseling CRM and website content management."
        />

        {/* Minimal Top Bar */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-8">
          <Link to="/" className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
            <img
              src={headerLogoImg}
              alt="Gradsail Global"
              referrerPolicy="no-referrer"
              className="h-9 w-auto object-contain"
            />
            <span className="font-serif-display text-lg font-bold text-[#0E1E25]">
              Gradsail Global
            </span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#2835D6] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Return to Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </header>

        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-8 space-y-6">
            <div className="space-y-2">
              <div className="w-11 h-11 rounded-2xl bg-[#D8F48C] text-[#0E1E25] flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0E1E25]">
                Admin Portal Sign In
              </h1>
              <p className="text-sm text-slate-600">
                Manage student counseling leads, study destinations, courses, scholarships, guides, and live site settings.
              </p>
            </div>

            {demoMode && (
              <div className="p-4 rounded-2xl bg-[#F8F8F6] border border-slate-200 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0E1E25]">
                    Testing Credentials (Preview Mode)
                  </span>
                  <button
                    type="button"
                    onClick={handleFillDemoCredentials}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#0E1E25] bg-[#D8F48C] hover:bg-[#CBEB78] rounded-full transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>Fill Demo Credentials</span>
                  </button>
                </div>
                <div className="text-xs text-slate-700 font-mono space-y-1">
                  <p>
                    <span className="text-slate-500">Email:</span> {PREVIEW_TEST_EMAIL}
                  </p>
                  <p>
                    <span className="text-slate-500">Password:</span> {PREVIEW_TEST_KEY}
                  </p>
                </div>
              </div>
            )}

            {authError && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-[#E31B23] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="admin-email" className="block text-xs font-bold text-[#0E1E25] mb-1.5">
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@gradsailglobal.com"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-bold text-[#0E1E25] mb-1.5"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-[#F8F8F6] focus:bg-white focus:border-[#2835D6] outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 px-5 text-sm font-bold text-white bg-[#2835D6] hover:bg-[#1E28B5] disabled:opacity-60 rounded-full transition-colors cursor-pointer"
              >
                {authLoading ? 'Signing in...' : 'Sign In to Admin Portal'}
              </button>
            </form>
          </div>
        </main>
      </div>
    );
  }

  const activeNav = NAV_ITEMS.find((item) => item.id === activeTab) || NAV_ITEMS[0];
  const pendingCount = leads.filter((l) => l.status === 'New').length;

  return (
    <div className="min-h-screen bg-[#F8F8F6] text-[#0E1E25] flex">
      <PageSEO
        title={`${activeNav.breadcrumb} — Gradsail Global Admin`}
        description="Gradsail Global internal administration portal."
      />

      {/* Desktop Sidebar (260px fixed) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-white border-r border-slate-200 shrink-0">
        <div className="h-16 px-5 border-b border-slate-200 flex items-center gap-3">
          <img
            src={headerLogoImg}
            alt="Gradsail Global"
            referrerPolicy="no-referrer"
            className="h-9 w-auto object-contain shrink-0"
          />
          <div className="min-w-0">
            <p className="font-serif-display text-base font-bold text-[#0E1E25] truncate">
              Gradsail Global
            </p>
            <p className="text-[11px] text-slate-500 truncate">Admin Portal</p>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1" aria-label="Admin Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#D8F48C] text-[#0E1E25] font-bold'
                    : 'text-slate-700 hover:bg-[#F8F8F6] hover:text-[#0E1E25]'
                }`}
              >
                <span className="inline-flex items-center gap-2.5 truncate">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.id === 'leads' && pendingCount > 0 && (
                  <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded-md bg-[#E31B23] text-white tabular-nums">
                    {pendingCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-2">
          <Link
            to="/"
            className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#2835D6] bg-[#EFF6FF] hover:bg-blue-100/70 rounded-xl transition-colors"
          >
            <span>View Live Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-[#E31B23] hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0E1E25]/40"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[85vw] bg-white h-full flex flex-col border-r border-slate-200">
            <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between">
              <span className="font-serif-display text-base font-bold text-[#0E1E25]">
                Gradsail Admin
              </span>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="p-1.5 text-slate-500 hover:text-[#0E1E25] cursor-pointer"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileNavOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-semibold rounded-xl cursor-pointer ${
                      isActive ? 'bg-[#D8F48C] text-[#0E1E25] font-bold' : 'text-slate-700'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-4 border-t border-slate-200 space-y-2">
              <Link
                to="/"
                className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#2835D6] bg-[#EFF6FF] rounded-xl"
              >
                <span>View Live Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-[#E31B23] rounded-xl cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Breadcrumb Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:text-[#0E1E25] rounded-lg hover:bg-slate-100 cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs text-slate-500 truncate">
              <span className="font-semibold text-[#0E1E25]">Gradsail Admin</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#2835D6] font-semibold truncate">{activeNav.breadcrumb}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-500 whitespace-nowrap">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>
                {syncStatus === 'saving'
                  ? 'Saving...'
                  : syncStatus === 'local-fallback'
                    ? 'Local Fallback'
                    : 'Live Synced'}
              </span>
            </span>
            <span className="text-xs font-semibold text-[#0E1E25] hidden md:inline truncate max-w-[200px]">
              {adminUser.email}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'overview' && (
            <AdminOverviewTab
              cms={cms}
              leads={leads}
              leadsLoading={leadsLoading}
              onRefreshLeads={fetchLeads}
              onNavigateTab={setActiveTab}
              onSelectLead={(id) => setSelectedLeadId(id)}
            />
          )}

          {activeTab === 'leads' && (
            <AdminLeadsTab
              leads={leads}
              leadsLoading={leadsLoading}
              initialSelectedId={selectedLeadId}
              onRefreshLeads={fetchLeads}
              onUpdateLead={handleUpdateLead}
              onDeleteLead={handleDeleteLead}
            />
          )}

          {activeTab === 'destinations' && (
            <AdminDestinationsTab cms={cms} onSaveCms={saveCms} />
          )}

          {activeTab === 'courses' && <AdminCoursesTab cms={cms} onSaveCms={saveCms} />}

          {activeTab === 'scholarships' && (
            <AdminScholarshipsResourcesTab cms={cms} onSaveCms={saveCms} />
          )}

          {activeTab === 'settings' && (
            <AdminServicesFaqSettingsTab cms={cms} onSaveCms={saveCms} onResetCms={resetCms} />
          )}
        </main>
      </div>
    </div>
  );
};
