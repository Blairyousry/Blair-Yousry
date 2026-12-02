import React, { useCallback, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useReveal } from './hooks/useReveal';
import { Cord } from './components/Cord';
import { Nav } from './components/Nav';
import { SideLinks } from './components/SideLinks';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Certificates } from './components/Certificates';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [light, setLight] = useState(false);
  const [toast, setToast] = useState('');
  const timer = useRef<number>(0);
  useReveal();

  const notify = useCallback((m: string) => {
    setToast(m);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(''), 3200);
  }, []);

  const toggle = (x: number, y: number) => {
    const apply = () => flushSync(() => setLight((l) => !l));
    const d: any = document;
    if (!d.startViewTransition) { apply(); return; }
    const t = d.startViewTransition(apply);
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, Math.min(innerHeight, 900) - y)) + 40;
    t.ready.then(() => document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 480, easing: 'ease-out', pseudoElement: '::view-transition-new(root)' }));
  };

  return (
    <div className={'app' + (light ? ' light' : '')}>
      <Nav />
      <SideLinks notify={notify} />
      <Cord onPull={toggle} />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Education />
      <Certificates />
      <Projects />
      <Contact notify={notify} />
      <Footer />
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
