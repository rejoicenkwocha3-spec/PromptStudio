import { redirect } from 'next/navigation';
import { supabaseServer } from './supabase/server';
import { planById, PLANS } from './plans';

export async function requireUser() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');
  const { data: profile } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  const plan = planById(profile?.plan ?? 'free');
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const stale = profile?.credits_reset_at && new Date(profile.credits_reset_at) < monthStart;
  const used = stale ? 0 : profile?.credits_used ?? 0;
  return { sb, user, profile, plan, used, remaining: Math.max(plan.credits - used, 0), schemaReady: !!profile };
}
export { PLANS };
