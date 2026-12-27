import { useEffect, useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { profile } from '../data/profile';
import { PROJECTS } from '../data/projects';
import Resume from './Resume';

const statement = 'I am a Full-Stack Developer and Computer Science student focused on building high-performance, responsive web applications.';

export default function About() {
  const text = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = text.current!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const words = [...el.children] as HTMLElement[];
    let frame = 0;
    const draw = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const progress = (innerHeight * .89 - top) / (height + innerHeight * .25);
      words.forEach((word, i) => {
        const opacity = calm.matches ? 1 : Math.max(.55, Math.min(1, (progress * (words.length + 2) - i) / 2));
        if (word.style.opacity !== String(opacity)) word.style.opacity = String(opacity);
      });
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { draw(); window.addEventListener('scroll', ask, { passive: true }); }
      else window.removeEventListener('scroll', ask);
    });
    observer.observe(el);
    calm.addEventListener('change', ask);
    window.addEventListener('resize', ask);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
      calm.removeEventListener('change', ask);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="about wrap section" id="about" aria-labelledby="about-title">
      <h2 className="sr" id="about-title">About me</h2>
      <p className="statement" ref={text}>
        {statement.split(' ').map((word, i) => <span key={i}>{word} </span>)}
      </p>
      <div className="biography quiet">
        <p>I bridge the gap between design and scalable code, turning complex requirements into seamless, interactive user experiences using React, TypeScript, and modern web standards.</p>
        <p>With hands-on experience spanning interactive 3D interfaces, full-stack integrations, and client projects, I prioritize clean architecture, accessible UI, and performance optimization.</p>
      </div>
      <div className="about-lower">
        <dl>
          <div><dt>CS Student</dt><dd>{profile.location}</dd></div>
          <div><dt>Live Projects</dt><dd><a href="#projects">{PROJECTS.length}+</a></dd></div>
          <div><dt>Professional Certificates</dt><dd><a href="#certificates">12+</a></dd></div>
        </dl>
        <div className="row">
          <a className="btn" href="#contact">Get in touch <ArrowDownRight size={18} /></a>
          <Resume />
        </div>
      </div>
    </section>
  );
}
