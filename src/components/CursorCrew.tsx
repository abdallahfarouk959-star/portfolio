import { useEffect, useRef } from 'react';
import { startCursorBuild } from '../effects/cursor-build';
import { startPacedScroll } from '../effects/paced-scroll';

/** Decorative collaborators; the visitor's own pointer and all controls stay native. */
export default function CursorCrew() {
  const overlay = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let stopBuild: (() => void) | undefined;
    let stopScroll: (() => void) | undefined;
    const sync = () => {
      stopBuild?.();
      stopScroll?.();
      if (motion.matches) return;
      stopBuild = startCursorBuild(overlay.current!);
      stopScroll = startPacedScroll();
    };
    sync();
    motion.addEventListener('change', sync);
    return () => {
      motion.removeEventListener('change', sync);
      stopBuild?.();
      stopScroll?.();
    };
  }, []);

  return (
    <div className="cursor-crew" ref={overlay} aria-hidden="true">
      {['Layout', 'Type', 'Details'].map((name, i) => (
        <div className={`crew-member crew-member-${i}`} key={name}>
          <div className="crew-selection"><i /><i /><i /><i /></div>
          <div className="crew-caret" />
          <div className="crew-pointer">
            <svg viewBox="0 0 24 30" width="24" height="30" fill="none">
              <path d="M3 2.5 20.5 18l-8 .9-4.6 7.7L3 2.5Z" />
            </svg>
            <span>{name}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
