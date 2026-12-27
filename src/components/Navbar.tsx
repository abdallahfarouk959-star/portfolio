import { useEffect, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { navigation, profile } from '../data/profile';
import { markPath } from '../effects/mark';
import Resume from './Resume';

function ThemeSwitch() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === 'dark'), []);
  const label = `Switch to ${dark ? 'light' : 'dark'} mode`;
  const change = (button: HTMLButtonElement) => {
    const root = document.documentElement;
    if (root.dataset.switching) return;
    const next = dark ? 'light' : 'dark';
    const apply = () => {
      setDark(!dark);
      root.dataset.theme = next;
      try { localStorage.setItem('af-theme', next); } catch { /* A private session can still switch. */ }
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#e8edf0' : '#152a3c');
      window.dispatchEvent(new Event('af-theme'));
    };
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.dataset.switching = 'true';
    const transition = document.startViewTransition(apply);
    transition.ready.then(() => {
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, {
        duration: 630, easing: 'cubic-bezier(.5, 0, .2, 1)', pseudoElement: '::view-transition-new(root)',
      });
    }).catch(() => {});
    transition.finished.finally(() => delete root.dataset.switching);
  };
  return (
    <button className="theme-toggle" type="button" onClick={e => change(e.currentTarget)} aria-label={label} title={label}>
      {dark ? <Moon size={21} /> : <Sun size={22} />}
    </button>
  );
}

function Companion() {
  return (
    <svg viewBox="0 0 44 42" aria-hidden="true">
      <defs>
        <linearGradient id="metal" x2=".3" y2="1">
          <stop stopColor="#fbfaf7" />
          <stop offset=".65" stopColor="#d2dde4" />
          <stop offset="1" stopColor="#708ca0" />
        </linearGradient>
      </defs>
      <path fill="#638097" d="M15 35h14l3 7H12z" />
      <rect x="2" y="19" width="40" height="10" rx="5" fill="#738ea2" />
      <rect x="6" y="8" width="32" height="30" rx="12" fill="url(#metal)" />
      <path fill="#172b3d" d="M6 18Q1 14 6 10Q4 5 12 6Q12 1 18 3Q24 -2 28 3Q35 1 35 7Q44 8 38 18Q35 13 29 15Q24 17 21 14Q16 17 12 14Z" />
      <path d="M8 21Q8 18 12 18H18Q22 18 22 21Q22 18 26 18H32Q36 18 36 21L35 27Q34 31 30 31H27Q23 31 22 25Q21 31 17 31H14Q10 31 9 27Z" fill="#0d1b2a" />
      <g className="bot-eyes" fill="#ffbc6e">
        <rect x="13.5" y="21" width="4" height="7" rx="2" />
        <rect x="26.5" y="21" width="4" height="7" rx="2" />
      </g>
    </svg>
  );
}

export default function Navbar() {
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const bar = header.current!;
    const pill = bar.querySelector<HTMLElement>('.pill')!;
    const bot = bar.querySelector<HTMLElement>('.companion')!;
    const eyes = bar.querySelector<SVGGElement>('.bot-eyes')!;
    const brand = bar.querySelector<HTMLElement>('.brand-mark')!;
    const links = [...pill.querySelectorAll<HTMLAnchorElement>('[data-link]')];
    const sections = links.map(link => document.getElementById(link.dataset.link!)!);
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const about = document.getElementById('about')!;
    const work = document.getElementById('work-turn')!;
    const contact = document.getElementById('contact')!;
    const menu = bar.querySelector<HTMLElement>('.mobile-sheet')!;
    let current = -2;
    let frame = 0;
    let eyeFrame = 0;
    let botX = 0;
    const place = () => {
      const target = links[current];
      const visible = target?.offsetWidth;
      const rect = (visible ? target : brand).getBoundingClientRect();
      const left = rect.left - pill.getBoundingClientRect().left;
      const center = left + rect.width / 2;
      botX = rect.left + rect.width / 2;
      pill.style.setProperty('--bot-x', `${center}px`);
      pill.style.setProperty('--spot', `${left}px`);
      pill.style.setProperty('--spot-width', `${rect.width}px`);
      pill.dataset.active = String(!!visible && target.dataset.link !== 'contact');
    };
    const read = () => {
      frame = 0;
      const at = innerHeight * 0.43;
      const isNight = (about.getBoundingClientRect().top < 56 && work.getBoundingClientRect().bottom > 56 && work.dataset.tone === 'night') || contact.getBoundingClientRect().top < 56;
      const tone = isNight ? 'night' : 'paper';
      if (bar.dataset.tone !== tone) bar.dataset.tone = tone;
      if (bar.dataset.top !== String(scrollY < 40)) bar.dataset.top = String(scrollY < 40);
      let active = -1;
      sections.forEach((section, i) => {
        if ((section.id === 'projects' ? work : section).getBoundingClientRect().top < at) active = i;
      });
      if (active === current) return;
      const hop = current !== -2 && !calm.matches;
      current = active;
      links.forEach((link, i) => {
        const mobile = menu.querySelector(`[href="#${link.dataset.link}"]`);
        if (active === i) {
          mobile?.setAttribute('aria-current', 'location');
          link.setAttribute('aria-current', 'location');
        } else {
          mobile?.removeAttribute('aria-current');
          link.removeAttribute('aria-current');
        }
      });
      place();
      if (hop && links[current]?.offsetWidth) {
        bot.animate([
          { transform: 'translateY(0) scaleY(1)' }, { transform: 'translateY(-10px) rotate(8deg)' },
          { transform: 'translateY(1px) scaleY(.9)' }, { transform: 'none' },
        ], { duration: 540, easing: 'ease-out' });
      }
    };
    const schedule = () => { frame ||= requestAnimationFrame(read); };
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || calm.matches || eyeFrame) return;
      eyeFrame = requestAnimationFrame(() => {
        eyeFrame = 0;
        const dx = event.clientX - botX;
        const dy = event.clientY - 24;
        const distance = Math.max(80, Math.hypot(dx, dy));
        eyes.style.transform = `translate(${dx / distance * 2.4}px, ${dy / distance * 1.7}px)`;
      });
    };
    const observer = new ResizeObserver(place);
    observer.observe(pill);
    observer.observe(bar);
    links.forEach(link => observer.observe(link));
    read();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('af-tone', schedule);
    window.addEventListener('pointermove', follow, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(eyeFrame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('af-tone', schedule);
      window.removeEventListener('pointermove', follow);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const wide = matchMedia('(min-width: 981px)');
    const rest = document.querySelectorAll<HTMLElement>('.site > :is(main, .contact, .skip-link)');
    rest.forEach(node => node.inert = true);
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        toggle.current?.focus();
      }
    };
    wide.addEventListener('change', close);
    window.addEventListener('keydown', escape);
    window.addEventListener('hashchange', close);
    return () => {
      rest.forEach(node => node.inert = false);
      wide.removeEventListener('change', close);
      window.removeEventListener('keydown', escape);
      window.removeEventListener('hashchange', close);
    };
  }, [open]);

  return (
    <header ref={header} className="masthead" data-tone="paper" data-open={open} data-top="true">
      <div className="pill">
        <span className="companion" aria-hidden="true"><Companion /></span>
        <a href="#hero" className="brand" onClick={close} aria-label="Abdallah Farouk, home">
          <svg viewBox="0 0 38 18" fill="currentColor" className="brand-mark" aria-hidden="true"><path d={markPath} /></svg>
          <span>{profile.first} {profile.last}</span>
        </a>
        <nav aria-label="Main" className="nav-links">
          <span className="nav-spot" aria-hidden="true" />
          {navigation.map(({ id, label }) => <a key={id} data-link={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <ThemeSwitch />
          <a href="#contact" data-link="contact" className="btn start" onClick={close}>Start a project</a>
          <button ref={toggle} type="button" aria-controls="mobile-nav" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} className="menu-toggle" onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </div>
      <nav className="mobile-sheet" id="mobile-nav" aria-label="Mobile" inert={!open}>
        {navigation.map(({ id, label }) => <a key={id} onClick={close} href={`#${id}`}>{label}</a>)}
        <div className="row">
          <a className="btn" href="#contact" onClick={close}>Start a project</a>
          <Resume />
        </div>
      </nav>
    </header>
  );
}
