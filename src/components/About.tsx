import { ArrowDownRight } from 'lucide-react';
import { profile } from '../data/profile';
import { PROJECTS } from '../data/projects';
import Resume from './Resume';

const statement = 'I am a Full-Stack Developer and Computer Science student focused on building high-performance, responsive web applications.';

export default function About() {
  return (
    <section className="about wrap section" id="about" aria-labelledby="about-title">
      <h2 className="sr" id="about-title">About me</h2>
      <p className="statement">{statement}</p>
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
