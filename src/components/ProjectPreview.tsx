import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEventHandler } from 'react';
import { Pause, Play } from 'lucide-react';
import type { Project } from '../types';

type Props = {
  project: Project;
  covered?: boolean;
  onOpen?: MouseEventHandler<HTMLButtonElement>;
};

export default function ProjectPreview({ project, covered = false, onOpen }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [automatic, setAutomatic] = useState(false);
  const [manual, setManual] = useState<boolean>();
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [width, height] = project.imageSize ?? [1008, 480];
  const title = project.title.split(' – ')[0];

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const preference = () => setAutomatic(!motion.matches && !connection?.saveData);
    preference();
    motion.addEventListener('change', preference);
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .35;
      update();
    }, { threshold: .35 });
    observer.observe(frame.current!);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', preference);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  const playing = manual ?? automatic;
  const play = useCallback(() => {
    const node = video.current!;
    node.muted = true;
    if (!node.hasAttribute('src')) node.src = project.clip;
    node.play().catch(error => {
      if (error.name !== 'AbortError') setManual(false);
    });
  }, [project.clip]);

  useEffect(() => {
    const node = video.current!;
    if (!visible || covered || !playing || failed) {
      node.pause();
      return;
    }
    // Avoid downloading every clip when jumping straight to a later section.
    const timer = node.paused ? window.setTimeout(play, 140) : undefined;
    return () => {
      clearTimeout(timer);
      node.pause();
    };
  }, [visible, covered, playing, play, failed]);

  function toggle() {
    // Some mobile browsers require play() directly within the tap event.
    if (!playing) play();
    setManual(!playing);
  }

  const media = (
    <>
      <img src={onOpen ? project.preview : project.image} alt="" width={width} height={height} loading="lazy" decoding="async" />
      <video ref={video} muted playsInline loop preload="none" disablePictureInPicture aria-hidden="true"
        className={ready && !failed ? 'is-ready' : undefined} onPlaying={() => setReady(true)} onError={() => setFailed(true)} />
    </>
  );

  return (
    <div ref={frame} className="project-preview" style={{ '--preview-ratio': width / height } as CSSProperties}
      dir={project.id === 'etqan' || project.id === 'dawai' ? 'rtl' : 'ltr'}>
      {onOpen ? (
        <button type="button" aria-haspopup="dialog" onClick={onOpen} aria-label={`View ${project.title}`}>{media}</button>
      ) : (
        <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${title}`}>{media}</a>
      )}
      {!failed && (
        <button type="button" className="preview-toggle" aria-label={`${playing ? 'Pause' : 'Play'} ${title} preview`}
          onClick={toggle}>
          {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
        </button>
      )}
    </div>
  );
}
