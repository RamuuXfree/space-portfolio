import { memo } from 'react';
import { sectionAtmospheres, rgbaFromRgb } from '../../data/sectionAtmosphere';
import { useCosmicAtmosphere } from '../../hooks/useCosmicAtmosphere';

function SectionVoidOverlay() {
  const { activeSection } = useCosmicAtmosphere();
  const atm = sectionAtmospheres[activeSection];

  const primary = rgbaFromRgb(atm.nebulaPrimary, 0.07 * atm.nebulaIntensity);
  const secondary = rgbaFromRgb(atm.nebulaSecondary, 0.05 * atm.nebulaIntensity);

  return (
    <div
      className="section-void-overlay absolute inset-0 pointer-events-none"
      style={{
        background: `radial-gradient(ellipse 100% 65% at 50% 0%, ${primary}, transparent 55%), radial-gradient(ellipse 80% 50% at 95% 90%, ${secondary}, transparent 50%)`,
      }}
      aria-hidden="true"
    />
  );
}

export default memo(SectionVoidOverlay);
