import { notFound } from 'next/navigation';
import Link from 'next/link';
import Site from '@/components/Site';
import PageHero from '@/components/PageHero';
import { POSTS, CHANGELOG } from '@/lib/content';
const META: Record<string, [string, string, string]> = { blog: ['Blog', 'Notes from the studio.', '#a465c8'], guides: ['Guides', 'Get more from your assistant.', '#0e9c8c'], docs: ['Docs', 'How PromptStudio works.', '#e8622f'], changelog: ['Changelog', 'What shipped, and what is next.', '#4f9d52'] };
export function generateStaticParams() { return Object.keys(META).map((slug) => ({ slug })); }
const DOCS = [['Getting started', 'Create an account, add a few memories and send your first message.'], ['Memory', 'Memories are short facts (500 characters max) included in every chat and task run.'], ['Tasks', 'A task is a name plus instructions. Running one costs 2 credits and stores the output.'], ['Credits & plans', 'Chat = 1 credit, task run = 2. Allowances reset monthly: Free 25, Starter 300, Plus 1,000, Studio 4,000.'], ['Privacy', 'Row-level security keeps each account’s data private. Delete anything from its page.']];
export default async function Res({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug; const m = META[slug]; if (!m) notFound();
  return (<Site><PageHero kicker="Resources" title={m[0]} lead={m[1]} color={m[2]} />
    <section className="wrap max-w-4xl space-y-4 py-24">
      {(slug === 'blog' || slug === 'guides') && POSTS.filter((p) => slug === 'blog' ? p[2] === 'Blog' : p[2] === 'Guide').map(([t, d]) => <article key={t} className="rounded-3xl border border-line p-8"><h2 className="text-2xl font-medium">{t}</h2><p className="mt-2 text-mute">{d}</p><p className="mt-4 text-sm text-mute">Full article coming soon.</p></article>)}
      {slug === 'docs' && DOCS.map(([t, d]) => <article key={t} className="rounded-3xl border border-line p-8"><h2 className="text-2xl font-medium">{t}</h2><p className="mt-2 text-mute">{d}</p></article>)}
      {slug === 'changelog' && CHANGELOG.map(([d, t, p]) => <article key={t} className="rounded-3xl border border-line p-8"><div className="text-xs uppercase tracking-widest text-mute">{d}</div><h2 className="mt-1 text-2xl font-medium">{t}</h2><p className="mt-2 text-mute">{p}</p></article>)}
      <Link href="/signup" className="pill mt-6">Get started</Link></section></Site>);
}
