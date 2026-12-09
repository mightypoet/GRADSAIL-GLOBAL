import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  DESTINATIONS,
  SERVICES,
  SCHOLARSHIP_CATEGORIES,
  RESOURCES,
  COMPREHENSIVE_FAQS,
  COURSE_PATHWAYS,
  SITE_CONFIG,
  type DestinationData,
  type ServiceData,
  type ScholarshipItem,
  type ResourceItem,
  type CoursePathwayItem,
} from '../data/siteContent';

export type LeadStatus = 'New' | 'Contacted' | 'Scheduled' | 'Enrolled' | 'Closed';

export interface CounselorNote {
  id: string;
  text: string;
  author: string;
  createdAt: string;
}

export interface LeadRecord {
  id: string;
  type: 'eligibility' | 'counseling' | 'language-inquiry' | 'contact';
  createdAt: string;
  updatedAt?: string;
  status: LeadStatus;
  counselorNotes: CounselorNote[];
  payload: Record<string, unknown>;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqGroup {
  category: string;
  items: FaqItem[];
}

export interface PartnerGermanyConfig {
  enabled: boolean;
  badgeLabel: string;
  heading: string;
  url: string;
  ctaLabel: string;
}

export interface SiteSettingsData {
  brandName: string;
  tagline: string;
  brandPromise: string;
  lastContentReviewDate: string;
  contact: {
    email: string;
    phone: string;
    whatsapp: string;
    officeAddress: string;
    counselingHours: string;
  };
  partnerGermany: PartnerGermanyConfig;
}

export interface CmsData {
  destinations: DestinationData[];
  courses: CoursePathwayItem[];
  scholarships: ScholarshipItem[];
  resources: ResourceItem[];
  services: ServiceData[];
  faqs: FaqGroup[];
  siteSettings: SiteSettingsData;
  updatedAt?: string;
}

export interface AdminUser {
  email: string;
  name: string;
  role: 'Admin';
}

const CMS_STORAGE_KEY = 'gradsail_cms_v1';

export function buildDefaultCmsData(): CmsData {
  return {
    destinations: structuredClone(DESTINATIONS),
    courses: structuredClone(COURSE_PATHWAYS),
    scholarships: structuredClone(SCHOLARSHIP_CATEGORIES),
    resources: structuredClone(RESOURCES),
    services: structuredClone(SERVICES),
    faqs: structuredClone(COMPREHENSIVE_FAQS),
    siteSettings: {
      brandName: SITE_CONFIG.brandName,
      tagline: SITE_CONFIG.tagline,
      brandPromise: SITE_CONFIG.brandPromise,
      lastContentReviewDate: SITE_CONFIG.lastContentReviewDate,
      contact: {
        email: '',
        phone: '',
        whatsapp: '',
        officeAddress: '',
        counselingHours: SITE_CONFIG.contact.counselingHours,
      },
      partnerGermany: {
        enabled: true,
        badgeLabel: 'Official Partner · Germany',
        heading: 'Our partner in Germany',
        url: 'https://juristradehub.de/',
        ctaLabel: 'Visit juristradehub.de',
      },
    },
  };
}

export function isSafeExternalOrRelativeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function mergeWithDefaults(partial: Partial<CmsData> | null | undefined): CmsData {
  const defaults = buildDefaultCmsData();
  if (!partial || typeof partial !== 'object') return defaults;

  const incomingSettings = partial.siteSettings;
  const mergedSettings: SiteSettingsData = {
    brandName: incomingSettings?.brandName || defaults.siteSettings.brandName,
    tagline: incomingSettings?.tagline || defaults.siteSettings.tagline,
    brandPromise: incomingSettings?.brandPromise || defaults.siteSettings.brandPromise,
    lastContentReviewDate:
      incomingSettings?.lastContentReviewDate || defaults.siteSettings.lastContentReviewDate,
    contact: {
      email: incomingSettings?.contact?.email ?? defaults.siteSettings.contact.email,
      phone: incomingSettings?.contact?.phone ?? defaults.siteSettings.contact.phone,
      whatsapp: incomingSettings?.contact?.whatsapp ?? defaults.siteSettings.contact.whatsapp,
      officeAddress:
        incomingSettings?.contact?.officeAddress ?? defaults.siteSettings.contact.officeAddress,
      counselingHours:
        incomingSettings?.contact?.counselingHours || defaults.siteSettings.contact.counselingHours,
    },
    partnerGermany: {
      enabled:
        incomingSettings?.partnerGermany?.enabled ?? defaults.siteSettings.partnerGermany.enabled,
      badgeLabel:
        incomingSettings?.partnerGermany?.badgeLabel ||
        defaults.siteSettings.partnerGermany.badgeLabel,
      heading:
        incomingSettings?.partnerGermany?.heading || defaults.siteSettings.partnerGermany.heading,
      url:
        incomingSettings?.partnerGermany?.url &&
        isSafeExternalOrRelativeUrl(incomingSettings.partnerGermany.url)
          ? incomingSettings.partnerGermany.url
          : defaults.siteSettings.partnerGermany.url,
      ctaLabel:
        incomingSettings?.partnerGermany?.ctaLabel ||
        defaults.siteSettings.partnerGermany.ctaLabel,
    },
  };

  return {
    destinations:
      Array.isArray(partial.destinations) && partial.destinations.length > 0
        ? partial.destinations
        : defaults.destinations,
    courses: Array.isArray(partial.courses) ? partial.courses : defaults.courses,
    scholarships: Array.isArray(partial.scholarships) ? partial.scholarships : defaults.scholarships,
    resources: Array.isArray(partial.resources) ? partial.resources : defaults.resources,
    services:
      Array.isArray(partial.services) && partial.services.length > 0
        ? partial.services
        : defaults.services,
    faqs: Array.isArray(partial.faqs) ? partial.faqs : defaults.faqs,
    siteSettings: mergedSettings,
    updatedAt: partial.updatedAt,
  };
}

function readLocalCmsFallback(): CmsData {
  try {
    const raw = window.localStorage.getItem(CMS_STORAGE_KEY);
    if (!raw) return buildDefaultCmsData();
    const parsed = JSON.parse(raw) as Partial<CmsData>;
    return mergeWithDefaults(parsed);
  } catch {
    return buildDefaultCmsData();
  }
}

function writeLocalCmsFallback(cms: CmsData): void {
  try {
    window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(cms));
  } catch {
    // ignore storage quota errors
  }
}

interface SiteDataContextValue {
  cms: CmsData;
  cmsLoading: boolean;
  syncStatus: 'synced' | 'local-fallback' | 'saving';
  adminToken: string | null;
  adminUser: AdminUser | null;
  setAdminSession: (token: string | null, user: AdminUser | null) => void;
  refreshCms: () => Promise<void>;
  saveCms: (nextCms: CmsData) => Promise<{ ok: boolean; persistedToServer: boolean; error?: string }>;
  resetCms: () => Promise<{ ok: boolean; error?: string }>;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cms, setCms] = useState<CmsData>(() => readLocalCmsFallback());
  const [cmsLoading, setCmsLoading] = useState(true);
  const [syncStatus, setSyncStatus] = useState<'synced' | 'local-fallback' | 'saving'>('synced');

  // Admin auth token stays strictly in React memory (never persisted in localStorage/sessionStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);

  const setAdminSession = useCallback((token: string | null, user: AdminUser | null) => {
    setAdminToken(token);
    setAdminUser(user);
  }, []);

  const refreshCms = useCallback(async () => {
    setCmsLoading(true);
    try {
      const res = await fetch('/api/cms');
      if (!res.ok) throw new Error('Failed to load CMS');
      const data = await res.json();
      if (data && data.cms) {
        const merged = mergeWithDefaults(data.cms as Partial<CmsData>);
        setCms(merged);
        writeLocalCmsFallback(merged);
        setSyncStatus('synced');
      } else {
        const fallback = readLocalCmsFallback();
        setCms(fallback);
        setSyncStatus('synced');
      }
    } catch {
      setCms(readLocalCmsFallback());
      setSyncStatus('local-fallback');
    } finally {
      setCmsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshCms();
  }, [refreshCms]);

  const saveCms = useCallback(
    async (
      nextCms: CmsData
    ): Promise<{ ok: boolean; persistedToServer: boolean; error?: string }> => {
      const stamped: CmsData = {
        ...nextCms,
        updatedAt: new Date().toISOString(),
      };
      setSyncStatus('saving');
      setCms(stamped);
      writeLocalCmsFallback(stamped);

      if (!adminToken) {
        setSyncStatus('local-fallback');
        return { ok: true, persistedToServer: false };
      }

      try {
        const res = await fetch('/api/admin/cms', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify(stamped),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          if (res.status === 401) {
            setAdminSession(null, null);
          }
          setSyncStatus('local-fallback');
          return {
            ok: false,
            persistedToServer: false,
            error: data.error || 'Could not save changes to server.',
          };
        }
        const merged = mergeWithDefaults((data.cms || stamped) as Partial<CmsData>);
        setCms(merged);
        writeLocalCmsFallback(merged);
        setSyncStatus('synced');
        return { ok: true, persistedToServer: true };
      } catch {
        setSyncStatus('local-fallback');
        return {
          ok: true,
          persistedToServer: false,
          error: 'Saved locally (backend temporarily unreachable).',
        };
      }
    },
    [adminToken, setAdminSession]
  );

  const resetCms = useCallback(async (): Promise<{ ok: boolean; error?: string }> => {
    const defaults = buildDefaultCmsData();
    setCms(defaults);
    try {
      window.localStorage.removeItem(CMS_STORAGE_KEY);
    } catch {
      // ignore
    }

    if (!adminToken) {
      return { ok: true };
    }

    try {
      const res = await fetch('/api/admin/cms/reset', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        return { ok: false, error: data.error || 'Failed to reset server CMS.' };
      }
      setSyncStatus('synced');
      return { ok: true };
    } catch {
      setSyncStatus('local-fallback');
      return { ok: true };
    }
  }, [adminToken]);

  return (
    <SiteDataContext.Provider
      value={{
        cms,
        cmsLoading,
        syncStatus,
        adminToken,
        adminUser,
        setAdminSession,
        refreshCms,
        saveCms,
        resetCms,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
