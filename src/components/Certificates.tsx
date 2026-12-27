import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Expand } from 'lucide-react';
import { CERTIFICATES } from '../data/certificates';
import Dialog from './Dialog';

export default function Certificates() {
  const [all, setAll] = useState(false);
  const [index, setIndex] = useState<number | null>(null);
  const selected = index === null ? null : CERTIFICATES[index];
  const initial = 6;

  return (
    <section id="certificates" className="certificates wrap" aria-labelledby="cert-title">
      <h2 id="cert-title">Professional certificates</h2>
      <ul className="gallery" id="certificate-gallery">
        {CERTIFICATES.map(({ title, issuer, preview, image }, i) => (
          <li key={title} hidden={!all && i >= initial}>
            <a href={image} target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" onClick={event => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              event.currentTarget.focus({ preventScroll: true });
              setIndex(i);
            }}>
              <span className="certificate-image">
                <img src={preview} alt="" loading="lazy" decoding="async" />
                <span className="expand-image"><Expand size={18} /></span>
              </span>
              <span className="certificate-label">
                <strong>{title}</strong>
                <span className="quiet">{issuer}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {CERTIFICATES.length > initial && (
        <button className="btn line disclosure" type="button" aria-expanded={all} aria-controls="certificate-gallery" onClick={event => {
          if (all) {
            const button = event.currentTarget;
            const top = button.getBoundingClientRect().top;
            requestAnimationFrame(() => {
              const y = button.getBoundingClientRect().top;
              window.scrollBy({ top: y - top, behavior: 'instant' });
            });
          }
          setAll(!all);
        }}>
          {all ? 'Show fewer certificates' : `Show all ${CERTIFICATES.length} certificates`} <ChevronDown size={18} />
        </button>
      )}
      {index !== null && selected && (
        <Dialog kind="Certificate" index={index} count={CERTIFICATES.length} onClose={() => setIndex(null)} onChange={setIndex}>
          <div className="certificate-full" key={selected.title}>
            <a href={selected.image} target="_blank" rel="noopener noreferrer" aria-label="Open full-size certificate">
              <img src={selected.image} alt={`${selected.title} certificate from ${selected.issuer}`} />
            </a>
            <div className="certificate-caption">
              <div>
                <h3 id="dialog-name">{selected.title}</h3>
                <p className="quiet">{selected.issuer}</p>
              </div>
              {selected.link && (
                <a href={selected.link} className="btn" target="_blank" rel="noopener noreferrer">Verify certificate <ArrowUpRight size={17} /></a>
              )}
            </div>
          </div>
        </Dialog>
      )}
    </section>
  );
}
