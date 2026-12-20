'use client';
import Link from 'next/link';
import { useState } from 'react';
import { NAV } from '@/lib/nav';

export function Logo({ dark = true }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="PromptStudio home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.jpg" alt="" className="h-9 w-9 rounded-lg object-cover object-[32%_50%]" />
      <span className={`text-[26px] font-medium tracking-tight ${dark ? 'text-ink' : 'text-white'}`}>promptstudio</span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState<string | null>(null);
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/90 backdrop-blur" onMouseLeave={() => setDd(null)}>
      <div className="flex h-[68px] items-center justify-between px-6 md:px-10">
        <Logo />
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          {NAV.map((n) => 'items' in n ? (
            <div key={n.label} className="relative" onMouseEnter={() => setDd(n.label)}>
              <button className="flex items-center gap-1.5 text-[15px] text-mute transition hover:text-ink" aria-expanded={dd === n.label} onClick={() => setDd(dd === n.label ? null : n.label)}>
                {n.label}
                <svg width="10" height="6" viewBox="0 0 10 6" className={`transition ${dd === n.label ? 'rotate-180' : ''}`}><path d="M1 1l4 4 4-4" stroke="currentColor" fill="none" strokeWidth="1.5" /></svg>
              </button>
              {dd === n.label && (
                <div className="absolute left-1/2 top-full -translate-x-1/2 pt-4">
                  <div className="w-72 rounded-2xl border border-line bg-white p-2 shadow-[0_18px_50px_rgba(0,0,0,0.12)]">
                    {n.items.map((it) => (
                      <Link key={it.href} href={it.href} onClick={() => setDd(null)} className="block rounded-xl px-4 py-3 hover:bg-cream">
                        <div className="text-[15px] font-medium">{it.label}</div>
                        <div className="text-[13px] text-mute">{it.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link key={n.label} href={n.href} className="text-[15px] text-mute transition hover:text-ink">{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden px-2 text-[15px] font-medium text-ink hover:underline sm:block">Sign in</Link>
          <Link href="/signup" className="pill !px-6 !py-2.5 !text-[13px]">Get started</Link>
          <button className="ml-1 p-2 lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
            <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none">{open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}</svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="max-h-[80vh] overflow-auto border-t border-line bg-white px-6 pb-6 lg:hidden">
          {NAV.map((n) => 'items' in n ? (
            <div key={n.label} className="border-b border-line py-3">
              <div className="mb-1 text-xs uppercase tracking-widest text-mute">{n.label}</div>
              {n.items.map((it) => <Link key={it.href} href={it.href} onClick={() => setOpen(false)} className="block py-2 text-lg">{it.label}</Link>)}
            </div>
          ) : (
            <Link key={n.label} href={n.href} onClick={() => setOpen(false)} className="block border-b border-line py-4 text-lg">{n.label}</Link>
          ))}
          <Link href="/login" onClick={() => setOpen(false)} className="block py-4 text-lg font-medium">Sign in</Link>
        </div>
      )}
    </header>
  );
}
