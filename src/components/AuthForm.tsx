'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { Logo } from './Header';
import { MonsterCluster } from './Monster';

type Mode = 'login' | 'signup' | 'forgot' | 'reset';
const COPY = {
  login: { h: 'Welcome back', p: 'Sign in to pick up where your assistant left off.', cta: 'Sign in' },
  signup: { h: 'Meet your assistant', p: 'Create your account. The free plan needs no card.', cta: 'Create account' },
  forgot: { h: 'Reset your password', p: 'We will email you a secure link to choose a new one.', cta: 'Send reset link' },
  reset: { h: 'Choose a new password', p: 'Use at least 8 characters.', cta: 'Update password' },
};

function Form({ mode }: { mode: Mode }) {
  const router = useRouter();
  const next = useSearchParams().get('next') || '/app';
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [pw, setPw] = useState('');
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const [msg, setMsg] = useState('');
  const c = COPY[mode];

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(''); setMsg(''); setBusy(true);
    const sb = supabaseBrowser();
    const origin = window.location.origin;
    try {
      if (mode === 'login') {
        const { error } = await sb.auth.signInWithPassword({ email, password: pw });
        if (error) throw error;
        router.replace(next); router.refresh();
      } else if (mode === 'signup') {
        if (pw.length < 8) throw new Error('Password must be at least 8 characters.');
        const { data, error } = await sb.auth.signUp({ email, password: pw, options: { data: { full_name: name }, emailRedirectTo: `${origin}/auth/callback?next=/app` } });
        if (error) throw error;
        if (data.session) { router.replace('/app'); router.refresh(); }
        else setMsg('Check your inbox: we sent a confirmation link to finish creating your account.');
      } else if (mode === 'forgot') {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setMsg('If an account exists for that email, a reset link is on its way.');
      } else {
        if (pw.length < 8) throw new Error('Password must be at least 8 characters.');
        const { error } = await sb.auth.updateUser({ password: pw });
        if (error) throw error;
        router.replace('/app'); router.refresh();
      }
    } catch (x) { setErr(x instanceof Error ? x.message : 'Something went wrong.'); }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-4">
      {mode === 'signup' && <input className="field" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />}
      {mode !== 'reset' && <input className="field" type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />}
      {mode !== 'forgot' && <input className="field" type="password" placeholder={mode === 'reset' ? 'New password' : 'Password'} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required />}
      {err && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{err}</p>}
      {msg && <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800">{msg}</p>}
      <button disabled={busy} className="pill w-full disabled:opacity-60">{busy ? 'One moment…' : c.cta}</button>
      <div className="flex justify-between pt-2 text-sm text-mute">
        {mode === 'login' && (<><Link href="/forgot-password" className="hover:text-ink">Forgot password?</Link><Link href="/signup" className="font-medium text-ink">Create an account</Link></>)}
        {mode === 'signup' && <span>Already have an account? <Link href="/login" className="font-medium text-ink">Sign in</Link></span>}
        {(mode === 'forgot' || mode === 'reset') && <Link href="/login" className="font-medium text-ink">Back to sign in</Link>}
      </div>
    </form>
  );
}

export default function AuthForm({ mode }: { mode: Mode }) {
  const c = COPY[mode];
  return (
    <main className="grid min-h-screen md:grid-cols-2">
      <section className="flex flex-col px-6 py-8 md:px-16">
        <Logo />
        <div className="m-auto w-full max-w-md py-12">
          <h1 className="display text-6xl">{c.h}</h1>
          <p className="mt-4 text-mute">{c.p}</p>
          <Suspense><Form mode={mode} /></Suspense>
        </div>
      </section>
      <section className="relative hidden overflow-hidden bg-mustard md:block" aria-hidden="true">
        <MonsterCluster items={[
          { x: 12, y: 62, s: 190, seed: 4, color: '#e8cb1a', shape: 'blob', mood: 'wide' }, { x: 52, y: 52, s: 230, seed: 9, color: '#4f9d52', shape: 'arch', mood: 'wide' },
          { x: 30, y: 18, s: 130, seed: 12, color: '#dc4a7a', shape: 'spiky', mood: 'wide' }, { x: 64, y: 14, s: 110, seed: 15, color: '#a465c8', shape: 'star', mood: 'sleepy' },
          { x: 10, y: 34, s: 90, seed: 20, color: '#e8622f', shape: 'flower', mood: 'tiny' }, { x: 70, y: 78, s: 120, seed: 27, color: '#0e9c8c', shape: 'blob', mood: 'angry' },
        ]} />
      </section>
    </main>
  );
}
