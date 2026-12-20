import Link from 'next/link';
import { requireUser } from '@/lib/session';
import ChatClient from '@/components/ChatClient';
export const metadata = { title: 'Chat' };
export default async function Chat({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams; const { sb } = await requireUser();
  const [{ data: convs }, { data: msgs }] = await Promise.all([
    sb.from('conversations').select('id,title').order('created_at', { ascending: false }).limit(12),
    c ? sb.from('messages').select('role,content').eq('conversation_id', c).order('created_at') : Promise.resolve({ data: [] }),
  ]);
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-4 flex items-end justify-between"><h1 className="display text-5xl">Chat</h1><Link href="/app/chat" className="pill-light !py-2 !text-xs">New</Link></div>
      <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
        <ul className="space-y-1 text-sm">{convs?.map((x) => <li key={x.id}><Link href={`/app/chat?c=${x.id}`} className={`block truncate rounded-lg px-3 py-2 ${x.id === c ? 'bg-white font-medium' : 'text-mute hover:bg-white'}`}>{x.title}</Link></li>)}{!convs?.length && <li className="px-3 text-mute">No conversations yet</li>}</ul>
        <ChatClient key={c ?? 'new'} initial={(msgs ?? []) as { role: 'user' | 'assistant'; content: string }[]} conversationId={c} />
      </div>
    </div>
  );
}
