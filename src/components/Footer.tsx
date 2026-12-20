import Link from 'next/link';
import { Logo } from './Header';
import { Monster } from './Monster';

const COLS = [
  { t: 'Product', l: [['Overview', '/product'], ['Chat & memory', '/product/chat-memory'], ['Automations', '/product/automations'], ['Integrations', '/product/integrations'], ['Privacy & security', '/product/security'], ['Downloads', '/downloads'], ['Pricing', '/pricing']] },
  { t: 'Resources', l: [['Blog', '/resources/blog'], ['Guides', '/resources/guides'], ['Docs', '/resources/docs'], ['Changelog', '/resources/changelog'], ['Community', '/community']] },
  { t: 'Compare', l: [['vs ChatGPT', '/compare/chatgpt'], ['vs Claude', '/compare/claude'], ['vs Zapier', '/compare/zapier']] },
  { t: 'Company', l: [['About', '/about'], ['Contact', '/contact'], ['Privacy policy', '/privacy'], ['Terms of service', '/terms']] },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="wrap grid gap-12 py-20 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <Logo dark={false} />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/60">A personal AI assistant for your busywork. Yours to shape, always on, and respectful of your data.</p>
          <div className="mt-7 flex gap-3">
            <Link href="/signup" className="rounded-full bg-white px-5 py-2.5 text-[13px] font-medium uppercase tracking-[0.12em] text-ink">Get started</Link>
            <Link href="/login" className="rounded-full border border-white/25 px-5 py-2.5 text-[13px] font-medium uppercase tracking-[0.12em]">Sign in</Link>
          </div>
        </div>
        {COLS.map((c) => (
          <div key={c.t}>
            <div className="mb-4 text-xs uppercase tracking-[0.18em] text-white/45">{c.t}</div>
            <ul className="space-y-3">{c.l.map(([n, h]) => <li key={h}><Link href={h} className="text-[15px] text-white/80 hover:text-white">{n}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="wrap relative flex items-center justify-between border-t border-white/10 py-6 text-sm text-white/45">
        <span>© {new Date().getFullYear()} PromptStudio. All rights reserved.</span>
        <div className="flex -space-x-2">{[1, 2, 3, 4, 5, 6].map((i) => <Monster key={i} seed={i + 20} size={34} />)}</div>
      </div>
    </footer>
  );
}
