import { createContext } from 'react';
import type { SectionId } from '../data/sectionAtmosphere';

export interface CosmicAtmosphereContextValue {
  activeSection: SectionId;
  navSolid: boolean;
}

export const CosmicAtmosphereContext = createContext<CosmicAtmosphereContextValue | null>(null);
