import React, { useEffect, useState } from 'react';
import { NAV } from '../data/content';
import { useActiveSection } from '../hooks/useActiveSection';

const IDS = NAV.map((n) => n.toLowerCase());

export function Nav() {
  const active = useActiveSection(IDS);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('scroll', close, { passive: true });
    return () => window.removeEventListener('scroll', close);
  }, []);
  const label = NAV[IDS.indexOf(active)] || NAV[0];
  return (
    <>
      <a className="lg" href="#home" aria-label="Blair Yousry, home"><i /><span>Blair Yousry</span></a>
      <nav className={'island' + (open ? ' open' : '')} aria-label="Sections">
        <button className="isl-now" type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <b>{label}</b><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <ul>
          {NAV.map((n, i) => (
            <li key={n}><a className={active === IDS[i] ? 'on' : ''} href={'#' + IDS[i]} onClick={() => setOpen(false)}>{n}</a></li>
          ))}
        </ul>
      </nav>
    </>
  );
}
