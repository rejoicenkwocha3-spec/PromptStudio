import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { planByAmount } from '@/lib/plans';

export const runtime = 'nodejs';

/** Verifies Stripe's signature (t=timestamp,v1=hmac) without the SDK. */
function verify(payload: string, header: string, secret: string) {
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=') as [string, string]));
  if (!parts.t || !parts.v1) return false;
  if (Math.abs(Date.now() / 1000 - Number(parts.t)) > 300) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${parts.t}.${payload}`).digest('hex');
  const a = Buffer.from(expected), b = Buffer.from(parts.v1);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: 'Webhook not configured.' }, { status: 503 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get('stripe-signature') ?? '', secret)) return NextResponse.json({ error: 'Bad signature.' }, { status: 400 });
  const event = JSON.parse(raw);
  if (event.type !== 'checkout.session.completed') return NextResponse.json({ received: true });
  const s = event.data.object;
  if (s.payment_status !== 'paid') return NextResponse.json({ received: true });
  const plan = planByAmount(s.amount_total);
  const userId: string | undefined = s.client_reference_id;
  if (!plan || !userId) return NextResponse.json({ received: true, note: 'unmatched' });
  const db = supabaseAdmin();
  const { error: e1 } = await db.from('payments').insert({ user_id: userId, stripe_session_id: s.id, amount_total: s.amount_total, plan });
  if (e1 && e1.code !== '23505') return NextResponse.json({ error: 'db' }, { status: 500 }); // 23505 = already processed
  await db.from('profiles').update({ plan, stripe_customer_id: s.customer ?? null }).eq('id', userId);
  return NextResponse.json({ received: true });
}
