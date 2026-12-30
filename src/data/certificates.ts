import type { Certificate } from '../types';
import certificate1 from '../assets/Certeficates/Intro To Software.png';
import certificate2 from '../assets/Certeficates/intro-to-cloud-computing.png';
import dandrah from '../assets/Certeficates/Advanced React.png';
import Front from '../assets/Certeficates/Developing-Front-End-Apps-with-React.png';
import gitGithub from '../assets/Certeficates/git-github.png';
import introToHtmlCssJs from '../assets/Certeficates/intro-to-HTMl-CSS-JS.png';
import buildWithAI from '../assets/Certeficates/Build With AI.png';
import hciaAI from '../assets/Certeficates/HCIA-AI V4.0 Course.png';
import javaCert from '../assets/Certeficates/Java.png';
import ragHackathon from '../assets/Certeficates/Rag Hackathon.png';
import eta from '../assets/Certeficates/ETA AI .png';
import dandrahSmall from '../assets/web/certificates/react.webp';
import buildWithAISmall from '../assets/web/certificates/build-ai.webp';
import FrontSmall from '../assets/web/certificates/react-ibm.webp';
import etaSmall from '../assets/web/certificates/eta-ai.webp';
import gitGithubSmall from '../assets/web/certificates/git.webp';
import hciaAISmall from '../assets/web/certificates/hcia.webp';
import certificate1Small from '../assets/web/certificates/software.webp';
import certificate2Small from '../assets/web/certificates/cloud.webp';
import introToHtmlCssJsSmall from '../assets/web/certificates/html.webp';
import javaCertSmall from '../assets/web/certificates/java.webp';
import ragHackathonSmall from '../assets/web/certificates/rag.webp';
import ieeeWorkshop from '../assets/Certeficates/ieee-front-end-workshop.webp';
import ieeeWorkshopSmall from '../assets/web/certificates/ieee-front-end-workshop.webp';

export const CERTIFICATES: Certificate[] = [
  {
    title: "Web Development Mentor - Unlock the Unknown",
    issuer: "IEEE Aswan Student Branch",
    image: ieeeWorkshop,
    preview: ieeeWorkshopSmall,
  },
  {
    title: "Artificial Intelligence (AI)",
    issuer: "NTI / Huawei Egyptian Talent Academy",
    image: eta,
    preview: etaSmall,
  },
  {
    title: "Advanced Front-End Using React",
    issuer: "Dandara Al-Ibdaa",
    link: "https://dandara-alebdaa.com/verify-certificate/CERT-MLWD33EW-6TK76N",
    image: dandrah,
    preview: dandrahSmall,
  },
  {
    title: "RAG Hackathon",
    issuer: "Instant, CREATIVA",
    image: ragHackathon,
    preview: ragHackathonSmall,
  },
  {
    title: "Developing Front-End Apps with React",
    issuer: "IBM",
    link: "https://www.coursera.org/account/accomplishments/verify/W6KRZQFJRH6K",
    image: Front,
    preview: FrontSmall,
  },
  {
    title: "Build With AI",
    issuer: "TIEC",
    image: buildWithAI,
    preview: buildWithAISmall,
  },
  {
    title: "HCIA-AI V4.0",
    issuer: "Huawei",
    image: hciaAI,
    preview: hciaAISmall,
  },
  {
    title: "Introduction to Software Engineering",
    issuer: "IBM",
    link: "https://www.coursera.org/account/accomplishments/verify/S8WYF44Q7WEV",
    image: certificate1,
    preview: certificate1Small,
  },
  {
    title: "Introduction to Cloud Computing",
    issuer: "IBM",
    link: "https://www.coursera.org/account/accomplishments/verify/KCV10OTL6FK9",
    image: certificate2,
    preview: certificate2Small,
  },
  {
    title: "Getting Started with Git and GitHub",
    issuer: "IBM",
    link: "https://www.coursera.org/account/accomplishments/records/IATGDK20DXFP",
    image: gitGithub,
    preview: gitGithubSmall,
  },
  {
    title: "Introduction to HTML, CSS, and JavaScript",
    issuer: "IBM",
    link: "https://www.coursera.org/account/accomplishments/verify/A6CLFJ48BRSA",
    image: introToHtmlCssJs,
    preview: introToHtmlCssJsSmall,
  },
  {
    title: "Java",
    issuer: "IEEE",
    image: javaCert,
    preview: javaCertSmall,
  },
];
