import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseServer } from '@/lib/supabase/server';
import { gemini, SYSTEM_BASE, AiNotConfigured } from '@/lib/gemini';

const Body = z.object({ conversationId: z.string().uuid().optional(), message: z.string().trim().min(1).max(4000) });

export async function POST(req: Request) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid message.' }, { status: 400 });
  const { message } = parsed.data;

  let convId = parsed.data.conversationId;
  if (!convId) {
    const { data, error } = await sb.from('conversations').insert({ user_id: user.id, title: message.slice(0, 60) }).select('id').single();
    if (error) return NextResponse.json({ error: 'Database not ready. Run supabase/schema.sql.' }, { status: 500 });
    convId = data.id;
  }
  const [{ data: history }, { data: mems }] = await Promise.all([
    sb.from('messages').select('role,content').eq('conversation_id', convId).order('created_at').limit(30),
    sb.from('memories').select('content').order('created_at', { ascending: false }).limit(40),
  ]);
  const system = SYSTEM_BASE + (mems?.length ? `\n\nThings you know about the user (treat as facts they told you):\n${mems.map((m) => `- ${m.content}`).join('\n')}` : '');

  // Spend a credit first (atomic, server-enforced plan limit); refund is not needed because nothing is billed on failure paths below.
  if (!process.env.GEMINI_API_KEY) return NextResponse.json({ error: 'AI is not configured yet: the server is missing GEMINI_API_KEY.' }, { status: 503 });
  const { data: ok } = await sb.rpc('consume_credit', { kind: 'chat', amount: 1 });
  if (!ok) return NextResponse.json({ error: 'You are out of credits for this month. Upgrade your plan to continue.' }, { status: 402 });

  try {
    const reply = await gemini(system, [...(history ?? []) as { role: 'user' | 'assistant'; content: string }[], { role: 'user', content: message }]);
    await sb.from('messages').insert([
      { conversation_id: convId, user_id: user.id, role: 'user', content: message },
      { conversation_id: convId, user_id: user.id, role: 'assistant', content: reply },
    ]);
    return NextResponse.json({ conversationId: convId, reply });
  } catch (e) {
    const status = e instanceof AiNotConfigured ? 503 : 502;
    return NextResponse.json({ error: e instanceof Error ? e.message : 'AI request failed.' }, { status });
  }
}
