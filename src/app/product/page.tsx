import Link from 'next/link';
import Site from '@/components/Site';
import PageHero from '@/components/PageHero';
import { Monster } from '@/components/Monster';
import { FEATURES } from '@/lib/content';
export const metadata = { title: 'Product' };
export default function Product() {
  return (<Site><PageHero kicker="Product" title="Your assistant, start to finish." lead="Memory, conversations, saved tasks and usage tracking in one calm workspace." />
    <section className="wrap grid gap-6 py-24 md:grid-cols-2">{FEATURES.map((f) => (
      <Link key={f.slug} href={`/product/${f.slug}`} className="group flex items-center gap-6 rounded-3xl border border-line bg-cream p-8 transition hover:-translate-y-1 hover:shadow-lg">
        <Monster seed={f.title.length} color={f.color} size={96} className="shrink-0 transition group-hover:rotate-6" /><div><h2 className="text-2xl font-medium">{f.title}</h2><p className="mt-2 text-mute">{f.lead}</p></div></Link>))}</section></Site>);
}
