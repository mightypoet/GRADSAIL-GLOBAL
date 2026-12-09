/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { SiteDataProvider } from './context/SiteDataContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CounselingModal } from './components/CounselingModal';
import { HomePage } from './pages/HomePage';
import { CourseFinderPage } from './pages/CourseFinderPage';
import { DestinationPage } from './pages/DestinationPage';
import { ServicePage } from './pages/ServicePage';
import { ScholarshipsPage } from './pages/ScholarshipsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { AdminPage } from './pages/admin/AdminPage';

export interface CounselingOpenOptions {
  defaultCountry?: string;
  defaultLevel?: string;
  defaultSubject?: string;
  source?: string;
}

function AppShell() {
  const location = useLocation();
  const isAdminRoute = location.pathname === '/admin' || location.pathname.startsWith('/admin/');

  const [modalOpen, setModalOpen] = useState(false);
  const [modalDefaultCountry, setModalDefaultCountry] = useState<string>('');
  const [modalDefaultLevel, setModalDefaultLevel] = useState<string>('');
  const [modalDefaultSubject, setModalDefaultSubject] = useState<string>('');
  const [modalSource, setModalSource] = useState<string>('Site-Wide Counseling Drawer');

  const handleOpenCounseling = (
    arg1?: string | CounselingOpenOptions,
    arg2?: string
  ) => {
    if (arg1 && typeof arg1 === 'object') {
      setModalDefaultCountry(arg1.defaultCountry || '');
      setModalDefaultLevel(arg1.defaultLevel || '');
      setModalDefaultSubject(arg1.defaultSubject || '');
      setModalSource(arg1.source || 'Site-Wide Counseling CTA');
    } else {
      setModalDefaultCountry(arg1 || '');
      setModalDefaultLevel('');
      setModalDefaultSubject('');
      setModalSource(arg2 || 'Site-Wide Counseling CTA');
    }
    setModalOpen(true);
  };

  const handleCloseCounseling = () => {
    setModalOpen(false);
    try {
      sessionStorage.setItem('gradsail_popup_dismissed', 'true');
    } catch {
      // ignore storage errors
    }
  };

  // Polite dwell-time + scroll-intent trigger (>= 30 seconds + scroll engagement, once per session)
  useEffect(() => {
    if (isAdminRoute) return;

    let hasScrolled = false;
    const onScroll = () => {
      if (window.scrollY > 420) {
        hasScrolled = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const timer = window.setTimeout(() => {
      try {
        const alreadyDismissed = sessionStorage.getItem('gradsail_popup_dismissed');
        if (!alreadyDismissed && hasScrolled) {
          setModalSource('Timed Engagement Counseling Prompt');
          setModalOpen(true);
          sessionStorage.setItem('gradsail_popup_dismissed', 'true');
        }
      } catch {
        // ignore storage errors
      }
    }, 30000);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
    };
  }, [isAdminRoute]);

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin/*" element={<AdminPage />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0E1E25]">
      <Navbar onOpenCounseling={handleOpenCounseling} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenCounseling={handleOpenCounseling} />} />
          <Route
            path="/course-finder"
            element={<CourseFinderPage onOpenCounseling={handleOpenCounseling} />}
          />
          <Route
            path="/destinations/:slug"
            element={<DestinationPage onOpenCounseling={handleOpenCounseling} />}
          />
          <Route
            path="/services/:slug"
            element={<ServicePage onOpenCounseling={handleOpenCounseling} />}
          />
          <Route
            path="/scholarships"
            element={<ScholarshipsPage onOpenCounseling={handleOpenCounseling} />}
          />
          <Route
            path="/resources"
            element={<ResourcesPage onOpenCounseling={handleOpenCounseling} />}
          />
          <Route path="/about" element={<AboutPage onOpenCounseling={handleOpenCounseling} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FaqPage onOpenCounseling={handleOpenCounseling} />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer onOpenCounseling={handleOpenCounseling} />

      <CounselingModal
        isOpen={modalOpen}
        onClose={handleCloseCounseling}
        defaultCountry={modalDefaultCountry}
        defaultLevel={modalDefaultLevel}
        defaultSubject={modalDefaultSubject}
        sourcePage={modalSource}
      />
    </div>
  );
}

export default function App() {
  return (
    <SiteDataProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </SiteDataProvider>
  );
}
