'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const ITEMS = [['Overview', '/app'], ['Chat', '/app/chat'], ['Tasks', '/app/tasks'], ['Memory', '/app/memory'], ['Integrations', '/app/integrations'], ['Usage', '/app/usage'], ['Billing', '/app/billing'], ['Settings', '/app/settings']];
export default function SideNav() {
  const p = usePathname();
  return (
    <nav className="mt-6 flex gap-1 overflow-x-auto md:flex-col" aria-label="App">
      {ITEMS.map(([n, h]) => {
        const on = h === '/app' ? p === h : p.startsWith(h);
        return <Link key={h} href={h} className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-[15px] transition ${on ? 'bg-ink text-white' : 'text-mute hover:bg-cream hover:text-ink'}`}>{n}</Link>;
      })}
    </nav>
  );
}
