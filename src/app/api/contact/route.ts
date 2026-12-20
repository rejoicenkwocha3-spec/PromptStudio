import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseAdmin } from '@/lib/supabase/admin';

export async function POST(req: Request) {
  const b = z.object({ name: z.string().trim().min(1).max(120), email: z.string().email().max(200), message: z.string().trim().min(5).max(4000) }).safeParse(await req.json().catch(() => null));
  if (!b.success) return NextResponse.json({ error: 'Please complete all fields with a valid email.' }, { status: 400 });
  try {
    const { error } = await supabaseAdmin().from('contact_messages').insert(b.data);
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Messages are temporarily unavailable. Please email support instead.' }, { status: 503 });
  }
}
