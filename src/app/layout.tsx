import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'PromptStudio — a personal AI assistant for your busywork', template: '%s · PromptStudio' },
  description: 'PromptStudio is a personal AI assistant that remembers you, works on your behalf and handles the busywork.',
  icons: { icon: '/logo.jpg' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
