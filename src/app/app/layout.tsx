import Link from 'next/link';
import { requireUser } from '@/lib/session';
import { Logo } from '@/components/Header';
import SideNav from '@/components/SideNav';

export const dynamic = 'force-dynamic';
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, profile, plan, used, schemaReady } = await requireUser();
  const pct = Math.min(100, Math.round((used / plan.credits) * 100));
  return (
    <div className="min-h-screen bg-cream md:flex">
      <aside className="border-b border-line bg-white md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:border-b-0 md:border-r">
        <div className="flex h-full flex-col p-5">
          <Logo />
          <SideNav />
          <div className="mt-auto hidden pt-6 md:block">
            <div className="rounded-2xl bg-cream p-4 text-sm">
              <div className="flex justify-between"><span className="font-medium">{plan.name} plan</span><span className="text-mute">{used}/{plan.credits}</span></div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full bg-ink" style={{ width: `${pct}%` }} /></div>
              <Link href="/app/billing" className="mt-3 block text-xs font-medium underline">Manage plan</Link>
            </div>
            <div className="mt-4 truncate px-1 text-xs text-mute">{profile?.full_name || user.email}</div>
            <form action="/auth/signout" method="post"><button className="px-1 pt-1 text-xs font-medium underline">Sign out</button></form>
          </div>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-5 md:p-10">
        {!schemaReady && (
          <div className="mb-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            Database not initialised: run <code>supabase/schema.sql</code> in the Supabase SQL editor, then reload.
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
