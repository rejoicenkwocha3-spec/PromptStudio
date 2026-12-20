import Link from 'next/link';
import Site from '@/components/Site';
import PageHero from '@/components/PageHero';
import Faq from '@/components/Faq';
import { PLANS } from '@/lib/plans';
export const metadata = { title: 'Pricing' };
const Q = [{ q: 'What is a credit?', a: 'A unit of assistant work. A chat message costs 1 credit and a task run costs 2. Credits reset each month.' }, { q: 'How do I upgrade?', a: 'Create an account, open Billing and choose a plan. You pay on Stripe’s secure checkout, and your plan updates once Stripe confirms payment.' }, { q: 'Can I cancel?', a: 'Yes. Contact support from the Contact page and we will cancel your plan.' }];
export default function Pricing() {
  return (<Site><PageHero kicker="Pricing" title="Pick your pace." lead="Start free. Upgrade when your assistant becomes part of your week." color="#dc4a7a" />
    <section className="wrap grid gap-5 py-24 sm:grid-cols-2 lg:grid-cols-4">{PLANS.map((p) => (
      <div key={p.id} className={`relative flex flex-col rounded-3xl border p-8 ${p.popular ? 'border-ink bg-cream' : 'border-line'}`}>
        {p.popular && <span className="absolute -top-3 left-8 rounded-full bg-ink px-3 py-1 text-xs uppercase tracking-widest text-white">Most popular</span>}
        <h2 className="text-xl font-medium">{p.name}</h2><div className="mt-3 text-5xl font-medium">${p.price}<span className="text-base text-mute">/mo</span></div><p className="mt-3 text-sm text-mute">{p.blurb}</p>
        <ul className="my-6 flex-1 space-y-2 text-[15px]">{p.features.map((f) => <li key={f} className="flex gap-2"><span>✓</span>{f}</li>)}</ul>
        <Link href={p.price ? `/login?next=/app/billing` : '/signup'} className={p.popular ? 'pill' : 'pill-light'}>{p.price ? `Choose ${p.name}` : 'Start free'}</Link></div>))}</section>
    <section className="wrap max-w-3xl pb-28"><h2 className="display mb-8 text-5xl">Billing questions</h2><Faq items={Q} /></section></Site>);
}
