import { requireUser, PLANS } from '@/lib/session';
export const metadata = { title: 'Billing' };
export default async function Billing() {
  const { sb, user, plan } = await requireUser();
  const { data: pays } = await sb.from('payments').select('plan,amount_total,created_at').order('created_at', { ascending: false });
  const href = (l: string) => `${l}?client_reference_id=${user.id}&prefilled_email=${encodeURIComponent(user.email ?? '')}`;
  return (
    <div className="mx-auto max-w-5xl"><h1 className="display text-5xl">Billing</h1>
      <p className="mt-2 text-mute">Current plan: <b className="text-ink">{plan.name}</b>. Plan changes apply only after payment is confirmed by Stripe, usually within a minute.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">{PLANS.filter((p) => p.price).map((p) => (
        <div key={p.id} className={`rounded-2xl border bg-white p-6 ${p.id === plan.id ? 'border-ink' : 'border-line'}`}>
          <div className="text-lg font-medium">{p.name}</div><div className="mt-1 text-3xl font-medium">${p.price}<span className="text-base text-mute">/mo</span></div>
          <p className="mt-2 text-sm text-mute">{p.credits.toLocaleString()} credits / month</p>
          {p.id === plan.id ? <div className="mt-4 text-sm font-medium">Current plan</div> : p.link ? <a href={href(p.link)} className="pill mt-4 !py-2 !text-xs">Upgrade</a> : <div className="mt-4 text-sm text-mute">Payment link not configured</div>}
        </div>))}</div>
      <h2 className="mb-3 mt-10 text-xl font-medium">Payment history</h2>
      <ul className="divide-y divide-line rounded-2xl border border-line bg-white">{pays?.map((p, i) => <li key={i} className="flex justify-between px-5 py-3 text-sm"><span className="capitalize">{p.plan}</span><span className="text-mute">${((p.amount_total ?? 0) / 100).toFixed(2)} · {new Date(p.created_at).toLocaleDateString()}</span></li>)}{!pays?.length && <li className="px-5 py-4 text-mute">No payments yet.</li>}</ul></div>
  );
}
