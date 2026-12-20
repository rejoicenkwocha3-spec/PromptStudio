export const NAV = [
  { label: 'Product', items: [
    { href: '/product', label: 'Overview', desc: 'Your assistant, start to finish' },
    { href: '/product/chat-memory', label: 'Chat & memory', desc: 'Remembers what matters' },
    { href: '/product/automations', label: 'Automations', desc: 'Busywork that runs itself' },
    { href: '/product/integrations', label: 'Integrations', desc: 'Connect your everyday tools' },
    { href: '/product/security', label: 'Privacy & security', desc: 'You stay in control' },
  ] },
  { label: 'Downloads', href: '/downloads' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Resources', items: [
    { href: '/resources/blog', label: 'Blog', desc: 'Notes from the studio' },
    { href: '/resources/guides', label: 'Guides', desc: 'Get more from your assistant' },
    { href: '/resources/docs', label: 'Docs', desc: 'How PromptStudio works' },
    { href: '/resources/changelog', label: 'Changelog', desc: 'What shipped lately' },
  ] },
  { label: 'Compare', items: [
    { href: '/compare/chatgpt', label: 'vs ChatGPT', desc: 'Chat app vs. assistant' },
    { href: '/compare/claude', label: 'vs Claude', desc: 'Model vs. teammate' },
    { href: '/compare/zapier', label: 'vs Zapier', desc: 'Rules vs. judgement' },
  ] },
  { label: 'Community', href: '/community' },
] as const;
