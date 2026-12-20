'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
export default function MemoryClient({ items, userId }: { items: { id: string; content: string }[]; userId: string }) {
  const router = useRouter(); const [v, setV] = useState(''); const [err, setErr] = useState('');
  async function add(e: React.FormEvent) { e.preventDefault(); const { error } = await supabaseBrowser().from('memories').insert({ user_id: userId, content: v.trim() }); if (error) return setErr(error.message); setV(''); setErr(''); router.refresh(); }
  async function del(id: string) { await supabaseBrowser().from('memories').delete().eq('id', id); router.refresh(); }
  return (
    <div>
      <form onSubmit={add} className="flex gap-3"><input className="field" value={v} maxLength={500} required onChange={(e) => setV(e.target.value)} placeholder="e.g. I prefer short, friendly emails signed “Sam”." /><button className="pill !py-2">Remember</button></form>
      {err && <p role="alert" className="mt-3 text-sm text-red-700">{err}</p>}
      <ul className="mt-6 space-y-2">{items.map((m) => <li key={m.id} className="flex items-start justify-between gap-4 rounded-xl border border-line bg-white px-4 py-3"><span>{m.content}</span><button onClick={() => del(m.id)} className="text-sm text-mute underline">Forget</button></li>)}{!items.length && <li className="text-mute">Nothing remembered yet.</li>}</ul>
    </div>
  );
}
