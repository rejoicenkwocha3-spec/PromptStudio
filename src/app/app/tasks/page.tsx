import { requireUser } from '@/lib/session';
import TasksClient from '@/components/TasksClient';
export const metadata = { title: 'Tasks' };
export default async function Tasks() {
  const { sb, user } = await requireUser();
  const { data } = await sb.from('tasks').select('*').order('created_at', { ascending: false });
  return <div className="mx-auto max-w-4xl"><h1 className="display mb-6 text-5xl">Tasks</h1><TasksClient tasks={data ?? []} userId={user.id} /></div>;
}
