import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/projects';
import ProjectCard, { ProjectCredit, ProjectLink } from './ProjectCard';
import Dialog from './Dialog';
import ProjectPreview from './ProjectPreview';

const featured = PROJECTS.slice(0, 6);
const more = PROJECTS.slice(featured.length);

export default function Projects() {
  const stack = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [front, setFront] = useState(0);
  const open = (button: HTMLButtonElement, next: number) => {
    button.focus({ preventScroll: true });
    setIndex(next);
  };
  const selected = index === null ? null : PROJECTS[index];

  useEffect(() => {
    const el = stack.current!;
    const panels = [...el.querySelectorAll<HTMLElement>('.project-card')];
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const draw = () => {
      frame = 0;
      const tops = panels.map(panel => panel.getBoundingClientRect().top);
      const stacked = getComputedStyle(panels[0]).position === 'sticky';
      // Sticky cards intersect the viewport even when the next card covers them.
      const first = tops.filter(top => top <= innerHeight * .45).length - 1;
      setFront(stacked ? Math.max(first, 0) : 0);
      panels.slice(0, -1).forEach((card, i) => {
        const value = stacked ? Math.min(1, Math.max(0, (innerHeight * .9 - tops[i + 1]) / (innerHeight * .9 - 140))) : 0;
        const progress = value.toFixed(3);
        if (card.style.getPropertyValue('--progress') !== progress) card.style.setProperty('--progress', progress);
      });
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    // If the window is unusually short, scroll the card's actions into view before pinning it.
    const sizes = new ResizeObserver(entries => {
      for (const { target } of entries) {
        const card = target as HTMLElement;
        card.style.setProperty('--card-height', `${card.offsetHeight}px`);
      }
      ask();
    });
    panels.forEach(card => sizes.observe(card));
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { draw(); window.addEventListener('scroll', ask, { passive: true }); }
      else window.removeEventListener('scroll', ask);
    });
    observer.observe(el);
    window.addEventListener('resize', ask);
    media.addEventListener('change', ask);
    return () => {
      observer.disconnect();
      sizes.disconnect();
      window.removeEventListener('resize', ask);
      window.removeEventListener('scroll', ask);
      media.removeEventListener('change', ask);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="projects wrap" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title" className="sr">Featured work</h2>
      <div className="project-stack" ref={stack}>
        {featured.map((project, i) => <ProjectCard key={project.id} project={project} index={i} covered={index !== null || i < front} onOpen={event => open(event.currentTarget, i)} />)}
      </div>
      <div className="more-builds">
        <h2>More builds</h2>
        {more.map((project, i) => (
          <article id={`work-${project.id}`} key={project.id}>
            <div>
              <h3>{project.title}</h3>
              <p className="quiet">{project.desc}</p>
            </div>
            <div className="more-actions">
              <button type="button" aria-haspopup="dialog" onClick={event => open(event.currentTarget, i + featured.length)} aria-label={`Details for ${project.title}`}>Details</button>
              <ProjectLink project={project} className="more-link" />
            </div>
            <div className="thumb">
              <ProjectPreview project={project} covered={index !== null} onOpen={event => open(event.currentTarget, i + featured.length)} />
            </div>
          </article>
        ))}
      </div>
      {index !== null && selected && (
        <Dialog kind="Project" index={index} count={PROJECTS.length} onClose={() => setIndex(null)} onChange={setIndex}>
          <div className="case-study" key={selected.id}>
            <h3 id="dialog-name">{selected.title}</h3>
            <ProjectCredit project={selected} />
            <ProjectPreview project={selected} />
            <p>{selected.fullDesc}</p>
            <ul>{selected.tech.map(tool => <li key={tool}>{tool}</li>)}</ul>
            <ProjectLink project={selected} className="btn" />
          </div>
        </Dialog>
      )}
    </section>
  );
}
