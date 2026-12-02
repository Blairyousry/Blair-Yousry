import React from 'react';
import { EDUCATION } from '../data/content';
import depiLogo from '../assets/education/depi.png';

export function Education() {
  const { university: u, depi: d } = EDUCATION;
  return (
    <section className="s" id="education">
      <div className="eb rv">03 / Learning</div>
      <h2 className="rv">Education</h2>
      <div className="edu-card rv">
        <div className="edu-block">
          <div className="edu-head">
            <div>
              <h3>{u.title}</h3>
              <p className="edu-sub">{u.sub}</p>
            </div>
            <span className="edu-when">{u.when}</span>
          </div>
          <h4>{u.focusTitle}</h4>
          <p>{u.focus}</p>
        </div>
        <div className="edu-div" role="separator" />
        <div className="edu-block">
          <div className="edu-head">
            <div>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
              <div className="edu-tags">{d.tags.map((t) => <span key={t}>{t}</span>)}</div>
            </div>
            <img className="edu-depi-logo" src={depiLogo} alt="Digital Egypt Pioneers logo" />
          </div>
        </div>
      </div>
    </section>
  );
}
