import { useEffect, lazy, Suspense } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { initAnalytics, trackPageView } from './utils/analytics';
import { LanguageProvider } from './i18n';
import { GameProvider, PortfolioModeProvider, useGame, usePortfolioMode } from './context';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Footer from './components/Footer';
import AchievementToaster from './components/extras/AchievementToaster';
import BrandIntro from './components/extras/BrandIntro';

// Below-the-fold sections are code-split so the Hero paints immediately.
const Services = lazy(() => import('./components/Services'));
const WebDev = lazy(() => import('./components/WebDev'));
const CreativeWork = lazy(() => import('./components/CreativeWork'));
const Video = lazy(() => import('./components/Video'));
const Skills = lazy(() => import('./components/Skills'));
const CVSection = lazy(() => import('./components/CVSection'));
const Terminal = lazy(() => import('./components/Terminal'));
const Contact = lazy(() => import('./components/Contact'));

const CustomCursor = lazy(() => import('./components/extras/CustomCursor'));
const SecretConsultationModal = lazy(() => import('./components/extras/SecretConsultationModal'));
const Confetti = lazy(() => import('./components/extras/Confetti'));

function SectionLoader() {
  return (
    <div className="py-24 flex items-center justify-center" aria-hidden="true">
      <div className="w-7 h-7 rounded-full border-2 border-[#D4AF37]/20 border-t-[#D4AF37] animate-spin" />
    </div>
  );
}

function AppContent() {
  const { isFreelance } = usePortfolioMode();
  const { confettiActive } = useGame();

  // Keep navigation predictable: no hash jump or autofocus; the one-time intro never locks scroll.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(
        window.history.state,
        '',
        window.location.pathname + window.location.search
      );
    }
    window.scrollTo(0, 0);
  }, []);

  // GA4: load once (only with a configured ID) and send exactly one page view.
  useEffect(() => {
    initAnalytics();
    trackPageView();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#070A12] text-[#F4F6FB] selection:bg-[#D4AF37] selection:text-[#070A12] font-sans">
      <BrandIntro />

      <Suspense fallback={null}>
        <CustomCursor />
      </Suspense>

      <AchievementToaster />

      <Suspense fallback={null}>
        <SecretConsultationModal />
      </Suspense>

      <Suspense fallback={null}>
        <Confetti active={confettiActive} />
      </Suspense>

      <Navbar />

      <main id="main-content" tabIndex="-1" className="focus:outline-none">
        <Hero />
        <About />

        <Suspense fallback={<SectionLoader />}>
          <WebDev />

          {isFreelance && (
            <>
              <Services />
              <CreativeWork />
              <Video />
            </>
          )}

          <Skills />
          <CVSection />
          <Terminal />
          <Contact />
        </Suspense>
      </main>

      <Footer />
      <Analytics />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioModeProvider>
        <GameProvider>
          <AppContent />
        </GameProvider>
      </PortfolioModeProvider>
    </LanguageProvider>
  );
}
