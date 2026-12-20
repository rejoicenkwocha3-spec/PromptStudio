import Link from 'next/link';
import Site from '@/components/Site';
import { Monster } from '@/components/Monster';
export default function NotFound() { return (<Site><section className="wrap grid place-items-center py-32 text-center"><Monster seed={5} mood="sleepy" size={160} /><h1 className="display mt-6 text-7xl">Lost?</h1><p className="mt-3 text-mute">That page does not exist.</p><Link href="/" className="pill mt-8">Back home</Link></section></Site>); }
