'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
type Task = { id: string; title: string; instructions: string; schedule: string; status: string; last_output: string | null; last_run_at: string | null };
export default function TasksClient({ tasks, userId }: { tasks: Task[]; userId: string }) {
  const router = useRouter(); const [title, setTitle] = useState(''); const [ins, setIns] = useState(''); const [sch, setSch] = useState('manual');
  const [running, setRunning] = useState<string | null>(null); const [err, setErr] = useState('');
  async function add(e: React.FormEvent) {
    e.preventDefault(); setErr('');
    const { error } = await supabaseBrowser().from('tasks').insert({ user_id: userId, title, instructions: ins, schedule: sch });
    if (error) return setErr(error.message);
    setTitle(''); setIns(''); router.refresh();
  }
  async function run(id: string) {
    setRunning(id); setErr('');
    const r = await fetch('/api/tasks/run', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ taskId: id }) });
    if (!r.ok) setErr((await r.json().catch(() => ({}))).error || 'Run failed.');
    setRunning(null); router.refresh();
  }
  async function del(id: string) { await supabaseBrowser().from('tasks').delete().eq('id', id); router.refresh(); }
  return (
    <div className="space-y-8">
      <form onSubmit={add} className="space-y-3 rounded-2xl border border-line bg-white p-5">
        <input className="field" placeholder="Task name (e.g. Weekly status update)" value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={120} />
        <textarea className="field" rows={3} placeholder="Instructions: what should the finished result look like?" value={ins} onChange={(e) => setIns(e.target.value)} required maxLength={4000} />
        <div className="flex gap-3"><select className="field !w-auto" value={sch} onChange={(e) => setSch(e.target.value)}><option value="manual">Run manually</option><option value="daily">Daily</option><option value="weekly">Weekly</option></select><button className="pill !py-2">Save task</button></div>
        <p className="text-xs text-mute">Each run costs 2 credits. Daily/weekly schedules are recorded; automatic execution needs a cron trigger (see README).</p>
      </form>
      {err && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{err}</p>}
      <ul className="space-y-4">
        {tasks.map((t) => (
          <li key={t.id} className="rounded-2xl border border-line bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3"><div><div className="text-lg font-medium">{t.title}</div><div className="text-xs uppercase tracking-widest text-mute">{t.schedule} · {t.status}</div></div>
              <div className="flex gap-2"><button onClick={() => run(t.id)} disabled={running === t.id} className="pill !py-2 !text-xs disabled:opacity-50">{running === t.id ? 'Running…' : 'Run now'}</button><button onClick={() => del(t.id)} className="pill-light !py-2 !text-xs">Delete</button></div></div>
            <p className="mt-3 text-sm text-mute">{t.instructions}</p>
            {t.last_output && <pre className="mt-4 max-h-80 overflow-auto whitespace-pre-wrap rounded-xl bg-cream p-4 font-sans text-sm">{t.last_output}</pre>}
          </li>
        ))}
        {!tasks.length && <li className="text-mute">No tasks yet.</li>}
      </ul>
    </div>
  );
}
