import React from 'react';

export const COLORS = ['#e8cb1a', '#e8622f', '#dc4a7a', '#a465c8', '#4f9d52', '#0e9c8c'];
export type Shape = 'blob' | 'star' | 'flower' | 'spiky' | 'arch';

function rng(seed: number) {
  let s = seed * 9301 + 49297;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}

function spikes(n: number, inner: number, outer: number, r: () => number, jitter = 0.08) {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n;
    const rad = (i % 2 ? inner : outer) * (1 + (r() - 0.5) * jitter);
    pts.push(`${(50 + Math.cos(a) * rad).toFixed(1)},${(50 + Math.sin(a) * rad).toFixed(1)}`);
  }
  return pts.join(' ');
}

export function Monster({ seed = 1, color, shape, size = 120, mood, className = '', style }: {
  seed?: number; color?: string; shape?: Shape; size?: number; mood?: 'wide' | 'sleepy' | 'angry' | 'tiny';
  className?: string; style?: React.CSSProperties;
}) {
  const r = rng(seed);
  const c = color ?? COLORS[Math.floor(r() * COLORS.length)];
  const shapes: Shape[] = ['blob', 'star', 'flower', 'spiky', 'arch'];
  const sh = shape ?? shapes[Math.floor(r() * shapes.length)];
  const m = mood ?? (['wide', 'wide', 'sleepy', 'angry', 'tiny'] as const)[Math.floor(r() * 5)];
  const petals = 5 + Math.floor(r() * 4);
  let body: React.ReactNode;
  if (sh === 'blob') {
    const k = 0.9 + r() * 0.2;
    body = <path d={`M20 ${50 * k} C14 18 52 8 74 20 C98 34 92 70 72 84 C50 98 18 86 20 ${50 * k}Z`} fill={c} />;
  } else if (sh === 'star') body = <polygon points={spikes(7 + Math.floor(r() * 3), 26, 48, r, 0.2)} fill={c} strokeLinejoin="round" stroke={c} strokeWidth="4" />;
  else if (sh === 'spiky') body = <polygon points={spikes(14, 34, 48, r, 0.12)} fill={c} />;
  else if (sh === 'flower') body = <g fill={c}>{Array.from({ length: petals }).map((_, i) => {
    const a = (Math.PI * 2 * i) / petals; return <circle key={i} cx={50 + Math.cos(a) * 26} cy={50 + Math.sin(a) * 26} r="19" />;
  })}<circle cx="50" cy="50" r="28" /></g>;
  else body = <path d="M14 92 V50 C14 20 30 8 50 8 C70 8 86 20 86 50 V92 H64 V58 C64 48 36 48 36 58 V92Z" fill={c} />;
  const ey = sh === 'arch' ? 38 : 48;
  const eyes = m === 'sleepy' || m === 'angry' ? (
    <g>
      {[38, 62].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={ey} rx="9" ry="8" fill="#fff" />
          <path d={m === 'sleepy' ? `M${x - 9} ${ey - 1} H${x + 9} A9 8 0 0 1 ${x - 9} ${ey - 1}Z` : `M${x - 9} ${ey - 2} L${x + 9} ${ey - 8} L${x + 9} ${ey + 8} A9 8 0 0 1 ${x - 9} ${ey + 4}Z`} fill="#17171a" />
        </g>
      ))}
    </g>
  ) : m === 'tiny' ? (
    <g fill="#17171a">{[40, 60].map((x) => <circle key={x} cx={x} cy={ey} r="4" />)}</g>
  ) : (
    <g>{[38, 62].map((x) => (
      <g key={x}><ellipse cx={x} cy={ey} rx="8.5" ry="10.5" fill="#fff" /><ellipse cx={x + 2} cy={ey + 1} rx="4" ry="7" fill="#17171a" /></g>
    ))}</g>
  );
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} style={style} aria-hidden="true">
      {body}{eyes}
    </svg>
  );
}

/** A scattered set of monsters used as decoration. Positions in % of the container. */
export function MonsterCluster({ items }: { items: { x: number; y: number; s: number; seed: number; color?: string; shape?: Shape; mood?: 'wide' | 'sleepy' | 'angry' | 'tiny'; rot?: number }[] }) {
  return (
    <>
      {items.map((it, i) => (
        <div key={i} className="bob absolute" style={{ left: `${it.x}%`, top: `${it.y}%`, ['--r' as string]: `${it.rot ?? 0}deg`, ['--d' as string]: `${4 + (i % 5)}s`, animationDelay: `${(i % 7) * -0.7}s` }}>
          <Monster seed={it.seed} color={it.color} shape={it.shape} mood={it.mood} size={it.s} />
        </div>
      ))}
    </>
  );
}

/** Procedural swooping trail of monsters from bottom-left up to top-right (hero art). */
export function swoop(count = 38) {
  const out: { x: number; y: number; s: number; seed: number; rot: number }[] = [];
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    // quadratic bezier from (14,95) via (60,70) to (84,0)
    const x = (1 - t) ** 2 * 24 + 2 * (1 - t) * t * 80 + t * t * 87;
    const y = (1 - t) ** 2 * 98 + 2 * (1 - t) * t * 90 + t * t * 0;
    const s = 190 - t * 150 + ((i * 37) % 30);
    out.push({ x, y, s, seed: i + 3, rot: ((i * 53) % 40) - 20 });
  }
  return out;
}
