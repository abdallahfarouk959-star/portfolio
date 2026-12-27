import { useEffect, useRef } from 'react';

/** Center the upright of the K in the viewport, then let the paper show through. */
export default function WorkTurn() {
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stage.current!;
    const word = el.querySelector('span')!;
    const media = matchMedia('(min-width: 901px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    const draw = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const t = media.matches ? Math.min(1, Math.max(0, -rect.top / (rect.height - innerHeight))) : 0;
      const scale = Math.exp(Math.log(47) * Math.pow(Math.min(1, t * 1.28), 1.65));
      word.style.transform = `translateX(${-31.8 * (1 - 1 / scale)}%) scale(${scale})`;
      word.style.setProperty('--paper-fade', String(Math.min(1, Math.max(0, (.79 - t) / .36))));
      word.style.setProperty('--night-fade', String(Math.min(1, Math.max(0, (1 - t) / .2))));
      const tone = t > .77 ? 'paper' : 'night';
      if (el.dataset.tone !== tone) {
        el.dataset.tone = tone;
        window.dispatchEvent(new Event('af-tone'));
      }
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { draw(); window.addEventListener('scroll', ask, { passive: true }); }
      else window.removeEventListener('scroll', ask);
    });
    observer.observe(el);
    window.addEventListener('resize', ask);
    media.addEventListener('change', ask);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', ask);
      window.removeEventListener('scroll', ask);
      media.removeEventListener('change', ask);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={stage} className="work-turn terrain" id="work-turn" data-tone="night" aria-hidden="true">
      <div><span>WORK</span></div>
    </div>
  );
}
