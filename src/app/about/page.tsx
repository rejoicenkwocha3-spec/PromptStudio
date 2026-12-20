import Site from '@/components/Site';
import PageHero from '@/components/PageHero';
export const metadata = { title: 'About' };
export default function About() {
  return (<Site><PageHero kicker="About" title="Software that does the busywork." lead="We believe everyone deserves an assistant that knows them, respects their privacy and quietly clears the small stuff." color="#0e9c8c" />
    <section className="wrap grid max-w-4xl gap-10 py-24">{[['Why we exist', 'Most of the day goes to small tasks that need judgement but not genius: replies, plans, updates, follow-ups. A good assistant should absorb them.'], ['How we build', 'Honest about limits, private by default, and priced plainly. If a feature is not live yet, we say so.'], ['What we value', 'Your data is yours. You approve anything risky. You can leave and take everything with you.']].map(([h, p]) => <div key={h}><h2 className="display text-4xl">{h}</h2><p className="mt-3 text-lg leading-relaxed text-mute">{p}</p></div>)}</section></Site>);
}
