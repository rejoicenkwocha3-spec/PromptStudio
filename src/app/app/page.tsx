import Link from 'next/link';
import { requireUser } from '@/lib/session';

export const metadata = { title: 'Overview' };
export default async function Overview() {
  const { sb, user, profile, plan, remaining } = await requireUser();
  const [t, m, c] = await Promise.all([
    sb.from('tasks').select('id', { count: 'exact', head: true }),
    sb.from('memories').select('id', { count: 'exact', head: true }),
    sb.from('conversations').select('id', { count: 'exact', head: true }),
  ]);
  const stats = [['Credits left', remaining], ['Saved tasks', t.count ?? 0], ['Memories', m.count ?? 0], ['Conversations', c.count ?? 0]];
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="display text-5xl md:text-6xl">Hello, {profile?.full_name?.split(' ')[0] || user.email?.split('@')[0]}.</h1>
      <p className="mt-3 text-mute">You are on the {plan.name} plan. What shall we clear today?</p>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map(([l, v]) => <div key={l} className="rounded-2xl border border-line bg-white p-5"><div className="text-3xl font-medium">{v}</div><div className="mt-1 text-sm text-mute">{l}</div></div>)}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[['Start a chat', 'Ask, draft, plan. Your memories come along.', '/app/chat'], ['Create a task', 'Write instructions once, run them whenever.', '/app/tasks'], ['Teach it about you', 'Add facts your assistant should never forget.', '/app/memory']].map(([h, p, l]) => (
          <Link key={l} href={l} className="rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md"><div className="text-lg font-medium">{h} →</div><p className="mt-2 text-sm text-mute">{p}</p></Link>
        ))}
      </div>
    </div>
  );
}
