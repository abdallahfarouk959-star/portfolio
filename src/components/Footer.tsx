import { ArrowUp } from 'lucide-react';
import { navigation, profile } from '../data/profile';
import Resume from './Resume';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-meta">
        <p className="quiet">© {new Date().getFullYear()} Abdallah M Farouk. Crafted with React & Passion.</p>
        <nav aria-label="Footer">
          {navigation.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          <Resume className="resume-link" />
          <a href="#hero" aria-label="Back to top"><ArrowUp size={21} /></a>
        </nav>
      </div>
      <p className="signature" aria-hidden="true"><span>{profile.first}</span>{' '}<span>{profile.last}</span></p>
    </footer>
  );
}
