'use client';
import { useEffect, useRef, useState } from 'react';
type Msg = { role: 'user' | 'assistant'; content: string };
export default function ChatClient({ initial, conversationId }: { initial: Msg[]; conversationId?: string }) {
  const [msgs, setMsgs] = useState<Msg[]>(initial); const [conv, setConv] = useState(conversationId);
  const [text, setText] = useState(''); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => end.current?.scrollIntoView({ behavior: 'smooth' }), [msgs, busy]);
  async function send(e: React.FormEvent) {
    e.preventDefault(); const m = text.trim(); if (!m || busy) return;
    setErr(''); setText(''); setBusy(true); setMsgs((x) => [...x, { role: 'user', content: m }]);
    const r = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ conversationId: conv, message: m }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { setErr(j.error || 'Something went wrong.'); setMsgs((x) => x.slice(0, -1)); setText(m); }
    else { setConv(j.conversationId); setMsgs((x) => [...x, { role: 'assistant', content: j.reply }]); if (!conv) history.replaceState(null, '', `/app/chat?c=${j.conversationId}`); }
    setBusy(false);
  }
  return (
    <div className="flex h-[calc(100vh-9rem)] min-h-[420px] flex-col rounded-2xl border border-line bg-white">
      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {!msgs.length && <p className="m-auto max-w-sm pt-24 text-center text-mute">Ask for a draft, a plan, a summary. Anything you saved in Memory comes along automatically.</p>}
        {msgs.map((m, i) => <div key={i} className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${m.role === 'user' ? 'ml-auto bg-ink text-white' : 'bg-cream'}`}>{m.content}</div>)}
        {busy && <div className="w-fit rounded-2xl bg-cream px-4 py-3 text-mute">Thinking…</div>}
        <div ref={end} />
      </div>
      {err && <p role="alert" className="mx-5 mb-2 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{err}</p>}
      <form onSubmit={send} className="flex gap-3 border-t border-line p-4">
        <textarea className="field min-h-[48px] resize-none" rows={1} value={text} placeholder="Message your assistant" onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) send(e); }} />
        <button disabled={busy || !text.trim()} className="pill !py-2 disabled:opacity-50">Send</button>
      </form>
    </div>
  );
}
