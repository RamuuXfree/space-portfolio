import { memo, useRef } from 'react';

import { SceneVideo } from './SceneVideo';
import { personalInfo } from '../data/content';

export const Ocean = memo(function Ocean({
  paused,
  visible,
}: {
  paused: boolean;
  visible: boolean;
}) {
  const hero = useRef<HTMLHeadingElement>(null);
  return (
    <section id="intro" className="ocean identity">
      <SceneVideo
        scene="hero-bg"
        prepare={visible}
        warmPoster
        visible
        playing={visible}
        paused={paused}
      />
      <div className="ocean-copy">
        <img width="200" height="111" src="/straw-hat.svg" alt="" decoding="async" />
        <h1 tabIndex={-1} ref={hero}>
          {personalInfo.fullName}
        </h1>
        <p>{personalInfo.role}</p>
        <div className="hero-actions">
          <a className="button light" href="#map">
            Explore the map ↓
          </a>
          <a className="button outline" href="#projects">
            View projects ↗
          </a>
        </div>
      </div>
    </section>
  );
});
