import { useEffect, useRef } from 'react';
import { markPath } from '../effects/mark';
import type { IntroRequest } from '../effects/intro';

export default function Intro({ onFinish }: { onFinish: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== 'play') {
      onFinish();
      return;
    }
    const site = document.querySelector<HTMLElement>('.site')!;
    site.inert = true;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = matchMedia('(pointer: fine) and (min-width: 901px)').matches;
    let worker: Worker | undefined;
    let ended = false;
    let frame = 0;
    const finish = () => {
      if (ended) return;
      ended = true;
      delete root.dataset.intro;
      site.inert = false;
      onFinish();
    };
    const reveal = () => {
      if (ended || !root.dataset.intro) return finish();
      root.dataset.intro = 'reveal';
      site.inert = false;
      layer.current?.classList.add('opening');
    };

    // The CSS wall may already be visible when the app starts. Count its
    // displayed time, excluding the wait for the first paint on a cold load.
    const now = performance.now();
    const first = performance.getEntriesByName('first-contentful-paint')[0];
    const started = import.meta.env.DEV ? now : first?.startTime ?? now;
    const elapsed = Math.max(0, now - started);
    const opening = desktop ? 1280 : 790;
    const revealTimer = window.setTimeout(reveal, Math.max(0, opening - elapsed));
    const endTimer = window.setTimeout(finish, Math.max(0, opening + 1010 - elapsed));
    if (desktop && elapsed < 630 && typeof canvas.current?.transferControlToOffscreen === 'function') {
      frame = requestAnimationFrame(() => {
        if (ended || !canvas.current) return;
        try {
          worker = new Worker(new URL('../effects/intro.ts', import.meta.url), { type: 'module' });
          const offscreen = canvas.current.transferControlToOffscreen();
          const request: IntroRequest = {
            canvas: offscreen, width: innerWidth, height: innerHeight, dpr: devicePixelRatio,
            dark: root.dataset.theme === 'dark', started: performance.timeOrigin + started,
          };
          worker.onmessage = () => {
            if (!ended && root.dataset.intro === 'play') layer.current?.classList.add('live');
          };
          worker.onerror = () => layer.current?.classList.remove('live');
          worker.postMessage(request, [offscreen]);
        } catch {
          worker?.terminate(); // Keep the CSS version if a graphics worker cannot start.
        }
      });
    }
    const skipKey = (event: KeyboardEvent) => {
      if (!['Tab', 'Shift', 'Meta', 'Alt', 'Control'].includes(event.key)) finish();
    };
    window.addEventListener('keydown', skipKey);
    window.addEventListener('wheel', finish, { passive: true });
    window.addEventListener('touchmove', finish, { passive: true });
    window.addEventListener('hashchange', finish);
    reduced.addEventListener('change', finish);
    return () => {
      ended = true;
      site.inert = false;
      clearTimeout(revealTimer);
      clearTimeout(endTimer);
      cancelAnimationFrame(frame);
      worker?.terminate();
      window.removeEventListener('keydown', skipKey);
      window.removeEventListener('wheel', finish);
      window.removeEventListener('touchmove', finish);
      window.removeEventListener('hashchange', finish);
      reduced.removeEventListener('change', finish);
    };
  }, [onFinish]);

  return (
    <div className="intro" ref={layer} onClick={() => {
      delete document.documentElement.dataset.intro;
      onFinish();
    }}>
      <svg viewBox="-1 -1 40 22" aria-hidden="true">
        <defs>
          <linearGradient id="tile" x2="0.2" y2="1">
            <stop stopColor="#fffcf7" />
            <stop offset=".48" stopColor="#cccac1" />
            <stop offset="1" stopColor="#fcf4e4" />
          </linearGradient>
          <pattern id="grooves" width="1" height="1" patternUnits="userSpaceOnUse">
            <path d="M0 1V0H1" fill="none" stroke="#352e29" strokeOpacity=".6" strokeWidth=".08" />
          </pattern>
        </defs>
        <path d={markPath} fill="#ae6c32" transform="translate(-.5 1.8)" />
        <path d={markPath} fill="#283441" transform="translate(-.4 1.6)" />
        <path d={markPath} fill="#696864" transform="translate(-.28 1)" />
        <path d={markPath} fill="#95938d" transform="translate(-.14 .5)" />
        <path d={markPath} fill="url(#tile)" />
        <path d={markPath} fill="url(#grooves)" />
      </svg>
      <canvas ref={canvas} aria-hidden="true" />
      <button type="button">Skip intro</button>
    </div>
  );
}
