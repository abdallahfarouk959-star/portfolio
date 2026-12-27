import type { CSSProperties, MouseEventHandler } from 'react';
import { ArrowUpRight, Plus, UsersRound } from 'lucide-react';
import type { Project } from '../types';
import ProjectPreview from './ProjectPreview';

export function ProjectLink({ project, className = 'btn line' }: { project: Project; className?: string }) {
  return (
    <a className={className} href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Open site for ${project.title} in a new tab`}>
      Open site <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

export function ProjectCredit({ project }: { project: Project }) {
  const { credit } = project;
  if (!credit) return null;
  return (
    <a className="project-credit" href={credit.url} target="_blank" rel="noopener noreferrer" aria-label={`Built with ${credit.name} — open the team portfolio in a new tab`}>
      <UsersRound size={19} aria-hidden="true" /> Built with {credit.name} <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

export default function ProjectCard({ project, index, onOpen, covered }: { project: Project; index: number; onOpen: MouseEventHandler<HTMLButtonElement>; covered: boolean }) {
  const short = project.title.split(' – ')[0];
  return (
    <>
      {/* A sticky card has already moved when linked from further down the page. Anchor its grid row instead. */}
      <span id={`work-${project.id}`} className="project-anchor" style={{ gridRow: index + 1 }} aria-hidden="true" />
      <article
        className="project-card"
        data-project={project.id}
        style={{ gridRow: index + 1, '--bg': project.color, '--fg': project.ink, '--order': index } as CSSProperties}
        data-glow={project.color}
      >
        <header>
          <h3><button type="button" aria-haspopup="dialog" onClick={onOpen}>{short}</button></h3>
          <p>{project.kind}</p>
        </header>
        <div className="project-info">
          <ProjectCredit project={project} />
          <p>{project.desc}</p>
          <p className="stack-list">{project.tech.join(', ')}</p>
          <div className="row">
            <button className="btn" type="button" aria-haspopup="dialog" onClick={onOpen} aria-label={`Details for ${short}`}>Details <Plus size={18} /></button>
            <ProjectLink project={project} />
          </div>
        </div>
        <div className="project-media">
          <ProjectPreview project={project} covered={covered} />
        </div>
      </article>
    </>
  );
}
