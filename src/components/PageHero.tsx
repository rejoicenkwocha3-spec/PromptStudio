import { Monster } from './Monster';
export default function PageHero({ kicker, title, lead, color = '#e8cb1a', children }: { kicker?: string; title: string; lead?: string; color?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="wrap relative grid items-center gap-8 py-20 md:grid-cols-[1fr_260px] md:py-28">
        <div>{kicker && <div className="mb-5 text-xs uppercase tracking-[0.2em] text-mute">{kicker}</div>}
          <h1 className="display text-6xl md:text-8xl">{title}</h1>
          {lead && <p className="mt-6 max-w-2xl text-xl leading-relaxed text-mute">{lead}</p>}{children}</div>
        <div className="hidden md:block" aria-hidden="true"><Monster seed={title.length} color={color} size={240} className="bob" /></div>
      </div>
    </section>
  );
}
