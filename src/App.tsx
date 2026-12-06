import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import type { ProjectItem } from './data/content';
import { useLenis, scrollToSection } from './hooks/useLenis';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useScrollSpy } from './hooks/useScrollSpy';
import ScrollProgress from './components/layout/ScrollProgress';
import CustomCursor from './components/layout/CustomCursor';
import Navbar from './components/layout/Navbar';
import Footer, { type LegalTab } from './components/layout/Footer';
import CookieBanner, { type ConsentState } from './components/layout/CookieBanner';
import Hero from './components/sections/Hero';
import CraftSection from './components/sections/CraftSection';
import ProcessSection from './components/sections/ProcessSection';
import SelectedWork from './components/sections/SelectedWork';
import MoreWork from './components/sections/MoreWork';
import QuoteBand from './components/sections/QuoteBand';
import About from './components/sections/About';
import ContactModal from './components/sections/ContactModal';
import LegalModal from './components/ui/LegalModal';
import NotFound from './NotFound';

const Lightbox = lazy(() => import('./components/ui/Lightbox'));

const SECTION_IDS = ['intro', 'approach', 'works', 'about'] as const;
const CONSENT_STORAGE_KEY = 'rk_analytics_consent';

function readStoredConsent(): ConsentState {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'accepted' || val === 'declined') return val;
  } catch {
    return null;
  }
  return null;
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const lenisRef = useLenis(!reducedMotion);
  const { activeId, scrollProgress } = useScrollSpy(SECTION_IDS, 140);

  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isKnownRoute = pathname === '/' || pathname === '/index.html' || pathname === '/contact';

  const [introComplete, setIntroComplete] = useState(reducedMotion);
  const [contactOpen, setContactOpen] = useState(pathname === '/contact');
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);
  const [previewState, setPreviewState] = useState<{
    project: ProjectItem;
    initialIndex: number;
  } | null>(null);
  const [consent, setConsent] = useState<ConsentState>(readStoredConsent);

  // Load Vercel Analytics only after explicit consent
  useEffect(() => {
    if (consent !== 'accepted' || import.meta.env.DEV) return;
    if (document.querySelector('script[data-vercel-analytics]')) return;

    const script = document.createElement('script');
    script.src = '/_vercel/insights/script.js';
    script.defer = true;
    script.dataset.vercelAnalytics = 'true';
    document.head.appendChild(script);
  }, [consent]);

  const handleConsent = (choice: 'accepted' | 'declined') => {
    setConsent(choice);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const handleResetConsent = () => {
    setConsent(null);
    try {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
  };

  const handleNavigate = (href: string) => {
    scrollToSection(href, lenisRef.current, -88);
  };

  if (!isKnownRoute) {
    return <NotFound />;
  }

  return (
    <div className="relative min-h-[100dvh] bg-[var(--color-bg)] text-[var(--color-text)]">
      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 3800,
          style: {
            background: 'rgba(6, 9, 18, 0.94)',
            color: '#f5f5f7',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '14px',
            fontSize: '0.875rem',
            backdropFilter: 'blur(14px)',
          },
        }}
      />

      <CustomCursor />
      <ScrollProgress progress={scrollProgress} />

      <Navbar
        activeSection={activeId}
        scrolled={scrollProgress > 0.015}
        onNavigate={handleNavigate}
        onOpenContact={() => setContactOpen(true)}
      />

      <main id="main-content" className="relative z-10">
        <Hero
          onExploreProjects={() => handleNavigate('#works')}
          onOpenContact={() => setContactOpen(true)}
          onScrollNext={() => handleNavigate('#approach')}
          onIntroComplete={() => setIntroComplete(true)}
        />
        <CraftSection onExploreProcess={() => handleNavigate('#process')} />
        <ProcessSection onOpenContact={() => setContactOpen(true)} />
        <SelectedWork
          onOpenPreview={(project, initialIndex = 0) => setPreviewState({ project, initialIndex })}
        />
        <MoreWork />
        <QuoteBand />
        <About />
      </main>

      <Footer onOpenContact={() => setContactOpen(true)} onOpenLegal={(tab) => setLegalTab(tab)} />

      {introComplete && (
        <CookieBanner
          consent={consent}
          onAccept={() => handleConsent('accepted')}
          onDecline={() => handleConsent('declined')}
        />
      )}

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />

      <LegalModal
        tab={legalTab}
        onChangeTab={(tab) => setLegalTab(tab)}
        onClose={() => setLegalTab(null)}
        onResetConsent={handleResetConsent}
      />

      <AnimatePresence>
        {previewState && (
          <Suspense fallback={null}>
            <Lightbox
              key={`${previewState.project.id}-${previewState.initialIndex}`}
              project={previewState.project}
              initialIndex={previewState.initialIndex}
              onClose={() => setPreviewState(null)}
            />
          </Suspense>
        )}
      </AnimatePresence>
    </div>
  );
}
