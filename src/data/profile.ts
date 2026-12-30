import ieeeLogo from '../assets/web/ieee-aswan.webp';
import gdgLogo from '../assets/web/gdg-aswan.webp';
import ieeeWorkshop from '../assets/Certeficates/ieee-front-end-workshop.webp';

export const profile = {
  first: 'Abdallah',
  last: 'Farouk',
  fullName: 'Abdallah Mohamed Farouk',
  role: 'Full-Stack Developer',
  introduction: 'Full-Stack Developer crafting scalable web applications, interactive 3D experiences, and clean digital solutions.',
  location: 'Aswan, Egypt',
  email: 'abdallahfarouk939@gmail.com',
  resume: 'Abdallah_Mohamed_Farouk_Resume.pdf',
};

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certificates', label: 'Certificates' },
];

export const achievements = [
  {
    title: 'Front-End Workshop Speaker',
    event: 'Unlock the Unknown · IEEE Aswan Student Branch',
    text: 'I taught HTML, CSS, and JavaScript as a web development mentor at IEEE Aswan\'s Unlock the Unknown workshop, helping students explore front-end development and take their first steps in the field. Sharing what I know with students was a meaningful milestone in my own journey as a developer.',
    certificateImage: ieeeWorkshop,
  },
  {
    rank: '1st',
    title: 'AI Track',
    event: 'EELU Student Branch',
    text: 'I built a machine learning app that predicts car prices using Python and Streamlit.',
  },
  {
    rank: '3rd',
    title: 'AI Hackathon 2026',
    event: 'RAG System · Team CTRL+Z',
    text: 'My team and I built GlycoLens, a medical AI project that uses retrieval-augmented generation.',
  },
  {
    rank: '5th',
    title: 'Build With AI Hackathon',
    event: 'Orange Digital Center Egypt (ODC) & Creativa Hub Aswan',
    text: 'My team and I built Dawaii (دوائي) to help people in Egypt compare medicine prices, track doses, and read safety alerts in Arabic.',
    projectId: 'dawai',
  },
];

export const currentRoles = [
  {
    company: 'IEEE Aswan SB',
    logo: ieeeLogo,
    role: 'Web Development Member',
    description: 'I build web projects with the IEEE Aswan team.',
    duration: 'October 2026 – Present',
    location: 'Aswan, Egypt',
  },
  {
    company: 'Google Developer Groups Aswan',
    logo: gdgLogo,
    role: 'Vice Head - Web Team',
    description: 'I teach web development at GDG Aswan, walking members through code step by step.',
    duration: 'October 2026 – Present',
    location: 'Aswan, Egypt',
  },
];

export const internshipDetails = {
  role: "Front-End Development Intern",
  company: "Codveda Technologies",
  location: "Remote",
  duration: "June 2026 – July 2026",
  milestones: [
    "Architected and deployed 'Stellaris', a monolithic production-ready Space Explorer Terminal solving 3 progressive internship levels.",
    "Engineered dynamic user interfaces utilizing React.js and TypeScript, prioritizing state persistence and modular component design.",
    "Integrated NASA REST APIs to stream live spatial imagery and handled complex asynchronous error states gracefully.",
    "Optimized performance using Google Lighthouse audits, compressing asset payloads and creating customized WebGL boundaries to maximize frames-per-second."
  ]
};
