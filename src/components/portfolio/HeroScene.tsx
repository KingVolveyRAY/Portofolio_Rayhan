'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

export function HeroScene({ progressLabel }: { progressLabel: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = stage.current;
    const surface = canvas.current;
    if (!frame || !surface) return;

    const desktop = matchMedia('(min-width: 850px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let dispose: (() => void) | undefined;
    let closed = false;

    async function update() {
      if (!frame || !surface) return;
      if (!desktop.matches) {
        dispose?.();
        dispose = undefined;
        return;
      }
      if (dispose) return;
      try {
        const { mountOrbitRenderer } = await import('./projected-orbits');
        if (!closed && desktop.matches && !dispose) dispose = mountOrbitRenderer(frame, surface);
      } catch {
        // The illustration remains visible if its animation module is unavailable.
      }
    }

    void update();
    desktop.addEventListener('change', update);
    return () => {
      closed = true;
      desktop.removeEventListener('change', update);
      dispose?.();
    };
  }, []);

  return (
    <div className="hero-stage" ref={stage}>
      <div className="hero-orbit" aria-hidden="true" />
      <div className="core-image">
        <Image
          src="/images/orbital-core.webp" alt="" fill loading="eager" fetchPriority="high"
          sizes="(max-width: 700px) 100vw, (max-width: 1200px) 54vw, 710px"
          onLoad={() => setReady(true)} onError={() => setReady(true)}
        />
      </div>
      <canvas className="hero-particles" ref={canvas} aria-hidden="true" />
      <div className="scene-loader" data-ready={ready} role="progressbar" aria-label={progressLabel} aria-valuemin={0} aria-valuemax={1} aria-valuenow={ready ? 1 : undefined} aria-hidden={ready}>
        <span>R<span>.</span></span><i />
      </div>
      <span className="core-cross core-cross-top" aria-hidden="true">+</span>
      <span className="core-cross core-cross-bottom" aria-hidden="true">+</span>
    </div>
  );
}
