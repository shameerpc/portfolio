import { useCallback, useEffect, useMemo } from 'react';
import { LanguageContext } from './context';
import en from './en';

// English is the only shipped locale. Arabic copy in the legacy dictionaries
// was only partially translated across hardcoded component strings, so the
// toggle is intentionally disabled rather than shipping mixed-language pages.
// The Cairo font + RTL CSS rules remain available for a future full translation.
export function LanguageProvider({ children }) {
  const lang = 'en';
  const dir = 'ltr';

  useEffect(() => {
    if (typeof window === 'undefined') return;
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.documentElement.classList.remove('rtl-mode');
    document.body.classList.remove('font-cairo');

    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.delete('lang');
      window.history.replaceState(window.history.state, '', url);
    }
  }, []);

  const t = useCallback((path, fallback) => {
    const parts = path.split('.');
    let current = en;
    for (const part of parts) {
      if (current && typeof current === 'object' && part in current) {
        current = current[part];
      } else {
        return fallback || path;
      }
    }
    return typeof current === 'string' ? current : fallback || path;
  }, []);

  const value = useMemo(
    () => ({
      lang,
      dir,
      isRTL: false,
      // Intentionally inert: no half-translated mode is exposed to visitors.
      setLang: () => {},
      toggleLang: () => {},
      t,
      arabicSuggestion: false,
      dismissSuggestion: () => {},
    }),
    [t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export default LanguageProvider;
