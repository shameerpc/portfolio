// Lightweight analytics / event tracking helper (Google Analytics 4)
// Set VITE_GA_MEASUREMENT_ID in .env with your real G-XXXXXXXXXX ID.
const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX';

export function initAnalytics() {
  if (typeof window === 'undefined' || window.__spcAnalyticsInitialized) return;
  window.__spcAnalyticsInitialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());

  // Disable the automatic hit: page views are sent explicitly by trackPageView().
  window.gtag('config', MEASUREMENT_ID, { send_page_view: false });

  if (!document.querySelector('script[data-spc-ga="true"]')) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
    script.dataset.spcGa = 'true';
    document.head.appendChild(script);
  }
}

export function trackPageView() {
  // One page view per document load, even under React StrictMode double effects.
  if (typeof window === 'undefined' || window.__spcPageViewSent) return;
  if (typeof window.gtag !== 'function') return;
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
    // Graceful no-op fallback
  }
}

export default trackEvent;
