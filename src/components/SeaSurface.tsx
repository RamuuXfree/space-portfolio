import { memo, useState } from 'react';
import { SceneVideo, type Scene } from './SceneVideo';

const backgrounds = [
  'drifting-away',
  'lone-samurai-at-sunset',
  'katana-edge-warrior',
  'contact-background',
] as const;
export default memo(function SeaSurface({
  paused,
  scene,
  near,
  visible,
  onBlocked,
}: {
  paused: boolean;
  scene: Scene;
  near: boolean;
  visible: boolean;
  onBlocked: () => void;
}) {
  const [displayed, setDisplayed] = useState<Scene>('drifting-away');
  return (
    <div className="sea-surface" aria-hidden="true">
      {backgrounds.map((id) => (
        <SceneVideo
          key={id}
          scene={id}
          paused={paused}
          onBlocked={onBlocked}
          visible={id === displayed || id === scene}
          warmPoster={id === 'drifting-away'}
          prepare={near && id === scene}
          playing={visible && id === scene}
          onArtwork={id === scene ? setDisplayed : undefined}
        />
      ))}
    </div>
  );
});
