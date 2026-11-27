import { createContext, useContext } from 'react';

export const PortfolioModeContext = createContext({
  mode: 'engineer',
  isEngineer: true,
  isFreelance: false,
  setMode: () => {},
});

export function usePortfolioMode() {
  return useContext(PortfolioModeContext);
}
