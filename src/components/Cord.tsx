import React, { useEffect, useRef } from 'react';

export function Cord({ onPull }: { onPull: (x: number, y: number) => void }) {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const bead = useRef<SVGCircleElement>(null);
  const hit = useRef<SVGCircleElement>(null);
  const st = useRef({ x: 60, y: 150, vx: 0, vy: 0, drag: false, px: 60, py: 150, pulled: false });
  const pull = useRef(onPull); pull.current = onPull;
  useEffect(() => {
    const AX = 60, L = 150; let raf = 0; const s = st.current;
    const tick = (t: number) => {
      if (!s.drag) {
        const tx = AX + Math.sin(t / 1400) * 3, ty = L;
        s.vx += (tx - s.x) * 0.06; s.vy += (ty - s.y) * 0.07;
        s.vx *= 0.9; s.vy *= 0.9; s.x += s.vx; s.y += s.vy;
      } else { s.x += (s.px - s.x) * 0.45; s.y += (s.py - s.y) * 0.45; }
      const cx = AX + (s.x - AX) * 0.25, cy = s.y * 0.55;
      path.current!.setAttribute('d', `M${AX} 0 Q${cx} ${cy} ${s.x} ${s.y - 9}`);
      [bead.current!, hit.current!].forEach((e) => { e.setAttribute('cx', String(s.x)); e.setAttribute('cy', String(s.y)); });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const el = hit.current!;
    const pos = (e: PointerEvent) => { const r = svg.current!.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, r] as const; };
    const down = (e: PointerEvent) => { s.drag = true; s.pulled = false; el.setPointerCapture(e.pointerId); const [x, y] = pos(e); s.px = x; s.py = y; };
    const move = (e: PointerEvent) => { if (!s.drag) return; const [x, y] = pos(e); s.px = Math.max(AX - 45, Math.min(AX + 45, x)); s.py = Math.max(L - 20, Math.min(L + 120, y)); if (s.py > L + 55) s.pulled = true; };
    const up = (e: PointerEvent) => { if (!s.drag) return; s.drag = false; const r = svg.current!.getBoundingClientRect(); if (s.pulled || s.py > L + 55) { s.vy = 14; pull.current(r.left + s.x, r.top + s.y); } };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    return () => { cancelAnimationFrame(raf); el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
  }, []);
  return (
    <>
      <svg className="cord" ref={svg} viewBox="0 0 120 300" aria-label="Pull the cord to switch light and dark" role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { const r = svg.current!.getBoundingClientRect(); pull.current(r.left + 60, r.top + 150); } }}>
        <path ref={path} d="M60 0 L60 140" />
        <circle ref={bead} className="bead" cx="60" cy="150" r="9" />
        <circle ref={hit} className="hit" cx="60" cy="150" r="24" />
      </svg>
      <div className="ch">pull the cord</div>
    </>
  );
}
