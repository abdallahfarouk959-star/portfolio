import { useCallback, useEffect } from 'react';
import { markPath } from '../effects/mark';

export default function Intro({ onFinish }: { onFinish: () => void }) {
  const finish = useCallback(() => {
    delete document.documentElement.dataset.intro;
    const site = document.querySelector<HTMLElement>('.site');
    if (site) site.inert = false;
    onFinish();
  }, [onFinish]);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== 'play') {
      finish();
      return;
    }
    const site = document.querySelector<HTMLElement>('.site')!;
    site.inert = true;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || document.hidden) {
      finish();
      return;
    }
    const reveal = () => {
      if (!root.dataset.intro) return finish();
      root.dataset.intro = 'reveal';
      site.inert = false;
    };
    // No shader compilation or transferred canvas on the critical path. The
    // metallic monogram is an SVG with compositor-only opacity/transform motion.
    const revealTimer = window.setTimeout(reveal, 980);
    const endTimer = window.setTimeout(finish, 1440);
    const skipKey = (event: KeyboardEvent) => {
      if (!['Shift', 'Meta', 'Alt', 'Control'].includes(event.key)) finish();
    };
    const visibility = () => { if (document.hidden) finish(); };
    window.addEventListener('keydown', skipKey);
    window.addEventListener('wheel', finish, { passive: true });
    window.addEventListener('touchstart', finish, { passive: true });
    window.addEventListener('hashchange', finish);
    document.addEventListener('visibilitychange', visibility);
    reduced.addEventListener('change', finish);
    return () => {
      site.inert = false;
      clearTimeout(revealTimer);
      clearTimeout(endTimer);
      window.removeEventListener('keydown', skipKey);
      window.removeEventListener('wheel', finish);
      window.removeEventListener('touchstart', finish);
      window.removeEventListener('hashchange', finish);
      document.removeEventListener('visibilitychange', visibility);
      reduced.removeEventListener('change', finish);
    };
  }, [finish]);

  return (
    <div className="intro" onClick={finish}>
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
      <p className="intro-caption" aria-hidden="true">Abdallah Farouk <span>Full-Stack Developer</span></p>
      <button type="button" onClick={finish}>Skip intro</button>
    </div>
  );
}
