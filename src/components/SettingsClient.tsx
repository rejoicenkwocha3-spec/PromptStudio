'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
export default function SettingsClient({ userId, name, email }: { userId: string; name: string; email: string }) {
  const router = useRouter(); const [n, setN] = useState(name); const [pw, setPw] = useState(''); const [msg, setMsg] = useState('');
  async function saveName(e: React.FormEvent) { e.preventDefault(); const { error } = await supabaseBrowser().from('profiles').update({ full_name: n }).eq('id', userId); setMsg(error ? error.message : 'Name saved.'); router.refresh(); }
  async function savePw(e: React.FormEvent) { e.preventDefault(); const { error } = await supabaseBrowser().auth.updateUser({ password: pw }); setMsg(error ? error.message : 'Password updated.'); setPw(''); }
  return (
    <div className="space-y-6">
      <form onSubmit={saveName} className="space-y-3 rounded-2xl border border-line bg-white p-5"><label className="text-sm text-mute">Name</label><input className="field" value={n} onChange={(e) => setN(e.target.value)} /><div className="text-sm text-mute">Email: {email}</div><button className="pill !py-2">Save</button></form>
      <form onSubmit={savePw} className="space-y-3 rounded-2xl border border-line bg-white p-5"><label className="text-sm text-mute">New password</label><input className="field" type="password" minLength={8} required value={pw} onChange={(e) => setPw(e.target.value)} /><button className="pill !py-2">Update password</button></form>
      {msg && <p role="status" className="text-sm">{msg}</p>}
    </div>
  );
}
