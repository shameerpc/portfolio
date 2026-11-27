// Analytics helpers. GA4 and Clarity are opt-in: both scripts load only when a
// valid ID is configured through Vercel environment variables.
import { CLARITY_ID, GA_MEASUREMENT_ID } from './siteConfig';

function initClarity() {
  if (typeof window === 'undefined' || !CLARITY_ID || window.__spcClarityInitialized) return;
  window.__spcClarityInitialized = true;
  if (document.querySelector(`script[data-spc-clarity="${CLARITY_ID}"]`)) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`;
  script.dataset.spcClarity = CLARITY_ID;
  document.head.appendChild(script);
}

export function initAnalytics() {
  if (typeof window === 'undefined') return;

  // Clarity is independent of GA4 configuration.
  initClarity();

  if (!GA_MEASUREMENT_ID || window.__spcAnalyticsInitialized) return;
  window.__spcAnalyticsInitialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());

  // Automatic hits are disabled: trackPageView() sends exactly one page_view.
  window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });

  if (!document.querySelector('script[data-spc-ga="true"]')) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    script.dataset.spcGa = 'true';
    document.head.appendChild(script);
  }
}

export function trackPageView() {
  // One page view per document load, even under React StrictMode double effects.
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID) return;
  if (window.__spcPageViewSent || typeof window.gtag !== 'function') return;
  window.__spcPageViewSent = true;

  window.gtag('event', 'page_view', {
    page_path: window.location.pathname + window.location.search,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackEvent(eventName, payload = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload);
    }
  } catch {
    // Graceful no-op when analytics is unavailable or blocked.
  }
}

export default trackEvent;
