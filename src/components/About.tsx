import React from 'react';
import { ABOUT, CHIPS } from '../data/content';
import { IdCard } from './IdCard';

export function About() {
  return (
    <section className="s" id="about">
      <div className="eb rv">01 / Who I am</div>
      <h2 className="rv">About <em>me</em></h2>
      <div className="ab">
        <div className="win rv">
          <div className="wh">About Myself</div>
          <div className="wb">
            {ABOUT.map((p) => <p key={p}>{p}</p>)}
            <div className="chips">{CHIPS.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
          </div>
        </div>
        <IdCard />
      </div>
    </section>
  );
}
