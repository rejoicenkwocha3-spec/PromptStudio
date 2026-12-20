import { requireUser } from '@/lib/session';
import SettingsClient from '@/components/SettingsClient';
export const metadata = { title: 'Settings' };
export default async function Settings() {
  const { user, profile } = await requireUser();
  return <div className="mx-auto max-w-xl"><h1 className="display mb-6 text-5xl">Settings</h1><SettingsClient userId={user.id} name={profile?.full_name ?? ''} email={user.email ?? ''} /></div>;
}
