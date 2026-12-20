import { requireUser } from '@/lib/session';
export const metadata = { title: 'Usage' };
export default async function Usage() {
  const { sb, plan, used, remaining } = await requireUser();
  const { data } = await sb.from('usage_events').select('kind,credits,created_at').order('created_at', { ascending: false }).limit(50);
  return (
    <div className="mx-auto max-w-3xl"><h1 className="display text-5xl">Usage</h1>
      <div className="mt-6 rounded-2xl border border-line bg-white p-6"><div className="text-4xl font-medium">{remaining}<span className="text-lg text-mute"> credits left</span></div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-line"><div className="h-full bg-ink" style={{ width: `${Math.min(100, (used / plan.credits) * 100)}%` }} /></div>
        <p className="mt-2 text-sm text-mute">{used} of {plan.credits} used this month. Chat message = 1 credit, task run = 2.</p></div>
      <ul className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white">{data?.map((e, i) => <li key={i} className="flex justify-between px-5 py-3 text-sm"><span className="capitalize">{e.kind}</span><span className="text-mute">−{e.credits} · {new Date(e.created_at).toLocaleString()}</span></li>)}{!data?.length && <li className="px-5 py-4 text-mute">No activity yet.</li>}</ul></div>
  );
}
