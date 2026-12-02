import React from 'react';
import { FIG, NOT_OURS } from '../lib/evidence';

// Figures with their sources, always shown together.

function Src({ src }) {
  return <a className="proof-src" href={src.href} target="_blank" rel="noopener noreferrer">{src.label}</a>;
}

// A row of big numbers, each with its line and source.
export function FigureStrip({ ids, dark = false }) {
  return (
    <ul className={'fig-strip' + (dark ? ' dark' : '')}>
      {ids.map((id, i) => {
        const f = FIG[id];
        return (
          <li key={id} className="fig rv" style={{ '--rv': i }}>
            <b className="fig-big">{f.big}</b>
            <p>{f.line}</p>
            <Src src={f.src} />
          </li>
        );
      })}
    </ul>
  );
}

// One sentence with a figure in it, and its source under it.
export function ProofLine({ id, lead = true }) {
  const f = FIG[id];
  return (
    <div className="proof-line rv">
      <p>{lead && f.big && !f.line.includes(f.big) ? <><b>{f.big}</b> {f.line}</> : f.line}</p>
      <Src src={f.src} />
    </div>
  );
}

export function NotOurs() {
  return <p className="proof-note">{NOT_OURS}</p>;
}
