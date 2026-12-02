import React from 'react';
import { SITE } from '../config';

export function SideLinks({ notify }: { notify: (m: string) => void }) {
  const cv = (e: React.MouseEvent) => {
    if (!SITE.cv) { e.preventDefault(); notify('The CV file is not added yet.'); }
  };
  return (
    <aside className="side" aria-label="Links">
      <a href={`mailto:${SITE.email}`}>Email</a>
      <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a className="cvl" href={SITE.cv || '#'} download onClick={cv}>Download CV</a>
    </aside>
  );
}
