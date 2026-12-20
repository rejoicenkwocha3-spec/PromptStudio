'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
const PROVIDERS = ['Gmail', 'Google Calendar', 'Slack', 'Notion', 'Linear', 'GitHub', 'HubSpot', 'Stripe'];
export default function IntegrationsClient({ saved, userId }: { saved: { provider: string; note: string | null }[]; userId: string }) {
  const router = useRouter(); const have = new Set(saved.map((s) => s.provider));
  const [note, setNote] = useState<Record<string, string>>({});
  async function toggle(p: string) {
    const sb = supabaseBrowser();
    if (have.has(p)) await sb.from('integrations').delete().eq('provider', p);
    else await sb.from('integrations').insert({ user_id: userId, provider: p, note: note[p] || null });
    router.refresh();
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {PROVIDERS.map((p) => (
        <div key={p} className="rounded-2xl border border-line bg-white p-5">
          <div className="flex items-center justify-between"><span className="text-lg font-medium">{p}</span><span className={`rounded-full px-3 py-1 text-xs ${have.has(p) ? 'bg-green-100 text-green-800' : 'bg-cream text-mute'}`}>{have.has(p) ? 'Marked in use' : 'Not set'}</span></div>
          {!have.has(p) && <input className="field mt-3 !py-2 text-sm" placeholder="Note (e.g. work account)" value={note[p] ?? ''} onChange={(e) => setNote({ ...note, [p]: e.target.value })} />}
          <button onClick={() => toggle(p)} className="pill-light mt-3 !py-2 !text-xs">{have.has(p) ? 'Remove' : 'Add to workspace'}</button>
        </div>
      ))}
    </div>
  );
}
