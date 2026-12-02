import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/fonts.css';
import './styles/base.css';
import './styles/nav.css';
import './styles/hero.css';
import './styles/cord.css';
import './styles/sections.css';
import './styles/about.css';
import './styles/skills-edu.css';
import './styles/contact.css';
import './styles/footer.css';

createRoot(document.getElementById('root')!).render(<App />);
