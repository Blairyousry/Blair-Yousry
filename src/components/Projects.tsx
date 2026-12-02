import React from 'react';
import { PROJECTS } from '../data/content';

export function Projects() {
  return (
    <section className="s" id="projects">
      <div className="eb rv">05 / Work</div>
      <h2 className="rv">Featured <em>projects</em></h2>
      <div className="pj">
        {PROJECTS.map((p) => (
          <div className="pc rv" key={p.title}>
            <small>{p.tag}</small><h3>{p.title}</h3><p>{p.text}</p>
            <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            {p.link && <a className="pl" href={p.link} target="_blank" rel="noreferrer">View live demo <span aria-hidden="true">&#8599;</span></a>}
          </div>
        ))}
      </div>
    </section>
  );
}
