import { memo, useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { subscribeNebulaParallax } from '../../lib/cosmicRuntime';

const BLOBS = [
  { x: '12%', y: '10%', size: 680, delay: 0, dur: 32, variant: 'primary' },
  { x: '78%', y: '6%', size: 540, delay: -8, dur: 36, variant: 'secondary' },
  { x: '48%', y: '32%', size: 620, delay: -16, dur: 40, variant: 'primary' },
  { x: '90%', y: '48%', size: 480, delay: -6, dur: 34, variant: 'secondary' },
  { x: '6%', y: '68%', size: 520, delay: -12, dur: 38, variant: 'primary' },
  { x: '58%', y: '82%', size: 580, delay: -20, dur: 42, variant: 'secondary' },
] as const;

function NebulaBackground() {
  const reduced = useReducedMotion();
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = fieldRef.current;
    if (!el || reduced) return;
    return subscribeNebulaParallax((offsetY) => {
      el.style.transform = `translate3d(0, ${offsetY}px, 0)`;
    });
  }, [reduced]);

  return (
    <div
      ref={fieldRef}
      className="nebula-field absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {BLOBS.map((b, i) => (
        <div
          key={i}
          className={`nebula-blob nebula-blob--${b.variant} ${reduced ? 'nebula-blob--static' : ''}`}
          style={{
            left: b.x,
            top: b.y,
            width: b.size,
            height: b.size,
            animationDuration: reduced ? undefined : `${b.dur}s`,
            animationDelay: reduced ? undefined : `${b.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export default memo(NebulaBackground);
