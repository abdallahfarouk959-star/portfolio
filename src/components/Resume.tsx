import { Download } from 'lucide-react';
import { profile } from '../data/profile';

export default function Resume({ className = 'btn line' }: { className?: string }) {
  return (
    <a
      className={className}
      href={'./' + profile.resume}
      download={profile.resume}
      target="_blank"
      rel="noopener noreferrer"
    >
      Download CV <Download size={17} aria-hidden="true" />
    </a>
  );
}
