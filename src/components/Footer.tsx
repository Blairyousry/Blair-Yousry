import React from 'react';
import { SITE } from '../config';
import { BrandIcon } from './Icons';

export function Footer() {
  return (
    <footer>
      <span>© 2026 Blair Yousry</span>
      <div className="soc">
        <a className="gh" href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><BrandIcon name="github" /></a>
        <a className="li" href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><BrandIcon name="linkedin" /></a>
        <a className="wa" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><BrandIcon name="whatsapp" /></a>
      </div>
      <span>Junior Web Developer</span>
    </footer>
  );
}
