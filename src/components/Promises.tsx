'use client';
import { useEffect, useState } from 'react';
const P = [
  ['I’m 100% yours, forever', 'I’m built around you: your preferences, your tone, your rules. You decide what I can touch, and you can export or erase everything I hold at any time.'],
  ['I remember what’s important', 'Tell me once. Your routines, people, preferences and projects are stored as memories I bring to every conversation and every task.'],
  ['I’m always available', 'Message me from any device, any hour. Tasks you save run on demand, and I keep working while you are away from your desk.'],
  ['I’m private & secure', 'Your memories and notes are locked to your account by row-level security. I ask for permission on anything with security risk until you mark it as trusted, so you are always in control.'],
];
export default function Promises() {
  const [a, setA] = useState(3);
  useEffect(() => { const t = setInterval(() => setA((x) => (x + 1) % 4), 5000); return () => clearInterval(t); }, []);
  const Dev = ({ cls, children }: { cls: string; children?: React.ReactNode }) => <div className={`absolute bg-[#f3efdf] shadow-[0_20px_40px_rgba(0,0,0,0.12)] ${cls}`}>{children}<span className="absolute -right-2 -top-3 grid h-9 w-9 place-items-center rounded-full bg-[#f3efdf] text-sm shadow">{a === 3 ? '🔒' : '🔓'}</span></div>;
  return (
    <section className="bg-mustard py-24 md:py-32">
      <div className="mx-auto grid max-w-[1300px] items-center gap-16 px-6 md:grid-cols-2 md:px-14">
        <div className="space-y-8">
          {P.map(([h, p], i) => (
            <button key={h} onClick={() => setA(i)} onMouseEnter={() => setA(i)} className="block text-left" aria-expanded={a === i}>
              <h3 className={`font-serif text-5xl tracking-tight transition-colors md:text-[54px] ${a === i ? 'text-ink' : 'text-ink/35'}`}>{h}</h3>
              <div className={`grid transition-all duration-500 ${a === i ? 'grid-rows-[1fr] pt-4' : 'grid-rows-[0fr]'}`}><p className="max-w-md overflow-hidden text-[19px] leading-relaxed text-ink">{p}</p></div>
            </button>
          ))}
        </div>
        <div className="relative mx-auto h-[420px] w-full max-w-[560px]" aria-hidden="true">
          <Dev cls="left-[2%] top-[8%] h-32 w-44 -rotate-6 rounded-2xl" />
          <div className="absolute right-0 top-0 h-44 w-72 rounded-[80px] bg-[#f3efdf]" />
          <Dev cls="bottom-[6%] left-0 h-48 w-72 -rotate-3 rounded-xl !bg-[#e2c51c]" />
          <Dev cls="bottom-0 right-[4%] h-60 w-28 rotate-6 rounded-3xl" />
        </div>
      </div>
    </section>
  );
}
