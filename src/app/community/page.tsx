import Link from 'next/link';
import Site from '@/components/Site';
import PageHero from '@/components/PageHero';
export const metadata = { title: 'Community' };
export default function Community() {
  return (<Site><PageHero kicker="Community" title="Build it with us." lead="PromptStudio is shaped by the people who use it. Share what you automate and what you wish it did." color="#a465c8" />
    <section className="wrap grid gap-6 py-24 md:grid-cols-3">{[['Request a feature', 'Tell us what busywork you still do by hand.'], ['Share a task recipe', 'Swap task instructions that work well.'], ['Get help', 'Questions about plans or your account? Reach the team.']].map(([h, p]) => <div key={h} className="rounded-3xl border border-line p-8"><h2 className="text-2xl font-medium">{h}</h2><p className="mt-3 text-mute">{p}</p></div>)}</section>
    <div className="wrap pb-28"><Link href="/contact" className="pill">Contact us</Link></div></Site>);
}
