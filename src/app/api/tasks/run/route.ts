import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseServer } from '@/lib/supabase/server';
import { gemini, SYSTEM_BASE } from '@/lib/gemini';

export async function POST(req: Request) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  const body = z.object({ taskId: z.string().uuid() }).safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  const { data: task } = await sb.from('tasks').select('*').eq('id', body.data.taskId).maybeSingle();
  if (!task) return NextResponse.json({ error: 'Task not found.' }, { status: 404 });
  if (!process.env.GEMINI_API_KEY) return NextResponse.json({ error: 'AI is not configured yet: the server is missing GEMINI_API_KEY.' }, { status: 503 });
  const { data: ok } = await sb.rpc('consume_credit', { kind: 'task', amount: 2 });
  if (!ok) return NextResponse.json({ error: 'Not enough credits left this month.' }, { status: 402 });
  const { data: mems } = await sb.from('memories').select('content').limit(40);
  try {
    const out = await gemini(SYSTEM_BASE + (mems?.length ? `\n\nAbout the user:\n${mems.map((m) => `- ${m.content}`).join('\n')}` : ''), [{ role: 'user', content: `Task: ${task.title}\n\nInstructions:\n${task.instructions}\n\nProduce the finished result.` }]);
    await sb.from('tasks').update({ status: 'done', last_output: out, last_run_at: new Date().toISOString() }).eq('id', task.id);
    return NextResponse.json({ output: out });
  } catch (e) {
    await sb.from('tasks').update({ status: 'failed', last_run_at: new Date().toISOString() }).eq('id', task.id);
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Run failed.' }, { status: 502 });
  }
}
