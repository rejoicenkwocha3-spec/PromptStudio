import { Monster } from './Monster';
const LABELS = ['Launch plan on track', 'Hiring loop coordinated', 'QBR scheduled', 'Invoices chased', 'Leads enriched & scored', 'Date night reserved', 'Weekend hike mapped', 'Inbox triaged', 'Mom called back', 'Flights rebooked'];
function r(seed: number) { let s = seed; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); }

/** Decorative fan of "finished work" rays rising from two mascots; labels fade in turn. */
export default function Radial() {
  const rnd = r(7); const rays = []; const cx = 500, cy = 560;
  for (let i = 0; i < 110; i++) {
    const t = i / 109; const a = Math.PI * (1 - t) * 0.92 + Math.PI * 0.04; // left→right sweep
    const len = 140 + rnd() * 330; const x2 = cx - Math.cos(a) * len * 1.5, y2 = cy - Math.sin(a) * len;
    const left = t < 0.5; const palette = left ? ['#7b5cf0', '#9b6df0', '#6d8bf0', '#a58cf0'] : ['#e0b934', '#e8622f', '#dc4a7a', '#e8cb1a'];
    rays.push(<g key={i}><line x1={cx + (t - 0.5) * 120} y1={cy} x2={x2} y2={y2} stroke={palette[i % 4]} strokeWidth={0.8 + rnd() * 1.6} opacity={0.3 + rnd() * 0.6} /><circle cx={x2} cy={y2} r={2 + rnd() * 3} fill={palette[i % 4]} opacity={0.7} /></g>);
  }
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#ebe3f6] via-[#f3e9e6] to-[#faefce]">
      <div className="wrap pt-24 text-center"><h2 className="display text-5xl md:text-7xl">Things get done.<br />You get your day back.</h2></div>
      <div className="relative mx-auto mt-6 max-w-[1100px]">
        <svg viewBox="0 0 1000 600" className="w-full" role="img" aria-label="Illustration of finished tasks radiating from the assistant">
          {rays}
          {LABELS.map((l, i) => {
            const SL = [[250,300],[330,430],[170,520],[400,170],[560,90],[760,200],[830,330],[690,430],[880,540],[610,290]]; const side = SL[i][0] < 500 ? -1 : 1; const [x, y] = SL[i];
            return <text key={l} x={x} y={y} textAnchor="middle" fontSize="17" fill={side < 0 ? '#4b3aa8' : '#9a7b17'} style={{ animation: `fade 8s ${i * -0.8}s infinite` }}>{l}</text>;
          })}
        </svg>
        <style>{`@keyframes fade{0%,100%{opacity:.15}30%,60%{opacity:1}}`}</style>
        <div className="absolute inset-x-0 bottom-0 flex justify-center"><div className="flex translate-y-[38%]"><div className="overflow-hidden" style={{ width: 170 }}><Monster seed={1} color="#a465c8" shape="blob" mood="sleepy" size={340} /></div><div className="overflow-hidden" style={{ width: 170 }}><Monster seed={2} color="#e8cb1a" shape="blob" mood="wide" size={340} style={{ marginLeft: -170 }} /></div></div></div>
      </div>
      <div className="h-28" />
    </div>
  );
}
