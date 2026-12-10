import { memo, useEffect, useLayoutEffect, useRef } from 'react';
import { stops } from '../data/chart';
import { Compass } from './ChartArt';
import type { Passage } from './archipelago';

export default memo(function DockingChart({
  passage,
  paused,
  enabled,
  introReady = true,
  onReady,
}: {
  passage: Passage;
  paused: boolean;
  enabled: boolean;
  introReady?: boolean;
  onReady: (value: boolean) => void;
}) {
  const host = useRef<HTMLDivElement>(null),
    state = useRef(passage),
    isPaused = useRef(paused),
    wakeRef = useRef<(() => void) | undefined>(undefined);

  useLayoutEffect(() => {
    state.current = passage;
    isPaused.current = paused;
    if (!paused) wakeRef.current?.();
  }, [passage, paused]);

  useEffect(() => {
    if (!introReady) return;
    const el = host.current!;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let dispose: (() => void) | undefined,
      version = 0,
      idleId = 0,
      timerId = 0;

    function reset() {
      version++;
      wakeRef.current = undefined;
      dispose?.();
      dispose = undefined;
      onReady(false);
    }

    async function load() {
      reset();
      const current = version;
      if (preference.matches) return;
      try {
        const { buildArchipelago } = await import('./archipelago');
        if (current !== version) return;
        const controller = buildArchipelago(
          el,
          () => state.current,
          () => isPaused.current,
        );
        dispose = controller;
        wakeRef.current = controller.wake;
        onReady(true);
      } catch {
        el.querySelector('canvas')?.remove();
        onReady(false);
      }
    }

    const lost = (event: Event) => {
      event.preventDefault();
      reset();
    };

    el.addEventListener('webglcontextlost', lost, true);
    preference.addEventListener('change', load);

    // Defer Three.js initialization briefly so intro reveal completes smoothly first.
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(() => void load(), { timeout: 250 });
    } else {
      timerId = window.setTimeout(() => void load(), 60);
    }

    return () => {
      version++;
      if (idleId && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timerId) window.clearTimeout(timerId);
      dispose?.();
      el.removeEventListener('webglcontextlost', lost, true);
      preference.removeEventListener('change', load);
    };
  }, [introReady, onReady]);

  return (
    <nav
      id="map"
      className={'harbor-chart ' + (enabled ? 'dimensional' : 'flat')}
      aria-labelledby="harbor-title"
    >
      <div className="harbor-title">
        <h2 id="harbor-title">Explore the map</h2>
        <Compass size={34} />
      </div>
      <div className="relief" ref={host}>
        {stops.map((s, i) => (
          <a
            key={s.id}
            href={'#' + s.id}
            aria-current={passage.progress === i + 1 ? 'location' : undefined}
          >
            {s.label}
          </a>
        ))}
      </div>
      <label className="chart-select">
        <span>Sail to</span>
        <select
          aria-label="Sail to section"
          value=""
          onChange={(e) => {
            if (e.target.value) location.hash = e.target.value;
          }}
        >
          <option value="">Choose an island</option>
          {stops.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
    </nav>
  );
});
