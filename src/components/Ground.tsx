import { useEffect, useRef } from 'react';
import type { GroundFrame } from '../effects/ground';

// The CPU reads only the section positions and the pointer. The worker draws
// on the GPU, with a fixed pixel budget and no polling between interactions.
function startTerrain(host: HTMLDivElement) {
  const root = document.documentElement;
  const canvas = document.createElement('canvas');
  const offscreen = canvas.transferControlToOffscreen();
  const worker = new Worker(new URL('../effects/ground.ts', import.meta.url), { type: 'module' });
  host.replaceChildren(canvas);
  const hero = document.getElementById('hero')!;
  const bands = [...document.querySelectorAll<HTMLElement>('.terrain[data-tone]')];
  const cards = [...document.querySelectorAll<HTMLElement>('[data-glow]')].reverse();
  let offsets: number[] = [];
  let width = 0, height = 0, heroHeight = 0;
  let frame = 0, last = 0, previousScroll = -1, slow = 0, time = 3;
  let x = 0, y = 0, toX = 0, toY = 0, lift = 0, target = 0;
  let budget = 760_000;
  let disposed = false;
  let inFlight = false;
  let pending = false;
  let sentAt = 0;

  const read = (): GroundFrame => {
    const dark = root.dataset.theme === 'dark';
    let tone = 'paper';
    const edges: number[] = [];
    // Only dark mode alternates between the slate and midnight backgrounds.
    for (const [i, section] of bands.entries()) {
      if (!dark) break;
      const top = offsets[i] - scrollY;
      const next = section.dataset.tone!;
      if (tone === next || top > height + 60) continue;
      if (top > -60) edges.push(top);
      tone = next;
    }
    const active = scrollY > heroHeight ? cards.find(card => {
      const box = card.getBoundingClientRect();
      return box.top < height * .6 && box.bottom > height * .3;
    }) : undefined;
    return {
      width, height, heroHeight, scroll: scrollY, x, y, lift, time, edges,
      dpr: Math.min(1.35, devicePixelRatio, Math.sqrt(budget / (width * height))),
      dark, tint: active?.dataset.glow,
      nightAtTop: (tone === 'night') !== (edges.length % 2 === 1),
    };
  };
  const schedule = () => {
    pending = true;
    if (!frame && !disposed && !document.hidden) frame = requestAnimationFrame(tick);
  };
  const tick = (now: number) => {
    frame = 0;
    // Keep only the latest view, rather than piling up expensive GPU frames
    // behind a fast trackpad or the cursor crew's compositor animations.
    if (inFlight) return;
    if (now - sentAt < 32) { schedule(); return; }
    pending = false;
    const dt = Math.min(.05, (now - last) / 1000);
    if (scrollY !== previousScroll && now - last < 160) {
      slow = Math.max(0, slow + (dt > .045 ? 1 : -.5));
      if (slow >= 7 && budget > 400_000) {
        budget *= .7;
        slow = 0;
      }
    }
    previousScroll = scrollY;
    last = now;
    time += dt * .021;
    const ease = Math.min(1, dt * 9);
    lift += (target - lift) * ease;
    x += (toX - x) * ease;
    y += (toY - y) * ease;
    sentAt = now;
    inFlight = true;
    worker.postMessage(read());
    if (Math.abs(target - lift) > .004 || Math.abs(x - toX) + Math.abs(y - toY) > .45) schedule();
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    toX = event.clientX;
    toY = event.clientY;
    if (!target && lift < .02) { x = toX; y = toY; }
    target = 1;
    schedule();
  };
  const leave = () => { target = 0; schedule(); };
  const layout = () => {
    width = host.clientWidth;
    height = host.clientHeight;
    heroHeight = hero.offsetHeight;
    offsets = bands.map(el => el.getBoundingClientRect().top + scrollY);
    schedule();
  };
  const observer = new ResizeObserver(layout);
  const stop = () => {
    if (disposed) return;
    disposed = true;
    clearTimeout(startup);
    cancelAnimationFrame(frame);
    observer.disconnect();
    removeEventListener('af-theme', schedule);
    removeEventListener('af-tone', schedule);
    removeEventListener('scroll', schedule);
    removeEventListener('pointermove', move);
    root.removeEventListener('pointerleave', leave);
    document.removeEventListener('visibilitychange', schedule);
    worker.terminate();
    canvas.remove();
    root.dataset.ground = 'fallback';
  };
  worker.onerror = stop;
  worker.onmessage = ({ data }) => {
    if (data !== 'ready' && data !== 'drawn') return stop();
    if (data === 'ready' && !disposed) {
      root.dataset.ground = 'on';
      clearTimeout(startup);
    }
    inFlight = false;
    if (pending) schedule();
  };
  const startup = window.setTimeout(stop, 2400);
  layout();
  inFlight = true;
  worker.postMessage({ canvas: offscreen, first: read() }, [offscreen]);
  observer.observe(host);
  bands.forEach(el => observer.observe(el));
  addEventListener('af-theme', schedule);
  addEventListener('af-tone', schedule);
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('pointermove', move, { passive: true });
  root.addEventListener('pointerleave', leave);
  document.addEventListener('visibilitychange', schedule);
  return stop;
}

export default function Ground() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = matchMedia('(min-width: 901px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let stop: (() => void) | undefined;
    const update = () => {
      stop?.();
      delete document.documentElement.dataset.ground;
      if (document.documentElement.dataset.motion === 'calm') {
        document.documentElement.dataset.ground = 'fallback';
        return;
      }
      if (!media.matches) return;
      try { stop = startTerrain(ref.current!); }
      catch { document.documentElement.dataset.ground = 'fallback'; }
    };
    const initial = requestAnimationFrame(update);
    media.addEventListener('change', update);
    window.addEventListener('af-motion-budget', update);
    return () => {
      cancelAnimationFrame(initial);
      media.removeEventListener('change', update);
      window.removeEventListener('af-motion-budget', update);
      stop?.();
      delete document.documentElement.dataset.ground;
    };
  }, []);
  return <div className="ground" ref={ref} aria-hidden="true" />;
}
