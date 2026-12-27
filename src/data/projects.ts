import type { Project } from '../types';
import aswanClip from '../assets/web/projects/aswan.mp4';
import aswan from '../assets/web/projects/aswan.webp';
import aswanSmall from '../assets/web/projects/aswan-sm.webp';
import etqanClip from '../assets/web/projects/etqan.mp4';
import etqan from '../assets/web/projects/etqan.webp';
import etqanSmall from '../assets/web/projects/etqan-sm.webp';
import dawaiClip from '../assets/web/projects/dawai.mp4';
import dawai from '../assets/web/projects/dawai.webp';
import dawaiSmall from '../assets/web/projects/dawai-sm.webp';
import stellarisClip from '../assets/web/projects/stellaris.mp4';
import stellaris from '../assets/web/projects/stellaris.webp';
import stellarisSmall from '../assets/web/projects/stellaris-sm.webp';
import moxxClip from '../assets/web/projects/moxx.mp4';
import moxx from '../assets/web/projects/moxx.webp';
import moxxSmall from '../assets/web/projects/moxx-sm.webp';
import instacloneClip from '../assets/web/projects/instaclone.mp4';
import instaclone from '../assets/web/projects/instaclone.webp';
import instacloneSmall from '../assets/web/projects/instaclone-sm.webp';
import plantClip from '../assets/web/projects/plant.mp4';
import plant from '../assets/web/projects/plant.webp';
import plantSmall from '../assets/web/projects/plant-sm.webp';
import portfolioClip from '../assets/web/projects/portfolio.mp4';
import portfolio from '../assets/web/projects/portfolio.webp';
import portfolioSmall from '../assets/web/projects/portfolio-sm.webp';

const aoNexus = { name: 'AO Nexus', url: 'https://team-portfolio-sigma.vercel.app/' };

export const PROJECTS: Project[] = [
  {
    title: "Egypt Holiday Aswan – Luxury Nile Cruises & Tours",
    desc: "A production-grade travel & cruise booking platform with multi-language support and real-time reservation dispatching.",
    fullDesc:
      "A commercial single-page booking application (SPA) engineered for an Egyptian luxury tourism operator. The platform features dynamic cruise cataloging, sophisticated itinerary-based date filtering, seamless multi-lingual localization (English & French via i18next), and an automated booking dispatch engine built with Express and Nodemailer. Architected for top-tier web performance, it leverages route-level code splitting (React.lazy), dynamic asset chunking, and memoized price-filtering algorithms to deliver instantaneous navigation and smooth 60FPS UI transitions on both mobile and desktop.",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Nodemailer",
      "i18next",
      "Framer Motion",
      "React Datepicker",
    ],
    link: "https://egyptholidaysaswan.com/",
    id: "aswan",
    image: aswan,
    clip: aswanClip,
    preview: aswanSmall,
    kind: "Luxury Nile Cruises & Tours",
    color: "#f1dec3",
    ink: "#29231b",
  },
  {
    title: "ETQAN – University Exam Platform",
    desc: "An Arabic study platform where university students can browse course materials, practice past exams, and review their answers.",
    fullDesc:
      "I worked with AO Nexus on ETQAN (إتقان), a study and exam platform for university students. Students can try a practice exam as guests or sign in to track their results. The exam interface supports six question formats, from multiple choice to essays, and saves answers locally if the connection drops. Supabase handles accounts and grading, while Cloudflare Workers serve course files from private R2 storage. KaTeX keeps mathematical notation readable alongside Arabic text.",
    tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "Cloudflare Workers", "R2", "KaTeX"],
    link: "https://etqan.etqan-ao.workers.dev/",
    id: "etqan",
    credit: aoNexus,
    image: etqan,
    clip: etqanClip,
    preview: etqanSmall,
    kind: "University Exam Platform",
    color: "#cfe4ff",
    ink: "#0c284b",
  },
  {
    title: "Dawaii – Egyptian Medicine Directory",
    desc: "An Arabic medicine directory for Egypt with price comparisons, product information, and a map of nearby pharmacies.",
    fullDesc:
      "I worked with AO Nexus on Dawaii (دوائي), contributing to the Arabic interface and mobile navigation. Users can search by Arabic or English product name, active ingredient, or barcode. Product pages show listed prices and safety warnings, and let users compare products by ingredient, strength, and dosage form. The React interface connects to a FastAPI catalog through typed requests, and a Leaflet map helps users locate nearby pharmacies.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "FastAPI", "SQLAlchemy", "SQLite", "Supabase", "Leaflet"],
    link: "https://dawai-ivory.vercel.app/",
    id: "dawai",
    credit: aoNexus,
    image: dawai,
    clip: dawaiClip,
    preview: dawaiSmall,
    imageSize: [1008, 568],
    kind: "Egyptian Medicine Directory",
    color: "#d7e8de",
    ink: "#163b31",
  },
  {
    title: "Stellaris – Space Command Terminal",
    desc: "A futuristic dynamic Space Command Terminal with fully interactive 3D Solar System.",
    fullDesc:
      "An immersive, production-grade Space Command Terminal that pushes the boundaries of web-based 3D visualization. This application integrates real-time astrophysical data via NASA APIs into a high-performance 3D Solar System built with Three.js and React-Three-Fiber. Engineered with a focus on web performance, it features custom planetary shaders, dynamic orbital mechanics, and a sophisticated WebGL architecture that ensures smooth 60FPS interactivity even during complex scene transitions.",
    tech: [
      "React",
      "TypeScript",
      "Three.js",
      "React-Three-Fiber",
      "Tailwind CSS",
      "Framer Motion",
      "NASA API",
    ],
    link: "https://stellaris-v.vercel.app/",
    id: "stellaris",
    image: stellaris,
    clip: stellarisClip,
    preview: stellarisSmall,
    kind: "Space Command Terminal",
    color: "#13152e",
    ink: "#eceaff",
  },
  {
    title: "Moxx Movie App",
    desc: "A responsive movie streaming platform interface with dynamic data fetching.",
    fullDesc:
      "A feature-rich movie application that allows users to explore trending films and TV shows. It features a responsive layout, dynamic search functionality, and seamless integration with movie APIs to provide real-time updates.",
    tech: ["React", "API Integration", "Tailwind CSS", "Framer Motion"],
    link: "https://movie-app-sigma-navy-81.vercel.app/",
    id: "moxx",
    image: moxx,
    clip: moxxClip,
    preview: moxxSmall,
    kind: "Cinema & TV discovery",
    color: "#f3c8bb",
    ink: "#321e21",
  },
  {
    title: "InstaClone Full-Stack",
    desc: "A high-performance Instagram clone with real-time features and cloud storage.",
    fullDesc:
      "A complete social media experience featuring Google Authentication, image uploads with progress tracking via Firebase Storage, infinite scrolling, real-time likes/comments, and a fully responsive profile grid.",
    tech: ["React", "Firebase", "Tailwind CSS", "Framer Motion", "TypeScript"],
    link: "https://insta-clone-gules-phi.vercel.app/",
    id: "instaclone",
    image: instaclone,
    clip: instacloneClip,
    preview: instacloneSmall,
    kind: "Real-time social platform",
    color: "#182b3b",
    ink: "#edf6fa",
  },
  {
    title: "E-Plant Shopping",
    desc: "Specialized e-commerce platform for plant enthusiasts.",
    fullDesc:
      "Paradise Nursery features dynamic product cataloging and a real-time shopping cart system.",
    tech: ["React", "JavaScript", "CSS"],
    link: "https://abdallahfarouk959-star.github.io/e-plantShopping/",
    id: "plant",
    image: plant,
    clip: plantClip,
    preview: plantSmall,
    kind: "E-commerce",
    color: "#d6e4cd",
    ink: "#19291c",
  },
  {
    title: "Advanced Portfolio",
    desc: "A fully responsive personal portfolio focusing on clean structure.",
    fullDesc:
      "Represents strong implementation of front-end fundamentals and UI/UX consistency.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://abdallahfarouk959-star.github.io/Your-Name---Portfolio/",
    id: "portfolio",
    image: portfolio,
    clip: portfolioClip,
    preview: portfolioSmall,
    kind: "Personal website",
    color: "#d2e2f6",
    ink: "#101e32",
  },
];
