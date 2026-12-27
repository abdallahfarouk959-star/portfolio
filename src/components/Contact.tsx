import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { SOCIALS } from '../data/socials';
import Footer from './Footer';

const needs = ['a website', 'a full-stack web app', 'an API', 'a 3D experience', 'a developer on our team'];
const timelines = ['as soon as possible', 'within a month', 'within three months', 'with no rush'];
const whatsapp = SOCIALS.find(s => s.label === 'WhatsApp')!;

function StartProject() {
  const [name, setName] = useState('');
  const [need, setNeed] = useState(needs[0]);
  const [time, setTime] = useState(timelines[1]);
  const [notes, setNotes] = useState('');
  const message = [`Hi Abdallah,${name.trim() ? ` I’m ${name.trim()}.` : ''} I need ${need} ${time}.`, notes.trim()].filter(Boolean).join('\n\n');
  const subject = need === needs[4] ? 'A role on our team' : 'A project';
  return (
    <form className="project-form" onSubmit={e => e.preventDefault()}>
      <p className="sentence">
        Hi Abdallah, I’m{' '}
        <input aria-label="Your name" autoComplete="name" placeholder="your name" maxLength={60} value={name} onChange={e => setName(e.target.value)} style={{ width: `${Math.max(9, name.length + 1)}ch` }} />.
        {' '}I need{' '}
        <select aria-label="What you need" value={need} onChange={e => setNeed(e.target.value)}>
          {needs.map(n => <option key={n}>{n}</option>)}
        </select>{' '}
        <select aria-label="When you need it" value={time} onChange={e => setTime(e.target.value)}>
          {timelines.map(t => <option key={t}>{t}</option>)}
        </select>.
      </p>
      <label>
        <span>Anything else I should know? (optional)</span>
        <textarea rows={3} maxLength={900} value={notes} onChange={e => setNotes(e.target.value)} />
      </label>
      <div className="row">
        <a className="btn" href={`${whatsapp.link}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
          {whatsapp.icon} WhatsApp
        </a>
        <a className="btn line" href={`mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`}>
          <Mail size={19} aria-hidden="true" /> Email
        </a>
      </div>
      <p className="quiet note">Review your message in WhatsApp or your email app before you send it.</p>
    </form>
  );
}

function CopyEmail() {
  const [status, setStatus] = useState('Copy email');
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus('Copied');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById('email')!);
      window.getSelection()?.removeAllRanges();
      window.getSelection()?.addRange(range);
      setStatus('Email selected. Copy it to share.');
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus('Copy email'), 2600);
  };
  return (
    <button className="copy" type="button" onClick={copy} aria-live="polite">
      {status === 'Copied' ? <Check size={17} /> : <Copy size={17} />} {status}
    </button>
  );
}

export default function Contact() {
  return (
    <div className="contact terrain" data-tone="night">
      <section id="contact" className="wrap section" aria-labelledby="contact-title">
        <h2 id="contact-title">Start a project</h2>
        <div className="contact-columns">
          <StartProject />
          <div className="direct">
            <p>Currently looking for new opportunities and collaborations. Feel free to reach out through any of these platforms.</p>
            <a id="email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyEmail />
            <ul className="social-links">
              {SOCIALS.map(({ label, icon, link }) => (
                <li key={label}>
                  <a href={link} target="_blank" rel="noopener noreferrer">
                    {icon} {label} <ArrowUpRight size={19} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
