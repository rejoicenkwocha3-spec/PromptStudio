import Link from 'next/link';
import Site from '@/components/Site';
import Faq from '@/components/Faq';
import Radial from '@/components/Radial';
import Promises from '@/components/Promises';
import { Monster, MonsterCluster, swoop } from '@/components/Monster';
import { CAPS, FAQ, ROLES, STEPS } from '@/lib/content';
import { PLANS } from '@/lib/plans';

export default function Home() {
  return (
    <Site>
      {/* 1 Hero */}
      <section className="relative min-h-[calc(100vh-68px)] overflow-hidden">
        <div className="absolute inset-0 hidden md:block" aria-hidden="true"><MonsterCluster items={swoop(40)} /></div>
        <div className="absolute inset-x-0 bottom-0 h-1/2 md:hidden" aria-hidden="true"><MonsterCluster items={swoop(14).map((m) => ({ ...m, s: m.s * 0.55 }))} /></div>
        <div className="relative px-6 pt-20 md:px-[14%] md:pt-32">
          <h1 className="display text-[88px] md:text-[168px]">PromptStudio</h1>
          <p className="mt-6 max-w-xl text-2xl text-mute">A personal AI assistant for your busywork.</p>
          <Link href="/signup" className="pill mt-10 !px-9 !py-5">Meet your AI <span aria-hidden>→</span></Link>
        </div>
      </section>

      {/* 2 Capabilities */}
      <section className="wrap py-28">
        <h2 className="display max-w-3xl text-5xl md:text-7xl">One assistant. Every errand.</h2>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CAPS.map(([h, p, c, s], i) => (
            <div key={h} className="group rounded-3xl border border-line bg-cream p-8 transition hover:-translate-y-1 hover:shadow-lg">
              <Monster seed={i + 40} color={c} shape={s} size={84} className="transition group-hover:rotate-6" />
              <h3 className="mt-6 text-2xl font-medium">{h}</h3><p className="mt-2 leading-relaxed text-mute">{p}</p>
            </div>
          ))}
        </div>
      </section>

      <Radial />
      <Promises />

      {/* 5 Roles */}
      <section className="wrap py-28">
        <h2 className="display text-5xl md:text-7xl">Made for the way you work.</h2>
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
          {ROLES.map(([h, p], i) => (
            <div key={h} className="flex items-start gap-6 bg-white p-10"><Monster seed={i + 70} size={72} /><div><h3 className="text-2xl font-medium">{h}</h3><p className="mt-2 text-mute">{p}</p></div></div>
          ))}
        </div>
      </section>

      {/* 6 How it works */}
      <section className="bg-cream py-28">
        <div className="wrap">
          <h2 className="display text-5xl md:text-7xl">Up and running in minutes.</h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {STEPS.map(([h, p], i) => (<li key={h}><div className="font-serif text-7xl text-ink/20">0{i + 1}</div><h3 className="mt-2 text-2xl font-medium">{h}</h3><p className="mt-2 text-mute">{p}</p></li>))}
          </ol>
        </div>
      </section>

      {/* 7 Pricing teaser */}
      <section className="wrap py-28">
        <div className="flex flex-wrap items-end justify-between gap-6"><h2 className="display text-5xl md:text-7xl">Simple pricing.</h2><Link href="/pricing" className="pill-light">See all plans</Link></div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (<div key={p.id} className="rounded-3xl border border-line p-7"><div className="text-lg font-medium">{p.name}</div><div className="mt-2 text-4xl font-medium">${p.price}<span className="text-base text-mute">/mo</span></div><p className="mt-3 text-sm text-mute">{p.credits.toLocaleString()} credits / month</p></div>))}
        </div>
      </section>

      {/* 8 FAQ */}
      <section className="wrap grid items-start gap-16 pb-28 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="display mb-6 text-5xl md:text-6xl">Questions, answered.</h2>
          <p className="mb-10 max-w-xl text-[19px] leading-relaxed text-mute">PromptStudio is a personal, private AI assistant that you fully own and shape to your needs. It remembers you over time, manages tasks across your tools and handles routine work whenever you ask.</p>
          <Faq items={FAQ} />
        </div>
        <div className="relative hidden h-[640px] lg:block" aria-hidden="true"><MonsterCluster items={[{ x: 5, y: 2, s: 120, seed: 91 }, { x: 40, y: 8, s: 150, seed: 92 }, { x: 0, y: 30, s: 170, seed: 93 }, { x: 45, y: 38, s: 210, seed: 94 }, { x: 10, y: 62, s: 190, seed: 95 }, { x: 55, y: 78, s: 130, seed: 96 }]} /></div>
      </section>

      {/* 9 Final CTA */}
      <section className="relative overflow-hidden bg-ink py-32 text-center text-white">
        <h2 className="display relative mx-auto max-w-3xl px-6 text-6xl md:text-8xl">Meet the assistant that gets it done.</h2>
        <div className="relative mt-10 flex justify-center gap-4"><Link href="/signup" className="rounded-full bg-white px-8 py-4 text-sm font-medium uppercase tracking-[0.12em] text-ink">Get started</Link><Link href="/login" className="rounded-full border border-white/30 px-8 py-4 text-sm font-medium uppercase tracking-[0.12em]">Sign in</Link></div>
      </section>
    </Site>
  );
}
