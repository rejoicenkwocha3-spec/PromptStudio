import { requireUser } from '@/lib/session';
import IntegrationsClient from '@/components/IntegrationsClient';
export const metadata = { title: 'Integrations' };
export default async function Integrations() {
  const { sb, user } = await requireUser();
  const { data } = await sb.from('integrations').select('provider,note');
  return (
    <div className="mx-auto max-w-4xl"><h1 className="display text-5xl">Integrations</h1>
      <p className="mb-6 mt-2 max-w-2xl text-mute">Record which tools your assistant should plan around. Live OAuth connections to these services are not built yet, so the assistant drafts the work for you to send; it cannot act inside them.</p>
      <IntegrationsClient saved={data ?? []} userId={user.id} /></div>
  );
}
