import Site from '@/components/Site';
export const metadata = { title: 'Terms of service' };
export default function Page() {
  return (<Site><article className="wrap max-w-3xl py-24"><h1 className="display text-6xl">Terms of service</h1><p className="mt-4 text-sm text-mute">Draft template. Have it reviewed by a lawyer before launch.</p>
    {[['Overview', 'This page describes how PromptStudio handles accounts, data and payments. Replace with counsel-approved text before going live.'], ['Your data', 'Memories, conversations and tasks are stored per account and protected by row-level security. You can delete them at any time.'], ['Payments', 'Payments are processed by Stripe. We do not store card numbers.'], ['Contact', 'Questions? Use the Contact page.']].map(([h, p]) => <section key={h} className="mt-8"><h2 className="text-2xl font-medium">{h}</h2><p className="mt-2 leading-relaxed text-mute">{p}</p></section>)}</article></Site>);
}
