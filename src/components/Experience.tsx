import { ArrowUpRight, ChevronDown, GraduationCap, BriefcaseBusiness, Presentation } from 'lucide-react';
import { achievements, currentRoles, internshipDetails as internship } from '../data/profile';

export default function Experience() {
  return (
    <>
      <section id="experience" className="wrap experience" aria-labelledby="experience-title">
        <h2 id="experience-title">Education & experience</h2>
        <div className="sheets">
          {currentRoles.map(({ company, logo, role, description, duration, location }) => (
            <article key={company} className="sheet">
              <p className="quiet"><img className="organization-logo" src={logo} alt="" width="36" height="36" />{company}</p>
              <h3>{role}</h3>
              <p>{description}</p>
              <div className="period">
                <p>{duration}</p>
                <p className="quiet">{location}</p>
              </div>
            </article>
          ))}
          <article className="sheet" id="education">
            <p className="quiet"><GraduationCap size={22} /> Bachelor’s Degree</p>
            <h3>Computer Science and Information</h3>
            <a href="https://www.eelu.edu.eg/" target="_blank" rel="noopener noreferrer">Egyptian E-Learning University (EELU) <ArrowUpRight size={18} /></a>
            <div className="period">
              <p>September 2025 – Present</p>
              <p className="quiet">Aswan, Egypt</p>
            </div>
          </article>
          <article className="sheet">
            <p className="quiet"><BriefcaseBusiness size={21} /> {internship.company}</p>
            <h3>{internship.role}</h3>
            <details>
              <summary>Internship milestones <ChevronDown size={18} /></summary>
              <ul>{internship.milestones.map(item => <li key={item}>{item}</li>)}</ul>
            </details>
            <div className="period">
              <p>{internship.duration}</p>
              <p className="quiet">{internship.location}</p>
            </div>
          </article>
        </div>
      </section>
      <section id="achievements" className="wrap awards section" aria-labelledby="awards-title">
        <h2 id="awards-title">Achievements</h2>
        <div className="honors">
          {achievements.map(({ rank, title, event, text, projectId, certificateImage }) => (
            <article key={title}>
              <span className="medal">
                {rank ? <>{rank}<small>place</small></> : <><Presentation size={52} aria-hidden="true" /><small>speaker</small></>}
              </span>
              <div>
                <h3>{title}</h3>
                <p className="organizer">{event}</p>
                <p className="quiet">{text}</p>
                {certificateImage && (
                  <a className="award-project" href={certificateImage} target="_blank" rel="noopener noreferrer">View certificate <ArrowUpRight size={17} aria-hidden="true" /></a>
                )}
                {projectId && (
                  <a className="award-project" href={`#work-${projectId}`}>View project <ArrowUpRight size={17} aria-hidden="true" /></a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
