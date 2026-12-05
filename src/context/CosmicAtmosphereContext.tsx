import { useMemo, type ReactNode } from 'react';
import { useSectionAtmosphere } from '../hooks/useSectionAtmosphere';
import { CosmicAtmosphereContext } from './atmosphereContext';

export function CosmicAtmosphereProvider({ children }: { children: ReactNode }) {
  const { activeSection, navSolid } = useSectionAtmosphere();
  const value = useMemo(() => ({ activeSection, navSolid }), [activeSection, navSolid]);
  return (
    <CosmicAtmosphereContext.Provider value={value}>
      {children}
    </CosmicAtmosphereContext.Provider>
  );
}
