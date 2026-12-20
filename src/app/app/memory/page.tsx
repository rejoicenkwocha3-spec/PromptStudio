import { requireUser } from '@/lib/session';
import MemoryClient from '@/components/MemoryClient';
export const metadata = { title: 'Memory' };
export default async function Memory() {
  const { sb, user } = await requireUser();
  const { data } = await sb.from('memories').select('id,content').order('created_at', { ascending: false });
  return <div className="mx-auto max-w-3xl"><h1 className="display text-5xl">Memory</h1><p className="mb-6 mt-2 text-mute">Facts your assistant carries into every chat and task. Only you can see them.</p><MemoryClient items={data ?? []} userId={user.id} /></div>;
}
