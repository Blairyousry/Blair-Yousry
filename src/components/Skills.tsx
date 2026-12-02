import React from 'react';
import { SKILLS } from '../data/content';
import { LineIcon } from './Icons';
import html5 from '../assets/html5.svg';
import css3 from '../assets/css3.svg';
import javascript from '../assets/javascript.svg';
import react from '../assets/react.svg';

const LOGOS: Record<string, string> = { html5, css3, javascript, react };

export function Skills() {
  return (
    <section className="s" id="skills">
      <div className="eb rv">02 / Toolbox</div>
      <h2 className="rv">Skills <em>and tools</em></h2>
      <div className="sk">
        {SKILLS.map((s) => (
          <div className="sg rv" key={s.group}>
            <h3>{s.group}</h3>
            <div className="tiles">
              {s.items.map((x) => (
                <div className="tile" key={x.name}>
                  {x.logo ? <img className="lg-img" src={LOGOS[x.logo]} alt="" /> : <LineIcon name={x.icon || 'check'} tint={x.tint} />}
                  <span>{x.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
