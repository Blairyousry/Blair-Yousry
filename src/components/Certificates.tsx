import React from 'react';
import { CERT } from '../data/content';

export function Certificates() {
  return (
    <section className="s" id="certificates">
      <div className="eb rv">04 / Proof</div>
      <h2 className="rv">Certificates <em>and courses</em></h2>
      <div className="cl rv">{CERT.map(([a, b]) => <div className="ci" key={a}><b>{a}</b><span>{b}</span></div>)}</div>
    </section>
  );
}
