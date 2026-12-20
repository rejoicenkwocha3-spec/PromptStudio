import Link from 'next/link';
import Site from '@/components/Site';
import PageHero from '@/components/PageHero';
export const metadata = { title: 'Downloads' };
const ITEMS = [['Web app', 'Available now', 'Works in any modern browser on desktop, tablet and phone. Nothing to install.', '/signup'], ['macOS & Windows', 'Planned', 'A desktop app with a menu-bar launcher is on the roadmap.', ''], ['iOS & Android', 'Planned', 'Install the web app to your home screen today; native apps are planned.', '']];
export default function Downloads() {
  return (<Site><PageHero kicker="Downloads" title="Use it anywhere." lead="Today PromptStudio runs in your browser. Native apps are planned and we will say so plainly until they ship." color="#4f9d52" />
    <section className="wrap grid gap-6 py-24 md:grid-cols-3">{ITEMS.map(([h, s, p, l]) => (<div key={h} className="rounded-3xl border border-line p-8"><span className={`rounded-full px-3 py-1 text-xs ${l ? 'bg-green-100 text-green-800' : 'bg-cream text-mute'}`}>{s}</span><h2 className="mt-5 text-2xl font-medium">{h}</h2><p className="mt-3 text-mute">{p}</p>{l && <Link href={l} className="pill mt-6 !py-2.5 !text-xs">Open web app</Link>}</div>))}</section></Site>);
}
