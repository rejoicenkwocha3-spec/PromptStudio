import Link from 'next/link';
import { notFound } from 'next/navigation';
import Site from '@/components/Site';
import PageHero from '@/components/PageHero';
import { FEATURES } from '@/lib/content';
export function generateStaticParams() { return FEATURES.map((f) => ({ slug: f.slug })); }
export default async function Feature({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const f = FEATURES.find((x) => x.slug === slug); if (!f) notFound();
  return (<Site><PageHero kicker={f.kicker} title={f.title} lead={f.lead} color={f.color}><Link href="/signup" className="pill mt-8">Get started</Link></PageHero>
    <section className="wrap grid gap-6 py-24 sm:grid-cols-2">{f.points.map(([h, p]) => <div key={h} className="rounded-3xl border border-line p-8"><h2 className="text-2xl font-medium">{h}</h2><p className="mt-3 leading-relaxed text-mute">{p}</p></div>)}</section>
    <section className="bg-cream py-24"><div className="wrap"><h2 className="display text-5xl">How it works</h2><ol className="mt-10 grid gap-8 md:grid-cols-3">{f.steps.map((s, i) => <li key={s}><div className="font-serif text-6xl text-ink/20">0{i + 1}</div><p className="mt-2 text-lg">{s}</p></li>)}</ol></div></section></Site>);
}
