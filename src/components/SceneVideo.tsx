import { memo, useEffect, useRef, useState } from 'react';
import media from '../data/scene-media.json';

export type Scene = keyof typeof media;

export const SceneVideo = memo(function SceneVideo({
  scene,
  prepare,
  playing,
  visible,
  paused,
  warmPoster = false,
  onArtwork,
}: {
  scene: Scene;
  prepare: boolean;
  playing: boolean;
  visible: boolean;
  warmPoster?: boolean;
  paused: boolean;
  onArtwork?: (scene: Scene) => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const asset = media[scene];
  const [posterReady, setPosterReady] = useState(false);
  useEffect(() => {
    if (prepare && posterReady) onArtwork?.(scene);
  }, [prepare, posterReady, onArtwork, scene]);

  useEffect(() => {
    const el = video.current!;
    const surface = layer.current!;
    let cancelled = false;
    let frame = 0,
      paint = 0;

    function reveal() {
      if (!cancelled && !el.paused && el.readyState >= 2) {
        surface.dataset.frame = 'true';
        onArtwork?.(scene);
      }
    }
    // With no compositor callback, wait for playback and a completed paint.
    function afterPlaying() {
      stopGestureRetry();
      if (typeof el.requestVideoFrameCallback === 'function') {
        frame = el.requestVideoFrameCallback(reveal);
      } else {
        paint = requestAnimationFrame(() => {
          paint = requestAnimationFrame(reveal);
        });
      }
    }
    function stopGestureRetry() {
      document.removeEventListener('click', sync, true);
      document.removeEventListener('keydown', sync, true);
    }
    function sync() {
      if (document.hidden || paused || !prepare) {
        el.pause();
        return;
      }
      if (!el.hasAttribute('src')) {
        const compact =
          matchMedia('(max-width: 800px)').matches ||
          ('hevc' in asset && !el.canPlayType('video/mp4; codecs="hvc1.1.6.H180.90"'));
        el.src = compact ? asset.compact : asset.desktop;
      }
      if (playing) {
        el.play().catch((error: DOMException) => {
          if (!cancelled && error.name === 'NotAllowedError') {
            document.addEventListener('click', sync, true);
            document.addEventListener('keydown', sync, true);
          }
        });
      } else {
        el.pause();
      }
    }
    function retryCompatibleStream() {
      if (!cancelled && 'hevc' in asset && el.getAttribute('src') === asset.desktop) {
        delete surface.dataset.frame;
        el.src = asset.compact;
        sync();
      }
    }
    el.addEventListener('error', retryCompatibleStream);
    el.addEventListener('playing', afterPlaying);
    document.addEventListener('visibilitychange', sync);
    sync();
    if (!el.paused && el.readyState >= 2 && !surface.dataset.frame) afterPlaying();
    return () => {
      cancelled = true;
      stopGestureRetry();
      el.removeEventListener('error', retryCompatibleStream);
      el.removeEventListener('playing', afterPlaying);
      document.removeEventListener('visibilitychange', sync);
      if (frame) el.cancelVideoFrameCallback(frame);
      cancelAnimationFrame(paint);
    };
  }, [asset, scene, prepare, playing, paused, onArtwork]);

  return (
    <div ref={layer} className="scene-media" hidden={!visible} aria-hidden="true">
      <video ref={video} muted playsInline loop preload="metadata" />
      {(prepare || warmPoster || posterReady) && (
        <img
          className="scene-poster"
          src={asset.poster}
          alt=""
          onLoad={() => setPosterReady(true)}
        />
      )}
    </div>
  );
});
