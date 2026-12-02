import React from 'react';
import { MARQUEE } from '../data/content';

export function Marquee() {
  const mq = [...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE];
  return <div className="mq"><div>{mq.map((x, i) => <span key={i}>{x}</span>)}{mq.map((x, i) => <span key={'b' + i}>{x}</span>)}</div></div>;
}
