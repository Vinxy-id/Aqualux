import React, { useState, useEffect, Suspense, lazy } from 'react';
import { AqualuxDataProvider } from './context/AqualuxDataContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AchievementsBar } from './components/AchievementsBar';
import { ProgramsSection } from './components/ProgramsSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { PricingSection } from './components/PricingSection';
import { LocationsSection } from './components/LocationsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { UrgencyBanner } from './components/UrgencyBanner';
import { Footer } from './components/Footer';
import { SpeedInsights } from '@vercel/speed-insights/react';

const WhatsAppModal = lazy(() => import('./components/WhatsAppModal').then(m => ({ default: m.WhatsAppModal })));
const LinkBioPage = lazy(() => import('./components/LinkBioPage').then(m => ({ default: m.LinkBioPage })));

function AppContent() {
  const [route, setRoute] = useState<'landing' | 'links'>(() => {
    const path = window.location.pathname;
    const hash = window.location.hash;
    if (path.includes('/links') || path.includes('/link') || path.includes('/bio') || hash === '#links' || hash === '#link' || hash === '#bio') {
      return 'links';
    }
    return 'landing';
  });

  useEffect(() => {
    // Reset scroll position to Hero section on page refresh
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const hash = window.location.hash;
    if (!hash || (hash !== '#links' && hash !== '#link' && hash !== '#bio')) {
      window.scrollTo(0, 0);
    }

    const handlePopState = () => {
      const path = window.location.pathname;
      const currentHash = window.location.hash;
      if (path.includes('/links') || path.includes('/link') || path.includes('/bio') || currentHash === '#links' || currentHash === '#link' || currentHash === '#bio') {
        setRoute('links');
      } else {
        setRoute('landing');
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const navigateToLanding = () => {
    window.history.pushState({}, '', './');
    setRoute('landing');
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  if (route === 'links') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center text-blue-900 font-mono text-xs">Memuat...</div>}>
        <LinkBioPage onBackToLanding={navigateToLanding} />
        <WhatsAppModal />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <AchievementsBar />
        <ProgramsSection />
        <WhyChooseUs />
        <PricingSection />
        <LocationsSection />
        <TestimonialsSection />
        <FAQSection />
        <UrgencyBanner />
      </main>
      <Footer />
      <Suspense fallback={null}>
        <WhatsAppModal />
      </Suspense>
    </div>
  );
}

export function App() {
  const isVercel = typeof window !== 'undefined' && !window.location.hostname.includes('localhost') && !window.location.hostname.includes('127.0.0.1');

  return (
    <AqualuxDataProvider>
      <AppContent />
      {isVercel && <SpeedInsights />}
    </AqualuxDataProvider>
  );
}

export default App;
