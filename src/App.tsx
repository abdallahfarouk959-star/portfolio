import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Ground from './components/Ground';
import About from './components/About';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import WorkTurn from './components/WorkTurn';
import CursorCrew from './components/CursorCrew';

export default function App() {
  const [intro, setIntro] = useState(true);
  const finishIntro = useCallback(() => setIntro(false), []);

  useEffect(() => {
    // A link to a section should also work on an unrendered development page.
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      {intro && <Intro onFinish={finishIntro} />}
      <div className="site">
        <a className="btn skip-link" href="#main">Skip to content</a>
        <Navbar />
        <main id="main">
          <Hero />
          <div className="terrain" data-tone="night">
            <About />
            <Skills />
          </div>
          <WorkTurn />
          <div className="terrain" data-tone="paper">
            <Projects />
            <Experience />
            <Certificates />
          </div>
        </main>
        <Contact />
        {!intro && <Ground />}
      </div>
      <CursorCrew />
    </>
  );
}
