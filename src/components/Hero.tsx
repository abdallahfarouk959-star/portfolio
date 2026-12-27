import { useEffect, useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { profile } from '../data/profile';
import photo from '../assets/web/abdallah-1020.webp';
import mobilePhoto from '../assets/web/abdallah-660.webp';
import Resume from './Resume';

export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  const portrait = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = hero.current!;
    const figure = portrait.current!;
    const layers = [figure, ...el.querySelectorAll<HTMLElement>('[data-text]')];
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, timer = 0, x = 0, y = 0;
    const restore = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (el.dataset.reveal) delete el.dataset.reveal;
    };
    const paint = () => {
      frame = 0;
      const boxes = layers.map(node => node.getBoundingClientRect());
      layers.forEach((node, i) => {
        node.style.setProperty('--px', `${x - boxes[i].left}px`);
        node.style.setProperty('--py', `${y - boxes[i].top}px`);
      });
      el.dataset.reveal = 'true';
    };
    const move = (e: PointerEvent) => {
      if (calm.matches || (e.target as Element).closest('a')) return;
      x = e.clientX;
      y = e.clientY;
      frame ||= requestAnimationFrame(paint);
      window.clearTimeout(timer);
      timer = window.setTimeout(restore, e.pointerType === 'touch' ? 640 : 380);
    };
    el.addEventListener('pointermove', move, { passive: true });
    el.addEventListener('pointerdown', move, { passive: true });
    const leave = (event: PointerEvent) => { if (event.pointerType === 'mouse') restore(); };
    el.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', restore, { passive: true });
    return () => {
      restore();
      window.clearTimeout(timer);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerdown', move);
      el.removeEventListener('pointerleave', leave);
      window.removeEventListener('scroll', restore);
    };
  }, []);

  return (
    <section className="hero terrain" id="hero" data-tone="paper" ref={hero} aria-labelledby="name">
      <h1 id="name" className="hero-title">
        <span className="first" data-text={profile.first}>{profile.first}</span>{' '}
        <span className="last" data-text={profile.last}>{profile.last}</span>
      </h1>
      <p className="role">{profile.role}</p>
      <div className="portrait" ref={portrait}>
        <picture>
          <source media="(max-width: 700px)" srcSet={mobilePhoto} />
          <img src={photo} width="1020" height="920" alt={`${profile.fullName} smiling at a microphone`} fetchPriority="high" />
        </picture>
        <span className="circuit" aria-hidden="true" />
      </div>
      <p className="pitch">{profile.introduction}</p>
      <div className="hero-actions">
        <a className="btn" href="#projects">See my work <ArrowDownRight size={19} aria-hidden="true" /></a>
        <Resume />
      </div>
    </section>
  );
}
