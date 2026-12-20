import { notFound } from 'next/navigation';
import Link from 'next/link';
import Site from '@/components/Site';
import PageHero from '@/components/PageHero';
import { COMPARE } from '@/lib/content';
export function generateStaticParams() { return Object.keys(COMPARE).map((slug) => ({ slug })); }
export default async function Compare({ params }: { params: Promise<{ slug: string }> }) {
  const c = COMPARE[(await params).slug]; if (!c) notFound();
  return (<Site><PageHero kicker="Compare" title={`PromptStudio vs ${c.name}`} lead={c.lead} color="#e8622f" />
    <section className="wrap py-24"><div className="overflow-x-auto rounded-3xl border border-line"><table className="w-full min-w-[560px] text-left"><thead className="bg-cream text-sm uppercase tracking-widest text-mute"><tr><th className="p-5" /><th className="p-5">PromptStudio</th><th className="p-5">{c.name}</th></tr></thead>
      <tbody className="divide-y divide-line">{c.rows.map(([a, b, d]) => <tr key={a}><td className="p-5 font-medium">{a}</td><td className="p-5">{b}</td><td className="p-5 text-mute">{d}</td></tr>)}</tbody></table></div>
      <p className="mt-4 text-sm text-mute">Comparison reflects general product positioning and may change; check each vendor for current details.</p>
      <Link href="/signup" className="pill mt-8">Try PromptStudio free</Link></section></Site>);
}
