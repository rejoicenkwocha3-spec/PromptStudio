'use client';
import { useState } from 'react';
export default function ContactForm() {
  const [s, setS] = useState({ name: '', email: '', message: '' }); const [st, setSt] = useState<'idle' | 'busy' | 'ok' | string>('idle');
  async function go(e: React.FormEvent) { e.preventDefault(); setSt('busy'); const r = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(s) }); setSt(r.ok ? 'ok' : (await r.json().catch(() => ({}))).error || 'Failed to send.'); }
  if (st === 'ok') return <p role="status" className="rounded-2xl bg-green-50 p-6 text-green-800">Thanks! Your message is in.</p>;
  return (<form onSubmit={go} className="space-y-4"><input className="field" placeholder="Name" required value={s.name} onChange={(e) => setS({ ...s, name: e.target.value })} /><input className="field" type="email" placeholder="Email" required value={s.email} onChange={(e) => setS({ ...s, email: e.target.value })} /><textarea className="field" rows={6} placeholder="How can we help?" required value={s.message} onChange={(e) => setS({ ...s, message: e.target.value })} />
    {st !== 'idle' && st !== 'busy' && <p role="alert" className="text-sm text-red-700">{st}</p>}<button disabled={st === 'busy'} className="pill disabled:opacity-60">{st === 'busy' ? 'Sending…' : 'Send message'}</button></form>);
}
