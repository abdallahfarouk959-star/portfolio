import { useEffect, useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { SkillIcon, type SkillName } from '../data/skills';
import { profile } from '../data/profile';
import { PROJECTS } from '../data/projects';

const groups: { title: string; tools: SkillName[]; example: string; text: string }[] = [
  { title: 'Front end', tools: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Redux Toolkit', 'HTML', 'CSS'], example: 'aswan', text: 'I built a multilingual cruise booking flow with date and price filters.' },
  { title: '3D & motion', tools: ['Three.js', 'Framer Motion'], example: 'stellaris', text: 'I put NASA imagery, custom shaders and orbital paths into an interactive solar system.' },
  { title: 'Back end', tools: ['Node.js', 'Firebase'], example: 'instaclone', text: 'I use Express to handle bookings and Firebase for authentication, uploads and live updates.' },
  { title: 'Languages & tools', tools: ['Python', 'Java', 'Git & GitHub'], example: '', text: 'I use Git for version control and Python for machine learning projects.' },
];
const panels = groups.slice(0, 3).map(group => PROJECTS.find(p => p.id === group.example)!);

export default function Skills() {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = section.current!;
    const items = [...el.querySelectorAll<HTMLElement>('.skill-group')];
    const animated = matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    const position = () => {
      frame = 0;
      let current = items.length - 1;
      while (current >= 0 && items[current].getBoundingClientRect().top >= innerHeight * .62) current--;
      if (el.dataset.layer !== String(current)) el.dataset.layer = String(current);
    };
    const ask = () => { frame ||= requestAnimationFrame(position); };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { position(); window.addEventListener('scroll', ask, { passive: true }); }
      else window.removeEventListener('scroll', ask);
    });
    const sync = () => {
      observer.disconnect();
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
      if (animated.matches) {
        observer.observe(el);
        window.addEventListener('resize', ask);
      }
    };
    sync();
    animated.addEventListener('change', sync);
    return () => {
      animated.removeEventListener('change', sync);
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', ask);
      window.removeEventListener('scroll', ask);
    };
  }, []);

  return (
    <section className="skills wrap" id="skills" ref={section} aria-labelledby="skills-title">
      <h2 id="skills-title">What I work with</h2>
      <p className="quiet skill-intro"><span className="compact-intro">{profile.introduction} </span>Focused on performance, modern architecture, and exceptional user experience.</p>
      <div className="skill-split">
        <div>
          {groups.map(({ title, tools, text }, i) => (
            <article className="skill-group" key={title}>
              <h3>{title}</h3>
              <ul>
                {tools.map(name => (
                  <li key={name}>
                    <SkillIcon name={name} />{name}
                  </li>
                ))}
              </ul>
              <p className="quiet">{text}</p>
              {panels[i] && (
                <a className="skill-example" href={`#work-${panels[i].id}`}>
                  <img src={panels[i].preview} alt="" width="700" height="334" loading="lazy" decoding="async" />
                  <span>See it in <u>{panels[i].title.split(' – ')[0]}</u></span>
                  <ArrowDownRight size={18} aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
        <div className="skill-stage" aria-hidden="true">
          <div className="skill-layers">
            {panels.map(project => (
              <div className="skill-layer" key={project.id}>
                <img src={project.preview} alt="" width="700" height="334" loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
