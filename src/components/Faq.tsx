'use client';
import { useState } from 'react';
export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="border-t border-line">
      {items.map((it, i) => (
        <div key={it.q} className="border-b border-line">
          <button className="flex w-full items-center justify-between gap-6 py-6 text-left text-[22px] font-medium leading-snug" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {it.q}<span className="text-2xl text-mute transition-transform" style={{ transform: open === i ? 'rotate(45deg)' : 'none' }}>+</span>
          </button>
          <div className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]'}`}><p className="overflow-hidden text-[17px] leading-relaxed text-mute">{it.a}</p></div>
        </div>
      ))}
    </div>
  );
}
