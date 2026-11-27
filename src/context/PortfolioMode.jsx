import { useCallback, useEffect, useMemo, useState } from 'react';
import { trackEvent } from '../utils/analytics';
import { PortfolioModeContext } from './portfolioModeContext';

const VALID_MODES = ['engineer', 'freelance'];

function readInitialMode() {
  if (typeof window === 'undefined') return 'engineer';
  const path = window.location.pathname.replace(/\/+$/, '');
  // /studio is a friendly alias for the freelance/client-services view.
  if (path === '/studio') return 'freelance';
  const requested = new URLSearchParams(window.location.search).get('mode');
  return requested === 'freelance' ? 'freelance' : 'engineer';
}

export function PortfolioModeProvider({ children }) {
  const [mode, setModeState] = useState(readInitialMode);

  // Keep the address bar shareable and in sync with the active view.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    const isStudioAlias = url.pathname.replace(/\/+$/, '') === '/studio';
    if (isStudioAlias || mode === 'engineer') {
      url.searchParams.delete('mode');
    } else {
      url.searchParams.set('mode', 'freelance');
    }
    window.history.replaceState(window.history.state, '', url);
  }, [mode]);

  const setMode = useCallback(
    (nextMode) => {
      if (!VALID_MODES.includes(nextMode) || nextMode === mode) return;
      trackEvent('mode_switch', { from: mode, to: nextMode });
      setModeState(nextMode);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [mode]
  );

  const value = useMemo(
    () => ({
      mode,
      isEngineer: mode === 'engineer',
      isFreelance: mode === 'freelance',
      setMode,
    }),
    [mode, setMode]
  );

  return <PortfolioModeContext.Provider value={value}>{children}</PortfolioModeContext.Provider>;
}

export default PortfolioModeProvider;
