import { memo, useEffect, useState } from 'react';
import { useMousePositionRef } from '../../hooks/useMousePositionRef';
import StarField from './StarField';
import NebulaBackground from './NebulaBackground';
import CosmicDust from './CosmicDust';
import OrbitalPaths from './OrbitalPaths';
import AmbientLighting from './AmbientLighting';
import GalaxyDrift from './GalaxyDrift';
import SectionVoidOverlay from './SectionVoidOverlay';

function GlobalCosmicEnvironment() {
  const mouse = useMousePositionRef();
  const [starCount, setStarCount] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth <= 768 ? 90 : 160,
  );
  const [dustEnabled, setDustEnabled] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth > 768 : true,
  );
  const [tabPaused, setTabPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const update = () => {
      const mobile = mq.matches;
      setStarCount(mobile ? 90 : 160);
      setDustEnabled(!mobile);
    };
    update();
    mq.addEventListener('change', update);

    const onVisibility = () => {
      setTabPaused(document.visibilityState !== 'visible');
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      mq.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div
      className={`global-cosmos ${tabPaused ? 'global-cosmos--paused' : ''}`}
      aria-hidden="true"
    >
      <div className="global-cosmos-layer cosmic-void" />
      <SectionVoidOverlay />

      <div className="global-cosmos-layer">
        <GalaxyDrift />
      </div>

      <StarField count={starCount} mouseRef={mouse} />

      <div className="global-cosmos-layer">
        <NebulaBackground />
      </div>

      {dustEnabled && (
        <div className="global-cosmos-layer">
          <CosmicDust count={45} mouseRef={mouse} />
        </div>
      )}

      <div className="global-cosmos-layer cosmic-orbits-layer">
        <OrbitalPaths mouseRef={mouse} />
      </div>

      <div className="global-cosmos-layer">
        <AmbientLighting />
      </div>
    </div>
  );
}

export default memo(GlobalCosmicEnvironment);
