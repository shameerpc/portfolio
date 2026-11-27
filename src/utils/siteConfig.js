// Build-time configuration. Vite exposes VITE_* variables to client code; the
// vite.config.js define block also accepts the unprefixed Vercel names.
const gaFromEnv =
  (typeof __APP_GA_ID__ !== 'undefined' ? __APP_GA_ID__ : '') ||
  import.meta.env.VITE_GA_ID ||
  '';

const clarityFromEnv =
  (typeof __APP_CLARITY_ID__ !== 'undefined' ? __APP_CLARITY_ID__ : '') ||
  import.meta.env.VITE_CLARITY_ID ||
  '';

// Never load a placeholder or test ID into production analytics.
export const GA_MEASUREMENT_ID =
  /^G-[A-Z0-9]+$/.test(gaFromEnv) && !/^G-X+$/.test(gaFromEnv) ? gaFromEnv : '';

export const CLARITY_ID = /^[a-z0-9]+$/.test(clarityFromEnv.trim()) ? clarityFromEnv.trim() : '';

export const SITE_URL = (
  import.meta.env.VITE_SITE_URL ||
  import.meta.env.VITE_SITE ||
  'https://shamseer.dev'
).replace(/\/+$/, '');

export const CONTACT_EMAIL = 'shamseerpcshan@gmail.com';
export const WHATSAPP_NUMBER = '917012819002';
export const GITHUB_URL = 'https://github.com/shameerpc';
export const LINKEDIN_URL = 'https://linkedin.com/in/shamseer-tech';
export const CV_PATH = '/cv/Shamseer_PC_Resume.pdf';

export const whatsappUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
